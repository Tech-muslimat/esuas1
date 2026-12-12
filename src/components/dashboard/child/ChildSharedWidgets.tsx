"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  Check,
  Clock,
  Hand,
  Info,
  Lock,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Video,
  Volume2,
} from "lucide-react";
import { CHILD_PATH_META } from "@/data/child-paths";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { getSpeechLangCode } from "@/lib/i18n";
import { speakText } from "@/lib/speech";
import { getUiDictionary } from "@/data/translations/ui";
import { getExtraUi } from "@/data/translations/ui-extra";
import { cn } from "@/lib/utils";
import {
  AgeGroupProfile,
  ChildLearningPath,
  LessonItem,
  ManagedChildProfile,
} from "@/types/dashboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  AnimatedAiCompanion,
  ChildPathIcon,
  LessonIllustration,
} from "@/components/dashboard/Illustrations";

export const SAFE_HELPERS = [
  { label: "Parent", tip: "You can always tell Mom or Dad if anything feels scary." },
  { label: "Grandparent", tip: "Grandparents love keeping you safe and listening." },
  { label: "Teacher", tip: "Teachers at school are safe grown-ups who help." },
  { label: "Aunt / Uncle", tip: "Trusted family members help when you speak up." },
  { label: "Safe Adult", tip: "Keep telling safe adults until someone listens!" },
];

export function findPreviousLessonTitle(
  allLessons: LessonItem[],
  lessonId: string
): string | undefined {
  const idx = allLessons.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return undefined;
  return allLessons[idx - 1]?.title;
}

export function ChildProfileSwitcherBar({
  managedChildren,
  activeChildId,
  onSelectChild,
}: {
  managedChildren: ManagedChildProfile[];
  activeChildId: string | null;
  onSelectChild: (childId: string) => void;
}) {
  const { locale } = useSafeSteps();
  const ui = getUiDictionary(locale).dashboards;
  const extra = getExtraUi(locale);
  if (managedChildren.length <= 1) return null;

  const girlsProfiles = managedChildren.filter((c) => c.learningPath === "girls");
  const boysProfiles = managedChildren.filter((c) => c.learningPath === "boys");
  const unassignedProfiles = managedChildren.filter((c) => !c.learningPath);

  const renderChildPill = (child: ManagedChildProfile) => {
    const isSelected = activeChildId === child.id;
    const isBoys = child.learningPath === "boys";
    return (
      <button
        key={child.id}
        type="button"
        onClick={() => onSelectChild(child.id)}
        className={cn(
          "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition min-h-[38px]",
          isSelected
            ? isBoys
              ? "border-eswas-teal bg-eswas-tealTint text-eswas-teal shadow-soft"
              : "border-eswas-plum bg-eswas-lavender text-eswas-plum shadow-soft"
            : "border-eswas-border bg-background text-foreground hover:border-eswas-plum/40"
        )}
      >
        <ChildPathIcon path={child.learningPath} className="h-3.5 w-3.5" />
        <span>{child.nickname}</span>
      </button>
    );
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2 rounded-2xl border border-eswas-border bg-white/95 p-3.5 shadow-soft">
      {/* Females / Girls Group */}
      <div className="rounded-xl border border-eswas-plum/20 bg-[#fdf8fc] p-2.5 space-y-1.5">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-eswas-plum">
          <ChildPathIcon path="girls" className="h-3.5 w-3.5" />
          <span>{ui.femalesSectionBadge} • {ui.girlsSectionTitle}</span>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={ui.girlsSectionTitle}>
          {girlsProfiles.length > 0 ? (
            girlsProfiles.map(renderChildPill)
          ) : (
            <span className="text-xs text-muted-foreground">{extra.childNoGirlProfile}</span>
          )}
        </div>
      </div>

      {/* Males / Boys Group */}
      <div className="rounded-xl border border-eswas-teal/25 bg-[#f4fbfb] p-2.5 space-y-1.5">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-eswas-teal">
          <ChildPathIcon path="boys" className="h-3.5 w-3.5" />
          <span>{ui.malesSectionBadge} • {ui.boysSectionTitle}</span>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label={ui.boysSectionTitle}>
          {boysProfiles.length > 0 ? (
            boysProfiles.map(renderChildPill)
          ) : (
            <span className="text-xs text-muted-foreground">{extra.childNoBoyProfile}</span>
          )}
        </div>
      </div>

      {unassignedProfiles.length > 0 && (
        <div className="sm:col-span-2 flex flex-wrap items-center gap-2 pt-1 border-t border-border/60">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
            <Users className="h-3.5 w-3.5" /> {extra.childUnassigned}
          </span>
          {unassignedProfiles.map(renderChildPill)}
        </div>
      )}
    </div>
  );
}

export function LegacyPathChooserBanner({
  childName,
  onChoosePath,
}: {
  childName: string;
  onChoosePath: (path: ChildLearningPath) => void;
}) {
  const { locale } = useSafeSteps();
  const ui = getUiDictionary(locale).dashboards;
  const extra = getExtraUi(locale);

  return (
    <Card className="rounded-3xl border-2 border-eswas-plum/25 bg-gradient-to-r from-[#f6e9f4]/75 via-white to-[#e0f3f4]/75 shadow-soft">
      <CardContent className="p-5 sm:p-6 space-y-4">
        <div>
          <Badge className="mb-1.5 bg-eswas-plum/10 text-eswas-plum border border-eswas-plum/20">
            {extra.childSectionsBadge}
          </Badge>
          <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">
            {extra.childLegacyBannerTitle(childName)}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            {extra.childLegacyBannerDesc}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {(["girls", "boys"] as ChildLearningPath[]).map((pathKey) => {
            const meta = CHILD_PATH_META[pathKey];
            const isGirls = pathKey === "girls";
            return (
              <button
                key={pathKey}
                type="button"
                onClick={() => onChoosePath(pathKey)}
                className={cn(
                  "flex flex-col justify-between gap-3 rounded-2xl border-2 p-4 text-left transition hover:shadow-card bg-white",
                  isGirls
                    ? "border-eswas-plum/30 hover:border-eswas-plum bg-gradient-to-br from-[#fdf8fc] to-white"
                    : "border-eswas-teal/35 hover:border-eswas-teal bg-gradient-to-br from-[#f4fbfb] to-white"
                )}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                      isGirls
                        ? "bg-[#f1dff0] text-eswas-plum"
                        : "bg-[#d5eff1] text-eswas-teal"
                    )}
                    aria-hidden="true"
                  >
                    <ChildPathIcon path={pathKey} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={cn(
                        "block text-[10px] font-bold uppercase tracking-wider",
                        isGirls ? "text-eswas-plum" : "text-eswas-teal"
                      )}
                    >
                      {isGirls ? ui.femalesSectionBadge : ui.malesSectionBadge}
                    </span>
                    <span
                      className={cn(
                        "block text-base font-bold",
                        isGirls ? "text-eswas-plum" : "text-eswas-teal"
                      )}
                    >
                      {isGirls ? ui.girlsPathTitle : ui.boysPathTitle}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground leading-snug">
                      {locale === "en"
                        ? meta.shortDescription
                        : isGirls
                        ? ui.girlsMapTitle
                        : ui.boysMapTitle}
                    </span>
                  </span>
                </div>
                <span
                  className={cn(
                    "inline-flex items-center justify-center rounded-xl px-3 py-2 text-xs font-bold text-white",
                    isGirls ? "bg-eswas-plum" : "bg-eswas-teal"
                  )}
                >
                  {isGirls ? extra.childOpenGirlsPart : extra.childOpenBoysPart}
                </span>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

export function PathModuleCard({
  lesson,
  previousLessonTitle,
  themeVariant = "shared",
  onSelect,
  onLockedNotice,
}: {
  lesson: LessonItem;
  previousLessonTitle?: string;
  themeVariant?: "girls" | "boys" | "shared";
  onSelect: (lesson: LessonItem) => void;
  onLockedNotice?: (message: string) => void;
}) {
  const { locale } = useSafeSteps();
  const extra = getExtraUi(locale);
  const isCompleted = lesson.status === "completed";
  const isCurrent = lesson.status === "current";
  const isLocked = lesson.status === "locked";

  const handleClick = () => {
    if (isLocked) {
      onLockedNotice?.(extra.childUnlockPrevNotice(previousLessonTitle, lesson.title));
      return;
    }
    onSelect(lesson);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "group w-full rounded-3xl border-2 p-4 text-left transition-all flex flex-col justify-between gap-3",
        isCompleted &&
          "border-secondary/35 bg-eswas-tealTint/45 hover:bg-eswas-tealTint/70",
        isCurrent &&
          (themeVariant === "boys"
            ? "border-eswas-teal bg-white hover:bg-eswas-tealTint/30 shadow-soft"
            : "border-eswas-plum bg-white hover:bg-eswas-lavender/45 shadow-soft"),
        isLocked && "border-border bg-muted/25 opacity-80 hover:opacity-100"
      )}
    >
      <div className="flex items-start gap-3.5 w-full">
        <LessonIllustration type={lesson.illustrationType} />

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              {lesson.moduleTag}
            </span>
            {isCompleted && (
              <Badge variant="success" className="text-[10px] py-0 px-2">
                <Check className="h-3 w-3" /> {extra.childDoneBadge}
              </Badge>
            )}
            {isCurrent && (
              <Badge
                className={cn(
                  "text-[10px] py-0 px-2",
                  themeVariant === "boys" ? "bg-eswas-teal text-white" : ""
                )}
              >
                {extra.childReadyToPlay}
              </Badge>
            )}
            {isLocked && (
              <Badge variant="outline" className="text-[10px] py-0 px-2">
                <Lock className="h-2.5 w-2.5" /> {extra.childLockedBadge}
              </Badge>
            )}
          </div>

          <h4 className="font-display text-sm sm:text-base font-bold text-foreground leading-snug">
            {lesson.title}
          </h4>
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
            {lesson.shortDescription}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1 border-t border-border/50 w-full text-xs">
        <div className="flex items-center gap-2 text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {lesson.durationMinutes} {extra.childMinLabel}
          </span>
          <span>•</span>
          <span className="font-medium text-foreground">
            {isCompleted
              ? extra.childPctDone
              : isCurrent
              ? `${lesson.progressPercent}${extra.childPctStartedSuffix}`
              : extra.childQuizLocked}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant={isCompleted ? "success" : isCurrent ? "amber" : "outline"}>
            <Sparkles className="h-3 w-3" />+{lesson.xpReward} XP
          </Badge>
          {!isLocked && (
            <span
              className={cn(
                "inline-flex h-8 w-8 items-center justify-center rounded-full text-white transition-transform group-hover:scale-105",
                isCompleted
                  ? "bg-secondary"
                  : themeVariant === "boys"
                  ? "bg-eswas-teal"
                  : "bg-eswas-plum"
              )}
              aria-hidden="true"
            >
              <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

export function SharedFoundationSection({
  sharedLessons,
  allLessons,
  onSelectLesson,
  accentColor = "plum",
}: {
  sharedLessons: LessonItem[];
  allLessons: LessonItem[];
  onSelectLesson: (lesson: LessonItem) => void;
  accentColor?: "plum" | "teal";
}) {
  const { locale } = useSafeSteps();
  const ui = getUiDictionary(locale).dashboards;
  const extra = getExtraUi(locale);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const completedCount = sharedLessons.filter((l) => l.status === "completed").length;

  return (
    <Card className="rounded-3xl border-2 border-border bg-white shadow-soft">
      <CardContent className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-eswas-coral">
              <ShieldCheck className="h-4 w-4" />
              {extra.childCoreSafetyTag}
            </div>
            <h3 className="font-display text-lg font-bold text-foreground mt-0.5">
              {ui.sharedMapTitle}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {extra.childCoreSubtitle}
            </p>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "font-bold",
              accentColor === "teal"
                ? "border-eswas-teal/30 bg-eswas-tealTint/60 text-eswas-teal"
                : "border-eswas-plum/30 bg-eswas-lavender/60 text-eswas-plum"
            )}
          >
            {completedCount}/{sharedLessons.length} {extra.childCoreDoneSuffix}
          </Badge>
        </div>

        {lockedNotice && (
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-eswas-coral/35 bg-eswas-coralTint px-3.5 py-2.5 text-xs text-[#9b311b]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Info className="h-4 w-4 shrink-0" />
              {lockedNotice}
            </span>
            <button
              type="button"
              onClick={() => setLockedNotice(null)}
              className="underline font-semibold"
            >
              {extra.childDismiss}
            </button>
          </div>
        )}

        <div className="grid gap-3.5 md:grid-cols-2">
          {sharedLessons.map((lesson) => (
            <PathModuleCard
              key={lesson.id}
              lesson={lesson}
              previousLessonTitle={findPreviousLessonTitle(allLessons, lesson.id)}
              themeVariant="shared"
              onSelect={(selected) => {
                setLockedNotice(null);
                onSelectLesson(selected);
              }}
              onLockedNotice={(msg) => setLockedNotice(msg)}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

const HELPER_FINGER_EMOJIS = ["👨‍👩‍👧", "👵", "👩‍🏫", "👩‍⚕️", "🛡️"];

export function ChildQuickPlayTiles({
  variant = "girls",
}: {
  variant?: "girls" | "boys" | "shared";
}) {
  const isBoys = variant === "boys";
  const tiles = [
    {
      href: "/learning-path",
      emoji: "📖",
      title: "Picture Books",
      subtitle: "Read & listen!",
      tone: isBoys
        ? "border-eswas-teal/35 bg-[#e6f7f8] hover:border-eswas-teal"
        : "border-eswas-plum/30 bg-[#f8ecf7] hover:border-eswas-plum",
    },
    {
      href: "/ai-tutor",
      emoji: "🎬",
      title: "Lumi Videos",
      subtitle: "Watch fun videos!",
      tone: "border-amber-300 bg-amber-50/90 hover:border-amber-500",
    },
    {
      href: "/community",
      emoji: "🌟",
      title: "Kindness Game",
      subtitle: "Pick the right answer!",
      tone: "border-emerald-300 bg-emerald-50/90 hover:border-emerald-500",
    },
    {
      href: "/help-support",
      emoji: "🖐️",
      title: "Safe Helpers",
      subtitle: "Grown-ups who help!",
      tone: "border-rose-300 bg-rose-50/90 hover:border-rose-400",
    },
  ];

  return (
    <div className="space-y-2">
      <p className="font-display text-sm sm:text-base font-extrabold text-foreground px-1">
        Pick Something Fun! ✨
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {tiles.map((tile) => (
          <Link
            key={tile.href}
            href={tile.href}
            className={cn(
              "group flex flex-col items-center text-center rounded-3xl border-2 p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card",
              tile.tone
            )}
          >
            <span
              aria-hidden="true"
              className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-3xl shadow-xs group-hover:scale-105 transition-transform"
            >
              {tile.emoji}
            </span>
            <span className="font-display text-sm font-extrabold text-foreground">
              {tile.title}
            </span>
            <span className="text-[11px] font-medium text-muted-foreground mt-0.5">
              {tile.subtitle}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ChildSafeHelpersCard({
  accent = "coral",
}: {
  accent?: "coral" | "teal";
}) {
  const { locale } = useSafeSteps();
  const extra = getExtraUi(locale);
  const speechLang = getSpeechLangCode(locale);
  const [selectedHelper, setSelectedHelper] = useState<number>(0);

  return (
    <Card
      className={cn(
        "rounded-3xl border-2 shadow-soft",
        accent === "teal" ? "border-eswas-teal/35" : "border-eswas-coral/35"
      )}
    >
      <CardContent className="p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold flex items-center gap-2">
            <Hand
              className={cn(
                "h-4 w-4",
                accent === "teal" ? "text-eswas-teal" : "text-eswas-coral"
              )}
            />
            <span>🖐️ {extra.childSafeHelpersTitle}</span>
          </h3>
          <span className="text-[11px] text-muted-foreground">{extra.childTapEachFinger}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {extra.childSafeHelpers.map((helper, idx) => (
            <button
              key={helper.label}
              type="button"
              onClick={() => {
                setSelectedHelper(idx);
                speakText(`${helper.label}. ${helper.tip}`, speechLang);
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-2xl px-3 py-2 text-xs font-bold transition-all min-h-[42px]",
                selectedHelper === idx
                  ? accent === "teal"
                    ? "bg-eswas-teal text-white shadow-sm scale-105"
                    : "bg-primary text-primary-foreground shadow-sm scale-105"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              <span aria-hidden="true">{HELPER_FINGER_EMOJIS[idx] ?? "⭐"}</span>
              <span>{helper.label}</span>
            </button>
          ))}
        </div>

        <div
          className={cn(
            "rounded-2xl p-3.5 text-xs sm:text-sm font-medium text-foreground leading-relaxed flex items-start justify-between gap-2",
            accent === "teal" ? "bg-eswas-tealTint/70" : "bg-eswas-coralTint/70"
          )}
        >
          <span>{extra.childSafeHelpers[selectedHelper]?.tip}</span>
          <button
            type="button"
            aria-label="Listen"
            onClick={() => {
              const h = extra.childSafeHelpers[selectedHelper];
              if (h) speakText(`${h.label}. ${h.tip}`, speechLang);
            }}
            className="shrink-0 rounded-xl bg-white/80 p-1.5 text-primary hover:bg-white"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

export function ChildLumiCompanionCard({
  mascotName,
  description,
  variant = "girls",
}: {
  mascotName: string;
  description: string;
  variant?: "girls" | "boys" | "shared";
}) {
  return (
    <Card
      className={cn(
        "rounded-3xl border-2 shadow-card",
        variant === "boys" ? "border-eswas-teal/35" : "border-eswas-plum/25"
      )}
    >
      <CardContent className="p-5 flex items-center gap-4">
        <AnimatedAiCompanion ageGroup="child" />
        <div className="space-y-2 min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-secondary">
            Safe Child Videos
          </p>
          <h3 className="font-display text-lg font-bold">{mascotName} Safety Videos</h3>
          <p className="text-xs text-muted-foreground leading-snug">{description}</p>
          <Button
            size="sm"
            variant={variant === "boys" ? "secondary" : "default"}
            className="rounded-xl"
            asChild
          >
            <Link href="/ai-tutor">
              <Video className="h-4 w-4" />
              Watch {mascotName} Videos
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function ChildProgressSummaryCard({
  profile,
  pathLabel,
  pathLessonsCount,
  pathCompletedCount,
  sharedLessonsCount,
  sharedCompletedCount,
}: {
  profile: AgeGroupProfile;
  pathLabel?: string;
  pathLessonsCount?: number;
  pathCompletedCount?: number;
  sharedLessonsCount: number;
  sharedCompletedCount: number;
}) {
  const { locale } = useSafeSteps();
  const ui = getUiDictionary(locale).dashboards;
  const extra = getExtraUi(locale);
  const totalCompleted = profile.lessons.filter((l) => l.status === "completed").length;
  const totalCount = Math.max(1, profile.lessons.length);
  const overallPct = Math.round((totalCompleted / totalCount) * 100);

  return (
    <Card className="rounded-3xl shadow-soft">
      <CardContent className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold flex items-center gap-2">
            <Award className="h-4 w-4 text-eswas-coral" />
            {ui.myJourneyTitle}
          </h3>
          <span className="text-xs font-bold text-primary">{profile.xpTotal} {ui.starsLabel}</span>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>
              {totalCompleted} {extra.childOfWord} {totalCount} {extra.childStoriesDoneSuffix}
            </span>
            <span className="font-bold text-foreground">{overallPct}%</span>
          </div>
          <Progress value={overallPct} />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-2xl bg-muted/60 p-2.5">
            <p className="text-[10px] font-bold uppercase text-muted-foreground">
              {extra.childSharedSafetyLabel}
            </p>
            <p className="font-display text-sm font-bold text-foreground mt-0.5">
              {sharedCompletedCount}/{sharedLessonsCount} {extra.childDoneShort}
            </p>
          </div>
          {pathLabel && pathLessonsCount !== undefined && pathCompletedCount !== undefined ? (
            <div className="rounded-2xl bg-muted/60 p-2.5">
              <p className="text-[10px] font-bold uppercase text-muted-foreground truncate">
                {pathLabel}
              </p>
              <p className="font-display text-sm font-bold text-foreground mt-0.5">
                {pathCompletedCount}/{pathLessonsCount} {extra.childDoneShort}
              </p>
            </div>
          ) : (
            <div className="rounded-2xl bg-muted/60 p-2.5">
              <p className="text-[10px] font-bold uppercase text-muted-foreground">{extra.childStreakLabel}</p>
              <p className="font-display text-sm font-bold text-foreground mt-0.5">
                {profile.streakDays} {extra.childDaysSuffix}
              </p>
            </div>
          )}
        </div>

        <div className="space-y-2 pt-1 border-t border-border/60">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-foreground">{extra.childMyStarStickers}</span>
            <span className="text-muted-foreground">
              {profile.badges.filter((b) => b.earned).length}/{profile.badges.length}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {profile.badges.map((b) => (
              <span
                key={b.id}
                className={cn(
                  "inline-flex items-center gap-1 rounded-2xl px-2.5 py-1 text-[11px] font-semibold border",
                  b.earned
                    ? "border-eswas-coral/35 bg-eswas-coralTint text-[#9b311b]"
                    : "border-border bg-muted/40 text-muted-foreground"
                )}
              >
                {b.earned && <Star className="h-3 w-3 fill-current shrink-0" />}
                {b.title}
              </span>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
