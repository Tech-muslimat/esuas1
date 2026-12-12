"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Captions,
  Lock,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
  BookOpen,
  ShieldCheck,
} from "lucide-react";
import { LessonItem } from "@/types/dashboard";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { getSpeechLangCode } from "@/lib/i18n";
import { getUiDictionary } from "@/data/translations/ui";
import { speakText, stopSpeaking } from "@/lib/speech";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { LessonIllustration } from "@/components/dashboard/Illustrations";
import { SaveProgressInvite } from "@/components/spaces/SaveProgressInvite";
import { PictureOptionIcon } from "./PictureOptionIcon";
import { CandyJarCelebration } from "./CandyJarCelebration";

interface LessonPlayerProps {
  lesson: LessonItem;
  onFinishClose?: () => void;
  onSelectNextLesson?: (nextLessonId: string) => void;
}

export function LessonPlayer({
  lesson,
  onFinishClose,
  onSelectNextLesson,
}: LessonPlayerProps) {
  const {
    profile,
    locale,
    selectedTeenRegion,
    accessibility,
    childCandySummary,
    completeLessonQuiz,
    recordQuizAttempt,
    updateLessonProgress,
    savePrivateReflection,
  } = useSafeSteps();
  const ui = getUiDictionary(locale).lessonPlayer;
  const dashboardsUi = getUiDictionary(locale).dashboards;
  const speechLang = getSpeechLangCode(accessibility.language);

  const [phase, setPhase] = useState<"learn" | "activity" | "quiz" | "passed">("learn");
  const [slideIdx, setSlideIdx] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);

  // Interactive activity state
  const [activityChoiceIdx, setActivityChoiceIdx] = useState<number | null>(null);
  const [reflectionText, setReflectionText] = useState("");
  const [reflectionSaved, setReflectionSaved] = useState(false);

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [unlockResult, setUnlockResult] = useState<{
    unlockedNextId: string | null;
    xpGained: number;
    candyGained?: number;
    completedModuleTitle?: string | null;
  } | null>(null);
  const [candiesBeforeQuiz, setCandiesBeforeQuiz] = useState<number | null>(null);

  const isChild = profile.ageGroup === "child";
  const isTeen = profile.ageGroup === "teen";
  const isAdult = profile.ageGroup === "adult";

  const childStepIndex =
    phase === "passed"
      ? 6
      : phase === "quiz"
      ? 4
      : phase === "activity"
      ? 3
      : Math.min(2, slideIdx);
  const childSteps = ui.childSteps;

  const teenStepIndex =
    phase === "passed"
      ? 6
      : phase === "quiz"
      ? 4
      : phase === "activity"
      ? 3
      : Math.min(2, slideIdx);
  const teenSteps = ui.teenSteps;

  const adultStepIndex =
    phase === "passed"
      ? 6
      : phase === "quiz"
      ? 5
      : phase === "activity"
      ? 3
      : Math.min(2, slideIdx);
  const adultSteps = ui.adultSteps;

  const regionalAdaptation = isTeen
    ? lesson.regionalAdaptations?.[selectedTeenRegion]
    : undefined;

  const nextPlayableLesson =
    (unlockResult?.unlockedNextId
      ? profile.lessons.find((l) => l.id === unlockResult.unlockedNextId)
      : undefined) ??
    profile.lessons.find((l) => l.id !== lesson.id && l.status === "current");

  const totalSlides = lesson.slides.length;
  const currentSlide = lesson.slides[slideIdx];
  const allAnswered = lesson.quiz.every((q) => selectedAnswers[q.id] !== undefined);
  const allCorrect = lesson.quiz.every((q) => selectedAnswers[q.id] === q.correctIndex);

  const progressValue =
    phase === "passed"
      ? 100
      : phase === "quiz"
      ? 80
      : phase === "activity"
      ? 60
      : Math.round(((slideIdx + 1) / (totalSlides + 2)) * 100);

  const handleNextSlide = () => {
    stopSpeaking();
    if (slideIdx + 1 < totalSlides) {
      const next = slideIdx + 1;
      setSlideIdx(next);
      updateLessonProgress(lesson.id, Math.round(((next + 1) / (totalSlides + 2)) * 100));
    } else {
      setPhase("activity");
      updateLessonProgress(lesson.id, 60);
    }
  };

  const handleSaveReflection = () => {
    if (!reflectionText.trim()) return;
    savePrivateReflection(lesson.id, lesson.title, reflectionText);
    setReflectionSaved(true);
    setReflectionText("");
  };

  const handleQuizSubmit = () => {
    setSubmitted(true);
    recordQuizAttempt(lesson.id, selectedAnswers);
    if (allCorrect) {
      setCandiesBeforeQuiz(childCandySummary.totalCandies);
      const result = completeLessonQuiz(lesson.id);
      setUnlockResult(result);
      setPhase("passed");
    }
  };

  const handleRetryQuiz = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-4">
      {/* Progress Bar & Step Indicator */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">
            {lesson.moduleTitle}
            {lesson.settingTag ? ` • ${lesson.settingTag}` : ""}
          </span>
          <span>
            {isChild
              ? `${childStepIndex + 1}. ${childSteps[childStepIndex]}`
              : isTeen
              ? `${teenStepIndex + 1}. ${teenSteps[teenStepIndex]}`
              : `${adultStepIndex + 1}. ${adultSteps[adultStepIndex]}`}
          </span>
        </div>
        <Progress value={progressValue} />
        {(isChild || isTeen || isAdult) && (
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-1 pt-0.5 text-center text-[10px]">
            {(isChild ? childSteps : isTeen ? teenSteps : adultSteps).map((label, idx) => {
              const currentIdx = isChild
                ? childStepIndex
                : isTeen
                ? teenStepIndex
                : adultStepIndex;
              const active = idx === currentIdx || (phase === "passed" && idx >= 5);
              const done = idx < currentIdx;
              return (
                <div
                  key={label}
                  className={`rounded-lg px-1 py-1 font-semibold truncate ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : done
                      ? "bg-secondary/20 text-secondary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {label}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* PHASE 1: LEARN */}
      {phase === "learn" && currentSlide && (
        <div className="space-y-4">
          {slideIdx === 0 && lesson.learningObjectives.length > 0 && (
            <div className="rounded-xl border border-primary/20 dark:border-primary/30 bg-muted/60 dark:bg-primary/15 p-3.5 space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5" />
                {ui.learningObjectives}
              </p>
              <ul className="space-y-1 text-xs text-foreground/90 list-disc list-inside">
                {lesson.learningObjectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-2xl border border-border bg-muted/40 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display text-base sm:text-lg font-semibold text-foreground">
                {currentSlide.title}
              </h4>
              <div className="flex items-center gap-1.5">
                {accessibility.readAloudEnabled && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      speakText(
                        `${currentSlide.title}. ${
                          accessibility.simpleLanguageMode && currentSlide.simpleBody
                            ? currentSlide.simpleBody
                            : currentSlide.body
                        }. ${currentSlide.keyTakeaway}`,
                        undefined,
                        speechLang
                      )
                    }
                  >
                    <Volume2 className="h-3.5 w-3.5 text-primary" />
                    {ui.listen}
                  </Button>
                )}
                {accessibility.captionsEnabled && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowTranscript((v) => !v)}
                  >
                    <Captions className="h-3.5 w-3.5" />
                    {ui.transcript}
                  </Button>
                )}
              </div>
            </div>

            {regionalAdaptation && slideIdx === 0 && (
              <div className="rounded-xl border border-secondary/25 bg-eswas-tealTint/50 p-3 text-xs space-y-1">
                <p className="font-bold text-secondary">
                  {ui.regionalLensTitle} ({selectedTeenRegion})
                </p>
                <p className="text-foreground">
                  <strong>{ui.charactersLabel}</strong> {regionalAdaptation.localNames}.{" "}
                  {regionalAdaptation.contextNote}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {ui.regionalDraftNote}
                </p>
              </div>
            )}

            {isChild && slideIdx === 2 && (
              <div className="flex items-center gap-3.5 rounded-2xl border border-primary/15 bg-white p-3">
                <LessonIllustration type={lesson.illustrationType} />
                <div className="text-xs text-muted-foreground space-y-1">
                  <p className="font-bold text-foreground">{ui.exploreClueTitle}</p>
                  <p>{ui.exploreClueBody}</p>
                </div>
              </div>
            )}

            <p className="text-sm sm:text-base leading-relaxed text-foreground/90">
              {accessibility.simpleLanguageMode && currentSlide.simpleBody
                ? currentSlide.simpleBody
                : currentSlide.body}
            </p>

            <div className="rounded-xl border border-secondary/25 bg-eswas-tealTint/70 p-3 text-xs sm:text-sm font-medium text-eswas-ink dark:border-secondary/35 dark:bg-secondary/15 dark:text-[#a7f3f8]">
              {ui.keyTakeaway} {currentSlide.keyTakeaway}
            </div>

            {lesson.verificationNote && (
              <div className="rounded-xl border border-amber-300/60 bg-amber-50/70 dark:bg-amber-950/30 px-3 py-2 text-[11px] text-amber-900 dark:text-amber-200">
                <strong>{ui.verificationNotice}</strong> {lesson.verificationNote}
              </div>
            )}

            {showTranscript && (
              <div className="rounded-xl border border-border bg-card p-3 text-xs text-muted-foreground">
                <strong className="text-foreground">{ui.audioTranscript}</strong> {lesson.transcript}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <Button
              variant="outline"
              size="sm"
              disabled={slideIdx === 0}
              onClick={() => setSlideIdx((s) => Math.max(0, s - 1))}
            >
              {ui.previous}
            </Button>
            <div className="flex items-center gap-2">
              <Button onClick={handleNextSlide}>
                {slideIdx + 1 < totalSlides ? ui.nextCard : ui.interactiveActivity}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2: INTERACTIVE ACTIVITY */}
      {phase === "activity" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-secondary/25 dark:border-secondary/30 bg-eswas-tealTint/40 dark:bg-secondary/10 p-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              {ui.interactiveActivity} • {lesson.activity.title}
            </p>
            <p className="text-sm font-medium text-foreground leading-relaxed">
              {lesson.activity.prompt}
            </p>

            {lesson.activity.choices && (
              <div className="space-y-2 pt-1">
                {lesson.activity.choices.map((choice, idx) => {
                  const chosen = activityChoiceIdx === idx;
                  return (
                    <div key={choice.label} className="space-y-1.5">
                      <button
                        type="button"
                        onClick={() => setActivityChoiceIdx(idx)}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-all ${
                          chosen
                            ? "border-primary bg-primary/10 text-primary font-semibold"
                            : "border-border bg-card hover:bg-muted"
                        }`}
                      >
                        {choice.label}
                      </button>
                      {chosen && (
                        <p className="rounded-lg bg-card border border-border px-3 py-2 text-xs text-foreground/90">
                          {choice.feedback}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {lesson.activity.type === "reflection" && (
              <div className="space-y-2.5 pt-1">
                <textarea
                  rows={3}
                  value={reflectionText}
                  onChange={(e) => setReflectionText(e.target.value)}
                  placeholder={lesson.activity.reflectionPrompt ?? ui.writePrivateReflection}
                  className="w-full rounded-xl border border-input bg-card px-3.5 py-2.5 text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-secondary" />
                    {ui.privateNotice}
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    disabled={!reflectionText.trim()}
                    onClick={handleSaveReflection}
                  >
                    {reflectionSaved ? ui.savedPrivately : ui.savePrivateReflection}
                  </Button>
                </div>
              </div>
            )}
            {lesson.safeActionCard && (
              <div className="rounded-xl border border-primary/20 bg-white dark:bg-card p-3.5 space-y-1.5 text-xs">
                <p className="font-bold text-primary">{lesson.safeActionCard.title}</p>
                <ul className="list-disc list-inside space-y-1 text-foreground/90">
                  {lesson.safeActionCard.steps.map((st) => (
                    <li key={st}>{st}</li>
                  ))}
                </ul>
                <p className="text-[11px] text-muted-foreground pt-1">
                  {lesson.safeActionCard.helpGuidance}
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-1">
            <Button variant="outline" size="sm" onClick={() => setPhase("learn")}>
              {ui.backToLesson}
            </Button>
            <Button
              onClick={() => {
                setPhase("quiz");
                updateLessonProgress(lesson.id, 80);
              }}
            >
              {ui.startQuiz}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* PHASE 3: KNOWLEDGE ASSESSMENT */}
      {phase === "quiz" && (
        <div className="space-y-4">
          <div className="rounded-xl bg-eswas-coralTint/70 dark:bg-accent/15 border border-eswas-coral/35 dark:border-accent/35 px-3.5 py-2.5 text-xs text-[#9b311b] dark:text-[#ffb4a2] space-y-1">
            <p className="inline-flex items-center gap-1.5 font-semibold">
              <Lock className="h-3.5 w-3.5" />
              {ui.passToUnlockPrefix} +{lesson.xpReward} {ui.xpSuffix}
            </p>
            <p className="opacity-90">{ui.quizNote}</p>
          </div>

          <div className="space-y-4">
            {lesson.quiz.map((q, qIdx) => {
              const chosen = selectedAnswers[q.id];
              const isWrong = submitted && chosen !== q.correctIndex;
              return (
                <div key={q.id} className="rounded-xl border border-border p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground">
                      {qIdx + 1}. {q.question}
                    </p>
                    {submitted &&
                      (isWrong ? (
                        <XCircle className="h-4 w-4 shrink-0 text-destructive mt-0.5" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary mt-0.5" />
                      ))}
                  </div>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = chosen === optIdx;
                      const isCorrectOpt = q.correctIndex === optIdx;
                      let styleClass =
                        "border-border bg-background hover:bg-muted/70 text-foreground";
                      if (submitted) {
                        if (isCorrectOpt) {
                          styleClass =
                            "border-secondary bg-eswas-tealTint/70 text-eswas-ink dark:bg-secondary/20 dark:text-[#a7f3f8]";
                        } else if (isSelected && !isCorrectOpt) {
                          styleClass =
                            "border-destructive bg-destructive/10 text-destructive";
                        }
                      } else if (isSelected) {
                        styleClass =
                          "border-primary bg-primary/10 text-primary font-medium";
                      }

                      const picId = q.optionPictures?.[optIdx];
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-all min-h-[48px] ${styleClass}`}
                        >
                          {picId && <PictureOptionIcon id={picId} />}
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <div className="rounded-lg bg-muted/60 px-3 py-2 text-xs text-foreground/90">
                      <strong>{ui.reviewPrefix}</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button variant="ghost" size="sm" onClick={() => setPhase("learn")}>
              {ui.reviewLesson}
            </Button>
            {submitted && !allCorrect ? (
              <Button variant="secondary" onClick={handleRetryQuiz}>
                <RotateCcw className="h-4 w-4" />
                {ui.retryQuiz}
              </Button>
            ) : (
              <Button disabled={!allAnswered} onClick={handleQuizSubmit}>
                {ui.checkAnswersUnlock}
              </Button>
            )}
          </div>
        </div>
      )}

      {/* PHASE 4: PASSED (6. REMEMBER + 7. REWARD / ACTION RESOURCES) */}
      {phase === "passed" && (
        <div className="space-y-3">
          {(isChild || lesson.rememberTakeaway || lesson.safeActionCard) && (
            <div className="rounded-2xl border border-primary/20 bg-eswas-lavender/50 p-4 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" />
                {isChild
                  ? ui.rememberChild
                  : isTeen
                  ? ui.rememberTeen
                  : ui.rememberAdult}
              </p>
              <p className="text-xs sm:text-sm font-medium text-foreground leading-relaxed">
                {lesson.rememberTakeaway ??
                  lesson.slides[lesson.slides.length - 1]?.keyTakeaway ??
                  ui.exploreClueBody}
              </p>
              <ul className="space-y-1 text-xs text-muted-foreground list-disc list-inside">
                {(
                  lesson.safeActionCard?.steps ??
                  lesson.safeActionSteps ?? [ui.exploreClueBody]
                ).map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
              {!isChild && (
                <div className="flex flex-wrap gap-2 pt-1">
                  <Button size="sm" variant="outline" asChild>
                    <Link href="/help-support">{ui.supportGuidanceLink}</Link>
                  </Button>
                  <Button size="sm" variant="ghost" asChild>
                    <Link href="/rights-laws">{ui.rightsLawsLink}</Link>
                  </Button>
                </div>
              )}
            </div>
          )}

          {isChild ? (
            <CandyJarCelebration
              previousCandies={
                candiesBeforeQuiz ??
                Math.max(0, childCandySummary.totalCandies - (unlockResult?.candyGained ?? 0))
              }
              newCandies={childCandySummary.totalCandies}
              candyGained={unlockResult?.candyGained ?? 0}
              xpGained={unlockResult?.xpGained ?? 0}
              totalGoalCandies={childCandySummary.totalLessonsCount}
              variant={
                lesson.learningPathScope === "boys"
                  ? "boys"
                  : lesson.learningPathScope === "girls"
                  ? "girls"
                  : "shared"
              }
              completedModuleTitle={unlockResult?.completedModuleTitle}
              moduleStarUnlockedLabel={ui.moduleStarUnlocked}
              successTitle={ui.rewardChildTitle}
              successMessage={
                unlockResult && (unlockResult.candyGained ?? 0) > 0
                  ? `${ui.candyDropped} (+${unlockResult.candyGained} ${
                      unlockResult.candyGained === 1
                        ? dashboardsUi.candySingular
                        : dashboardsUi.candiesLabel
                    }, +${unlockResult.xpGained} XP)`
                  : unlockResult && unlockResult.xpGained > 0
                  ? `+${unlockResult.xpGained} XP — ${ui.starsEarnedNeedModule}`
                  : ui.greatReviewChild
              }
              candiesLabel={dashboardsUi.candiesLabel}
              candySingular={dashboardsUi.candySingular}
            />
          ) : (
            <div className="rounded-2xl border border-secondary/30 dark:border-secondary/35 bg-eswas-tealTint/60 dark:bg-secondary/15 p-6 text-center space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h4 className="font-display text-xl font-bold text-foreground">
                {ui.rewardOtherTitle}
              </h4>
              <p className="text-sm text-muted-foreground">
                {unlockResult && unlockResult.xpGained > 0
                  ? `+${unlockResult.xpGained} XP — ${ui.xpEarnedOther}`
                  : ui.greatReviewOther}
              </p>
            </div>
          )}

            {profile.ageGroup === "child" && (
              <p className="rounded-xl bg-eswas-coralTint dark:bg-accent/15 px-3.5 py-2 text-xs font-medium text-[#9b311b] dark:text-[#ffb4a2]">
                {ui.familyMissionUnlocked}
              </p>
            )}

            <SaveProgressInvite />

            <div className="flex flex-wrap justify-center gap-2 pt-2">
              {nextPlayableLesson &&
                (onSelectNextLesson ? (
                  <Button onClick={() => onSelectNextLesson(nextPlayableLesson.id)}>
                    {ui.nextLessonPrefix} {nextPlayableLesson.title}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button asChild>
                    <Link href={`/lessons/${nextPlayableLesson.id}`}>
                      {ui.nextLessonPrefix} {nextPlayableLesson.title}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                ))}
              {onFinishClose ? (
                <Button variant={nextPlayableLesson ? "outline" : "default"} onClick={onFinishClose}>
                  <Sparkles className="h-4 w-4" />
                  {ui.learningPathBtn}
                </Button>
              ) : (
                <>
                  <Button variant={nextPlayableLesson ? "outline" : "default"} asChild>
                    <Link href="/dashboard">
                      <Sparkles className="h-4 w-4" />
                      {ui.learningPathBtn}
                    </Link>
                  </Button>
                  <Button variant="ghost" asChild>
                    <Link href="/learning-path">{ui.learningPathBtn}</Link>
                  </Button>
                </>
              )}
            </div>
        </div>
      )}
    </div>
  );
}
