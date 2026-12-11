"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Headphones,
  Loader2,
  Sparkles,
  Square,
  Type,
  Volume2,
} from "lucide-react";
import {
  CHILD_STORYBOOKS,
  ChildStorybook,
  StorybookSection,
} from "@/data/child-storybooks";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { speakTutorText, stopSpeaking } from "@/lib/speech";
import { ChildPathIcon, LessonIllustration } from "../Illustrations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

type BookProgressMap = Record<string, { lastPage: number; completed: boolean }>;

const STORAGE_KEY_PREFIX = "eswas-child-storybooks-v1";

function getProgressStorageKey(childId?: string | null) {
  return `${STORAGE_KEY_PREFIX}:${childId || "default"}`;
}

function readStoredProgress(key: string): BookProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as BookProgressMap;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function ChildStorybooksLibrary() {
  const { accessibility, activeChild, isOnline, profile } = useSafeSteps();
  const childStorageKey = getProgressStorageKey(activeChild?.id ?? profile.learnerFirstName);

  const [filter, setFilter] = useState<"all" | StorybookSection>("all");
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [progressMap, setProgressMap] = useState<BookProgressMap>({});
  const [largeText, setLargeText] = useState(false);

  // Hasab AI read-aloud & translation state
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPreparingAudio, setIsPreparingAudio] = useState(false);
  const [autoRead, setAutoRead] = useState(false);
  const [voiceSource, setVoiceSource] = useState<"hasab" | "browser" | null>(null);
  const [translationCache, setTranslationCache] = useState<
    Record<string, { chapterTitle: string; paragraphs: string[]; keyLesson: string }>
  >({});
  const [isTranslating, setIsTranslating] = useState(false);

  const playbackSessionRef = useRef(0);
  const autoReadRef = useRef(autoRead);
  autoReadRef.current = autoRead;

  useEffect(() => {
    setProgressMap(readStoredProgress(childStorageKey));
  }, [childStorageKey]);

  const persistProgress = useCallback(
    (next: BookProgressMap) => {
      setProgressMap(next);
      if (typeof window === "undefined") return;
      try {
        window.localStorage.setItem(childStorageKey, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
    },
    [childStorageKey]
  );

  const selectedBook = useMemo<ChildStorybook | null>(
    () => CHILD_STORYBOOKS.find((b) => b.id === selectedBookId) ?? null,
    [selectedBookId]
  );

  const activePage = selectedBook?.pages[pageIndex] ?? null;

  const stopAudio = useCallback(() => {
    playbackSessionRef.current += 1;
    stopSpeaking();
    setIsSpeaking(false);
    setIsPreparingAudio(false);
  }, []);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  // Save page progress when opening or turning pages
  useEffect(() => {
    if (!selectedBook) return;
    const prev = progressMap[selectedBook.id];
    const isLast = pageIndex >= selectedBook.pages.length - 1;
    const nextCompleted = Boolean(prev?.completed) || isLast;
    const nextLastPage = Math.max(prev?.lastPage ?? 0, pageIndex);
    if (prev && prev.lastPage === nextLastPage && prev.completed === nextCompleted) return;

    persistProgress({
      ...progressMap,
      [selectedBook.id]: {
        lastPage: nextLastPage,
        completed: nextCompleted,
      },
    });
  }, [pageIndex, persistProgress, progressMap, selectedBook]);

  // Translate active page via Hasab AI when language !== English and online
  const pageCacheKey =
    selectedBook && activePage
      ? `${selectedBook.id}:${activePage.pageNumber}:${accessibility.language}`
      : "";
  const cachedTranslation = pageCacheKey ? translationCache[pageCacheKey] : undefined;

  useEffect(() => {
    if (!selectedBook || !activePage) return;
    if (accessibility.language === "English" || !isOnline) return;
    if (cachedTranslation) return;

    let cancelled = false;
    setIsTranslating(true);

    fetch("/api/hasab/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        texts: [activePage.chapterTitle, activePage.keyLesson, ...activePage.paragraphs],
        sourceLanguage: "English",
        targetLanguage: accessibility.language,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { translations?: string[]; translatedByHasab?: boolean } | null) => {
        if (cancelled || !data?.translations || data.translations.length < 2) return;
        const [translatedChapter, translatedLesson, ...translatedParas] = data.translations;
        setTranslationCache((prev) => ({
          ...prev,
          [pageCacheKey]: {
            chapterTitle: translatedChapter || activePage.chapterTitle,
            keyLesson: translatedLesson || activePage.keyLesson,
            paragraphs: activePage.paragraphs.map((orig, idx) => translatedParas[idx] || orig),
          },
        }));
      })
      .catch(() => {
        // Fallback silently to English text
      })
      .finally(() => {
        if (!cancelled) setIsTranslating(false);
      });

    return () => {
      cancelled = true;
    };
  }, [
    isOnline,
    accessibility.language,
    activePage,
    cachedTranslation,
    pageCacheKey,
    selectedBook,
  ]);

  const displayedChapter = cachedTranslation?.chapterTitle ?? activePage?.chapterTitle ?? "";
  const displayedParagraphs = cachedTranslation?.paragraphs ?? activePage?.paragraphs ?? [];
  const displayedLesson = cachedTranslation?.keyLesson ?? activePage?.keyLesson ?? "";

  const speakCurrentPage = useCallback(
    async (
      book: ChildStorybook,
      targetPageIdx: number,
      overrideText?: { chapter: string; paragraphs: string[]; lesson: string }
    ) => {
      const page = book.pages[targetPageIdx];
      if (!page) return;

      const sessionId = playbackSessionRef.current + 1;
      playbackSessionRef.current = sessionId;
      stopSpeaking();
      setIsPreparingAudio(true);

      let resolved = overrideText;
      if (!resolved) {
        const key = `${book.id}:${page.pageNumber}:${accessibility.language}`;
        const cached = translationCache[key];
        if (cached) {
          resolved = {
            chapter: cached.chapterTitle,
            paragraphs: cached.paragraphs,
            lesson: cached.keyLesson,
          };
        } else if (accessibility.language !== "English" && isOnline) {
          try {
            const res = await fetch("/api/hasab/translate", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                texts: [page.chapterTitle, page.keyLesson, ...page.paragraphs],
                sourceLanguage: "English",
                targetLanguage: accessibility.language,
              }),
            });
            if (res.ok) {
              const data = (await res.json()) as { translations?: string[] };
              if (data.translations && data.translations.length >= 2) {
                const [translatedChapter, translatedLesson, ...translatedParas] = data.translations;
                const translated = {
                  chapterTitle: translatedChapter || page.chapterTitle,
                  keyLesson: translatedLesson || page.keyLesson,
                  paragraphs: page.paragraphs.map((orig, idx) => translatedParas[idx] || orig),
                };
                setTranslationCache((prev) => ({ ...prev, [key]: translated }));
                resolved = {
                  chapter: translated.chapterTitle,
                  paragraphs: translated.paragraphs,
                  lesson: translated.keyLesson,
                };
              }
            }
          } catch {
            // Fall back to English text
          }
        }
      }

      if (playbackSessionRef.current !== sessionId) return;

      const bodyJoined = (resolved?.paragraphs ?? page.paragraphs).join(" ");
      const chapterText = resolved?.chapter ?? page.chapterTitle;
      const lessonText = resolved?.lesson ?? page.keyLesson;
      const textToRead = `${chapterText}. ${bodyJoined} Key lesson: ${lessonText}`;

      const source = await speakTutorText(textToRead, {
        language: accessibility.language,
        isOnline,
        speakerName: "Selam",
        onEnd: () => {
          if (playbackSessionRef.current !== sessionId) return;
          setIsSpeaking(false);
          setIsPreparingAudio(false);

          if (autoReadRef.current && targetPageIdx < book.pages.length - 1) {
            const nextIdx = targetPageIdx + 1;
            setPageIndex(nextIdx);
            void speakCurrentPage(book, nextIdx);
          }
        },
      });

      if (playbackSessionRef.current !== sessionId) return;
      setIsPreparingAudio(false);
      if (source === "unavailable") {
        setIsSpeaking(false);
        setVoiceSource(null);
      } else {
        setIsSpeaking(true);
        setVoiceSource(source);
      }
    },
    [isOnline, accessibility.language, translationCache]
  );

  const handleTogglePlay = () => {
    if (!selectedBook || !activePage) return;
    if (isSpeaking || isPreparingAudio) {
      stopAudio();
      return;
    }
    void speakCurrentPage(selectedBook, pageIndex, {
      chapter: displayedChapter,
      paragraphs: displayedParagraphs,
      lesson: displayedLesson,
    });
  };

  const handleOpenBook = (book: ChildStorybook) => {
    stopAudio();
    const saved = progressMap[book.id];
    const startPage =
      saved && !saved.completed && saved.lastPage < book.pages.length ? saved.lastPage : 0;
    setSelectedBookId(book.id);
    setPageIndex(startPage);
  };

  const handleCloseBook = () => {
    stopAudio();
    setAutoRead(false);
    setSelectedBookId(null);
  };

  const handleTurnPage = (nextIdx: number) => {
    if (!selectedBook) return;
    if (nextIdx < 0 || nextIdx >= selectedBook.pages.length) return;
    stopAudio();
    setPageIndex(nextIdx);
  };

  const filteredBooks = useMemo(() => {
    if (filter === "all") return CHILD_STORYBOOKS;
    return CHILD_STORYBOOKS.filter((book) => book.section === filter);
  }, [filter]);

  const completedBooksCount = CHILD_STORYBOOKS.filter((b) => progressMap[b.id]?.completed).length;

  // --------------------------------------------------------------------------
  // Interactive Storybook Reader View
  // --------------------------------------------------------------------------
  if (selectedBook && activePage) {
    const progressPct = Math.round(((pageIndex + 1) / selectedBook.pages.length) * 100);
    const isLastPage = pageIndex === selectedBook.pages.length - 1;

    return (
      <div className="space-y-4">
        {/* Reader Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button type="button" variant="outline" size="sm" onClick={handleCloseBook}>
            <ArrowLeft className="h-4 w-4" />
            Back to Storybooks
          </Button>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant={largeText ? "default" : "outline"}
              size="sm"
              onClick={() => setLargeText((prev) => !prev)}
            >
              <Type className="h-4 w-4" />
              {largeText ? "Large Text On" : "Text Size"}
            </Button>

            <Button
              type="button"
              variant={autoRead ? "secondary" : "outline"}
              size="sm"
              onClick={() => setAutoRead((prev) => !prev)}
            >
              <Headphones className="h-4 w-4" />
              Auto-Read: {autoRead ? "On" : "Off"}
            </Button>
          </div>
        </div>

        {/* Book Card */}
        <Card className="overflow-hidden rounded-3xl border-2 border-[#ead8e8] bg-[#fffdf9] shadow-card">
          {/* Book Header & Progress */}
          <div className="border-b border-[#ead8e8] bg-gradient-to-r from-[#f6e9f4] via-white to-[#e0f3f4] p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-full sm:w-32 shrink-0 overflow-hidden rounded-2xl border border-[#ead8e8] bg-[#fdf8fc] shadow-sm">
                <Image
                  src={selectedBook.coverImage}
                  alt={selectedBook.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={selectedBook.section === "boys" ? "secondary" : "default"}
                      className="gap-1.5"
                    >
                      {selectedBook.section !== "shared" && (
                        <ChildPathIcon path={selectedBook.section} className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {selectedBook.section === "girls"
                          ? "Girls' Storybook"
                          : selectedBook.section === "boys"
                          ? "Boys' Storybook"
                          : "Shared Safety Textbook"}
                      </span>
                    </Badge>
                    <span className="text-xs font-semibold text-[#6a566d]">
                      {selectedBook.ageRange}
                    </span>
                  </div>

                  <span className="text-xs font-bold text-[#7a2e7e]">
                    Page {pageIndex + 1} of {selectedBook.pages.length}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#2b1a2e]">
                  {selectedBook.title}
                </h3>
                <p className="mt-0.5 text-[11px] font-medium text-[#6a566d]">
                  {selectedBook.sourceCredit}
                </p>
                <Progress value={progressPct} className="mt-3 h-2" />
              </div>
            </div>
          </div>

          <CardContent className="p-5 sm:p-8 space-y-6">
            {/* Hasab AI Read-Aloud Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0e7c86]/25 bg-[#e0f3f4]/50 p-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0e7c86] text-white">
                  <Sparkles className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-[#2b1a2e]">
                    Listen with Hasab AI ({accessibility.language})
                  </p>
                  <p className="text-[11px] text-[#6a566d]">
                    {isSpeaking
                      ? voiceSource === "hasab"
                        ? "Playing natural Hasab AI voice..."
                        : "Playing device read-aloud voice..."
                      : isTranslating
                      ? `Translating page into ${accessibility.language}...`
                      : "Read silently or tap Listen so Hasab AI reads this page to you."}
                  </p>
                </div>
              </div>

              <Button
                type="button"
                variant={isSpeaking ? "destructive" : "secondary"}
                size="sm"
                onClick={handleTogglePlay}
                disabled={isPreparingAudio}
                className="shrink-0"
              >
                {isPreparingAudio ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Preparing voice...
                  </>
                ) : isSpeaking ? (
                  <>
                    <Square className="h-4 w-4" />
                    Stop Reading
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" />
                    Read This Page (Hasab AI)
                  </>
                )}
              </Button>
            </div>

            {/* Book Page Body */}
            <div className="flex flex-col sm:flex-row items-start gap-5">
              <LessonIllustration type={activePage.illustrationType} />
              <div className="space-y-3.5 flex-1 min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0e7c86]">
                  {displayedChapter}
                </p>
                <div className="space-y-3.5">
                  {displayedParagraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className={`leading-relaxed text-[#2b1a2e] ${
                        largeText ? "text-lg sm:text-xl" : "text-base sm:text-[1.06rem]"
                      }`}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Key Takeaway Callout */}
            <div className="rounded-2xl border border-[#7a2e7e]/20 bg-[#f6e9f4]/70 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7a2e7e]">
                Remember from This Page
              </p>
              <p className="mt-1 text-sm sm:text-base font-semibold text-[#2b1a2e]">
                {displayedLesson}
              </p>
            </div>

            {/* Final Page Trusted Adult Prompt */}
            {isLastPage && (
              <div className="rounded-2xl border border-[#0e7c86]/30 bg-[#e0f3f4]/60 p-4 space-y-1">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0e7c86]">
                  <CheckCircle2 className="h-4 w-4" />
                  Book Finished! Talk with a Trusted Grown-Up
                </p>
                <p className="text-sm text-[#2b1a2e]">{selectedBook.trustedAdultPrompt}</p>
              </div>
            )}

            {/* Page Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ead8e8] pt-4">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={pageIndex === 0}
                onClick={() => handleTurnPage(pageIndex - 1)}
              >
                <ArrowLeft className="h-4 w-4" />
                Previous Page
              </Button>

              <div className="flex items-center gap-1.5" aria-label="Book pages">
                {selectedBook.pages.map((p, idx) => (
                  <button
                    key={p.pageNumber}
                    type="button"
                    aria-label={`Go to page ${idx + 1}`}
                    onClick={() => handleTurnPage(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      idx === pageIndex
                        ? "w-7 bg-[#7a2e7e]"
                        : "w-2.5 bg-[#ead8e8] hover:bg-[#7a2e7e]/40"
                    }`}
                  />
                ))}
              </div>

              {isLastPage ? (
                <Button type="button" size="sm" onClick={handleCloseBook}>
                  <CheckCircle2 className="h-4 w-4" />
                  Finish Book
                </Button>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => handleTurnPage(pageIndex + 1)}
                >
                  Next Page
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // Textbooks & Storybooks Shelf View
  // --------------------------------------------------------------------------
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#ead8e8] bg-gradient-to-r from-[#f6e9f4] via-white to-[#e0f3f4] p-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#7a2e7e] border border-[#ead8e8]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Children&apos;s Storybooks &amp; Safety Textbooks</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#2b1a2e]">
            Read or Listen with Hasab AI
          </h2>
          <p className="text-xs sm:text-sm text-[#6a566d] max-w-2xl">
            Open any children&apos;s textbook below to read page by page, or tap{" "}
            <strong className="text-[#0e7c86]">Read This Page (Hasab AI)</strong> to listen in{" "}
            {accessibility.language}.
          </p>
        </div>

        <Badge variant="amber" className="gap-1.5 px-3 py-1.5 text-xs">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>
            {completedBooksCount} / {CHILD_STORYBOOKS.length} Books Read
          </span>
        </Badge>
      </div>

      {/* Section Filter */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { key: "all", label: "All Textbooks" },
            { key: "shared", label: "Shared Safety" },
            { key: "girls", label: "Girls' Section" },
            { key: "boys", label: "Boys' Section" },
          ] as const
        ).map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                active
                  ? "border-[#7a2e7e] bg-[#7a2e7e] text-white shadow-sm"
                  : "border-[#ead8e8] bg-white text-[#2b1a2e] hover:border-[#7a2e7e]/50"
              }`}
            >
              {(tab.key === "girls" || tab.key === "boys") && (
                <ChildPathIcon path={tab.key} className="h-3.5 w-3.5" />
              )}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {filteredBooks.map((book) => {
          const saved = progressMap[book.id];
          const isCompleted = Boolean(saved?.completed);
          const pagesRead = isCompleted
            ? book.pages.length
            : saved
            ? saved.lastPage + 1
            : 0;
          const pct = Math.round((pagesRead / book.pages.length) * 100);

          const accentClass =
            book.coverTone === "teal"
              ? "border-[#0e7c86]/30 bg-[#e0f3f4]/50 text-[#0e7c86]"
              : book.coverTone === "coral"
              ? "border-[#e8664a]/30 bg-[#fde6df]/50 text-[#b3261e]"
              : "border-[#7a2e7e]/25 bg-[#f1dff0]/60 text-[#7a2e7e]";

          return (
            <Card
              key={book.id}
              className="group overflow-hidden flex flex-col justify-between rounded-2xl border border-[#ead8e8] bg-white transition-all hover:-translate-y-0.5 hover:border-[#7a2e7e]/50 hover:shadow-card"
            >
              <div className="relative overflow-hidden border-b border-[#ead8e8] bg-[#fdf8fc]">
                <Image
                  src={book.coverImage}
                  alt={book.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute left-3 top-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-sm bg-white/90 ${accentClass}`}
                  >
                    {book.section !== "shared" && (
                      <ChildPathIcon path={book.section} className="h-3 w-3" />
                    )}
                    <span>
                      {book.section === "girls"
                        ? "Girls' Section"
                        : book.section === "boys"
                        ? "Boys' Section"
                        : "Shared"}
                    </span>
                  </span>
                </div>
                {isCompleted && (
                  <div className="absolute right-3 top-3">
                    <Badge variant="secondary" className="gap-1 text-[11px] shadow-sm">
                      <CheckCircle2 className="h-3 w-3" /> Read
                    </Badge>
                  </div>
                )}
              </div>

              <CardContent className="p-5 flex flex-col justify-between flex-1 gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-semibold text-[#0e7c86]">{book.subtitle}</p>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#6a566d]">
                      <Clock className="h-3 w-3" /> {book.readingMinutes}m • {book.pages.length}p
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-[#2b1a2e]">
                      {book.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#6a566d]">
                      {book.description}
                    </p>
                    <p className="mt-2 text-[11px] font-medium text-[#7a2e7e]/80">
                      {book.sourceCredit}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-[#f1dff0]">
                  {pagesRead > 0 && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] font-medium text-[#6a566d]">
                        <span>Reading progress</span>
                        <span>
                          {pagesRead} / {book.pages.length} pages
                        </span>
                      </div>
                      <Progress value={pct} className="h-1.5" />
                    </div>
                  )}

                  <Button
                    type="button"
                    variant={book.coverTone === "teal" ? "secondary" : "default"}
                    size="sm"
                    className="w-full"
                    onClick={() => handleOpenBook(book)}
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>
                      {isCompleted
                        ? "Read Again / Listen with Hasab AI"
                        : pagesRead > 0
                        ? "Continue Textbook"
                        : "Read & Listen with Hasab AI"}
                    </span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
