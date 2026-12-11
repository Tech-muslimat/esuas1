"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Flame,
  Play,
  Sparkles,
  MessageCircle,
  Scale,
  LifeBuoy,
  ArrowRight,
  Award,
  Heart,
  Users,
  ShieldCheck,
  Lock,
  CheckCircle2,
  Lightbulb,
  MapPin,
  GraduationCap,
  HeartHandshake,
  BookOpen,
} from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { ETHIOPIAN_REGIONS } from "@/data/teen-ethiopia";
import { getLessonsForChildPath } from "@/data/child-paths";
import {
  getLocalizedTeenContextBox,
  resolveLocalizedLessons,
} from "@/data/translations";
import { getUiDictionary } from "@/data/translations/ui";
import { getExtraUi } from "@/data/translations/ui-extra";
import {
  AdultTrack,
  ChildLearningPath,
  LessonItem,
  LocaleCode,
} from "@/types/dashboard";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  AnimatedAiCompanion,
  ChildPathIcon,
  LessonIllustration,
  MascotIllustration,
  ProgressRing,
} from "./Illustrations";
import { LearningPathPreview } from "./LearningPathPreview";
import { ChildProfileSwitcherBar } from "./child/ChildSharedWidgets";
import { GirlsDashboard } from "./child/GirlsDashboard";
import { BoysDashboard } from "./child/BoysDashboard";
import { LegacyChildDashboard } from "./child/LegacyChildDashboard";
import { AdultCompletionCertificateModal } from "./adult/AdultCompletionCertificateModal";

/* -------------------------------------------------------------------------- */
/* Reusable Interactive GBV Myth vs. Reality Card                             */
/* -------------------------------------------------------------------------- */
function MythVsRealityCard({
  statement,
  isFact,
  explanation,
  mature = false,
  locale = "en",
}: {
  statement: string;
  isFact: boolean;
  explanation: string;
  mature?: boolean;
  locale?: LocaleCode;
}) {
  const [picked, setPicked] = useState<null | "myth" | "fact">(null);
  const extra = getExtraUi(locale);
  const isCorrect =
    picked !== null && ((picked === "fact" && isFact) || (picked === "myth" && !isFact));

  return (
    <Card className={mature ? "rounded-xl shadow-soft" : "rounded-2xl shadow-soft"}>
      <CardContent className="p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-primary">
            <Lightbulb className="h-3.5 w-3.5 text-eswas-coral" />
            {extra.mythCheckTitle}
          </span>
          {picked && (
            <Badge variant={isCorrect ? "success" : "amber"} className="text-[10px]">
              {isFact ? extra.realityBtn : extra.mythBtn}
            </Badge>
          )}
        </div>

        <p className="text-sm font-medium leading-snug text-foreground">
          &ldquo;{statement}&rdquo;
        </p>

        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            size="sm"
            variant={picked === "myth" ? (isFact ? "destructive" : "secondary") : "outline"}
            onClick={() => setPicked("myth")}
          >
            {extra.mythBtn}
          </Button>
          <Button
            type="button"
            size="sm"
            variant={picked === "fact" ? (isFact ? "secondary" : "destructive") : "outline"}
            onClick={() => setPicked("fact")}
          >
            {extra.realityBtn}
          </Button>
        </div>

        {picked && (
          <p className="rounded-xl bg-muted/50 p-3 text-xs text-foreground/90 leading-relaxed">
            {explanation}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. CHILDREN (5-10): Learning-Path Dispatcher (Girls / Boys / Legacy)       */
/* -------------------------------------------------------------------------- */
export function ChildOverview() {
  const router = useRouter();
  const {
    profile,
    locale,
    activeChild,
    managedChildren,
    childCandySummary,
    selectActiveChild,
    setChildLearningPath,
    chooseLegacyChildPath,
  } = useSafeSteps();

  // Allows cleanly viewing/keeping Females (Girls) and Males (Boys) sections apart
  // on the Children page, even when switching between sections or previewing the other section.
  const [sectionOverride, setSectionOverride] = useState<ChildLearningPath | null>(null);

  const childName = activeChild?.nickname ?? profile.learnerFirstName;
  const lockedChildPath: ChildLearningPath | null =
    activeChild?.gender === "boy"
      ? "boys"
      : activeChild?.gender === "girl"
        ? "girls"
        : activeChild?.learningPath ?? null;
  const learningPath = lockedChildPath ?? sectionOverride ?? activeChild?.learningPath;
  const childKey = activeChild?.id ?? "legacy-child";
  const sameSectionChildren = lockedChildPath
    ? managedChildren.filter((c) => c.learningPath === lockedChildPath)
    : managedChildren;

  const girlsProfileMatch = managedChildren.find((c) => c.learningPath === "girls");
  const boysProfileMatch = managedChildren.find((c) => c.learningPath === "boys");

  const handleSelectSection = (section: ChildLearningPath) => {
    const match = section === "girls" ? girlsProfileMatch : boysProfileMatch;
    if (match) {
      setSectionOverride(null);
      selectActiveChild(match.id);
      return;
    }
    if (!activeChild?.learningPath) {
      setSectionOverride(null);
      chooseLegacyChildPath(section);
      return;
    }
    setSectionOverride(section);
  };

  const handleAssignChildPath = (path: ChildLearningPath) => {
    setSectionOverride(null);
    if (activeChild) {
      setChildLearningPath(activeChild.id, path);
    } else {
      chooseLegacyChildPath(path);
    }
  };

  const handleOpenLessonPage = (lesson: LessonItem) => {
    router.push(`/lessons/${lesson.id}`);
  };

  const previewLessons =
    sectionOverride && sectionOverride !== activeChild?.learningPath
      ? resolveLocalizedLessons(
          getLessonsForChildPath(sectionOverride).map((l) =>
            (sectionOverride === "boys" && l.id === "boy-1") ||
            (sectionOverride === "girls" && l.id === "girl-1") ||
            l.id === "child-1"
              ? { ...l, status: "current" as const }
              : l
          ),
          locale
        )
      : profile.lessons;
  const displayProfile =
    sectionOverride && sectionOverride !== activeChild?.learningPath
      ? { ...profile, lessons: previewLessons }
      : profile;

  const ui = getUiDictionary(locale).dashboards;

  return (
    <div className="space-y-6">
      {/* Show Girls/Boys Section Switcher only when child has no assigned gender/path */}
      {!lockedChildPath && (
        <div className="grid gap-3 sm:grid-cols-2 rounded-3xl border border-eswas-border bg-white p-3 shadow-soft">
        <button
          type="button"
          onClick={() => handleSelectSection("girls")}
          className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${
            learningPath === "girls"
              ? "border-eswas-plum bg-eswas-lavender/70 shadow-soft"
              : "border-border bg-[#fdf8fc] hover:border-eswas-plum/45"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1dff0] text-eswas-plum">
              <ChildPathIcon path="girls" className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-eswas-plum">
                {ui.femalesSectionBadge}
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-foreground truncate">
                {ui.girlsSectionTitle}
                {girlsProfileMatch ? ` (${girlsProfileMatch.nickname})` : ""}
              </p>
            </div>
          </div>
          <span
            className={`shrink-0 rounded-xl px-2.5 py-1 text-[11px] font-bold ${
              learningPath === "girls"
                ? "bg-eswas-plum text-white"
                : "bg-white text-eswas-plum border border-eswas-plum/25"
            }`}
          >
            {learningPath === "girls" ? ui.active : ui.open}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleSelectSection("boys")}
          className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left transition ${
            learningPath === "boys"
              ? "border-eswas-teal bg-eswas-tealTint/75 shadow-soft"
              : "border-border bg-[#f4fbfb] hover:border-eswas-teal/45"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d5eff1] text-eswas-teal">
              <ChildPathIcon path="boys" className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-eswas-teal">
                {ui.malesSectionBadge}
              </p>
              <p className="font-display text-sm sm:text-base font-bold text-foreground truncate">
                {ui.boysSectionTitle}
                {boysProfileMatch ? ` (${boysProfileMatch.nickname})` : ""}
              </p>
            </div>
          </div>
          <span
            className={`shrink-0 rounded-xl px-2.5 py-1 text-[11px] font-bold ${
              learningPath === "boys"
                ? "bg-eswas-teal text-white"
                : "bg-white text-eswas-teal border border-eswas-teal/25"
            }`}
          >
            {learningPath === "boys" ? ui.active : ui.open}
          </span>
        </button>
        </div>
      )}

      <ChildProfileSwitcherBar
        managedChildren={sameSectionChildren}
        activeChildId={activeChild?.id ?? null}
        onSelectChild={(childId) => {
          setSectionOverride(null);
          selectActiveChild(childId);
        }}
      />

      {learningPath === "girls" ? (
        <GirlsDashboard
          key={`girls-${childKey}`}
          profile={displayProfile}
          childName={
            sectionOverride === "girls" && girlsProfileMatch
              ? girlsProfileMatch.nickname
              : childName
          }
          candySummary={childCandySummary}
          onSelectLesson={handleOpenLessonPage}
        />
      ) : learningPath === "boys" ? (
        <BoysDashboard
          key={`boys-${childKey}`}
          profile={displayProfile}
          childName={
            sectionOverride === "boys" && boysProfileMatch
              ? boysProfileMatch.nickname
              : childName
          }
          candySummary={childCandySummary}
          onSelectLesson={handleOpenLessonPage}
        />
      ) : (
        <LegacyChildDashboard
          key={`legacy-${childKey}`}
          profile={displayProfile}
          childName={childName}
          candySummary={childCandySummary}
          onChoosePath={handleAssignChildPath}
          onSelectLesson={handleOpenLessonPage}
        />
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. TEENAGERS (11-17): Ethiopian Know Your Rights & Safety Workspace        */
/* -------------------------------------------------------------------------- */
export function TeenOverview() {
  const router = useRouter();
  const {
    profile,
    locale,
    selectedTeenRegion,
    setSelectedTeenRegion,
    togglePostReaction,
  } = useSafeSteps();
  const teenContextBox = getLocalizedTeenContextBox(locale);
  const ui = getUiDictionary(locale).dashboards;
  const extra = getExtraUi(locale);
  const [rightTab, setRightTab] = useState<"community" | "badges">("community");

  const currentLesson =
    profile.lessons.find((l) => l.status === "current") ??
    profile.lessons[profile.lessons.length - 1];
  const completedCount = profile.lessons.filter((l) => l.status === "completed").length;
  const overallPct = Math.round(
    (completedCount / Math.max(1, profile.lessons.length)) * 100
  );
  const topPost = profile.communityPosts.find((p) => p.moderationStatus === "approved");

  const teenModules = useMemo(() => {
    const groups: { moduleId: string; moduleTitle: string; lessons: LessonItem[] }[] = [];
    const indexById = new Map<string, number>();
    profile.lessons.forEach((l) => {
      const idx = indexById.get(l.moduleId);
      if (idx !== undefined) {
        groups[idx].lessons.push(l);
      } else {
        indexById.set(l.moduleId, groups.length);
        groups.push({ moduleId: l.moduleId, moduleTitle: l.moduleTitle, lessons: [l] });
      }
    });
    return groups;
  }, [profile.lessons]);

  const activeRegionMeta =
    ETHIOPIAN_REGIONS.find((r) => r.id === selectedTeenRegion) ?? ETHIOPIAN_REGIONS[0];

  return (
    <div className="space-y-6">
      {/* Sleek Premium Hero with Mastery Ring */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#5d2061] via-eswas-plum to-eswas-teal p-6 sm:p-7 text-white shadow-xl"
      >
        <div className="pointer-events-none absolute -right-10 -bottom-16 h-56 w-56 rounded-full bg-eswas-teal/30 blur-3xl" />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm px-3 py-1">
                <ShieldCheck className="h-3.5 w-3.5 text-[#a7f3f8]" />
                {ui.teenPrivatePill}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-eswas-coral/25 border border-[#ffb4a2]/35 px-3 py-1 text-[#ffe2da]">
                <Flame className="h-3.5 w-3.5 text-[#ffb4a2]" />
                {profile.streakDays}-{ui.teenDayStreak}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1">
                <Sparkles className="h-3.5 w-3.5 text-[#ffd5ca]" />
                {completedCount}/{profile.lessons.length} {ui.teenLessonsLabel} • {profile.xpTotal} XP
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {ui.teenHeroHeadline}
            </h2>
            <p className="text-xs sm:text-sm text-white/85">
              {ui.teenHeroSub}
            </p>

            <div className="max-w-xs space-y-1">
              <div className="flex justify-between text-[11px] text-white/80">
                <span>{ui.teenDailyGoal}</span>
                <span>
                  {profile.dailyCompletedMinutes}/{profile.dailyGoalMinutes} {extra.childMinLabel}
                </span>
              </div>
              <Progress
                value={Math.round(
                  (profile.dailyCompletedMinutes / profile.dailyGoalMinutes) * 100
                )}
                className="h-2 bg-white/20"
                indicatorClassName="bg-eswas-coral"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <ProgressRing value={overallPct} label={ui.teenMastery} />
            <div className="hidden sm:block">
              <MascotIllustration ageGroup="teen" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Regional Context Selector & Ethiopian Context Box */}
      <Card className="border-border bg-card shadow-soft">
        <CardContent className="p-4 space-y-3">
          <div className="rounded-xl border border-secondary/20 bg-eswas-tealTint/40 p-3.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold text-foreground">{teenContextBox.heading}</p>
              <span className="text-[10px] rounded bg-amber-100 px-2 py-0.5 font-semibold text-amber-900">
                {teenContextBox.reviewBadge}
              </span>
            </div>
            <ul className="space-y-1 text-xs text-muted-foreground list-disc pl-4">
              {teenContextBox.facts.map((fact, idx) => (
                <li key={idx}>{fact}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-foreground">
              <MapPin className="h-4 w-4 text-secondary" />
              <span>{ui.teenRegionalLabel}</span>
            </div>
            <span className="text-[11px] text-muted-foreground">
              {ui.teenRegionalNote}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select Ethiopian region">
            {ETHIOPIAN_REGIONS.map((reg) => {
              const active = selectedTeenRegion === reg.id;
              return (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => setSelectedTeenRegion(reg.id)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "border-secondary bg-eswas-tealTint text-eswas-teal"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {reg.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground">{activeRegionMeta.contextHint}</p>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          <Card className="border-primary/20 shadow-card overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-primary via-[#9b3f8f] to-secondary" />
            <CardContent className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <LessonIllustration type={currentLesson.illustrationType} />
              <div className="flex-1 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <Badge>{ui.teenContinue} • {currentLesson.moduleTag}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {currentLesson.durationMinutes} {extra.childMinLabel} • +{currentLesson.xpReward} XP
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold">{currentLesson.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {currentLesson.shortDescription}
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-2.5">
                  <Button
                    className="shadow-[0_3px_0_0_rgba(122,46,126,0.35)] whitespace-normal text-center h-auto min-h-[40px] py-2 max-w-full"
                    onClick={() => router.push(`/lessons/${currentLesson.id}`)}
                  >
                    <Play className="h-4 w-4 fill-current" />
                    {ui.teenContinue}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Organized Ethiopian Teen Curriculum Modules */}
          <Card className="border-border shadow-soft">
            <CardContent className="p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
                    {ui.teenCurriculumTag}
                  </p>
                  <h3 className="font-display text-lg font-bold">
                    {ui.teenModulesHeading} ({teenModules.length})
                  </h3>
                </div>
                <Button size="sm" variant="outline" asChild>
                  <Link href="/learning-path">
                    {ui.teenAllLessons} ({profile.lessons.length}) <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {teenModules.map((mod) => {
                  const doneInMod = mod.lessons.filter(
                    (l) => l.status === "completed"
                  ).length;
                  const nextPlayable =
                    mod.lessons.find((l) => l.status === "current") ??
                    mod.lessons.find((l) => l.status === "completed") ??
                    mod.lessons[0];
                  return (
                    <div
                      key={mod.moduleId}
                      className="rounded-2xl border border-border bg-muted/20 p-3.5 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-secondary">
                            {doneInMod}/{mod.lessons.length} {ui.teenDoneLabel}
                          </span>
                          {mod.lessons.some((l) => l.verificationNote) && (
                            <span className="text-[10px] rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-900">
                              {ui.teenPendingReview}
                            </span>
                          )}
                        </div>
                        <p className="font-display text-sm font-bold text-foreground leading-snug">
                          {mod.moduleTitle}
                        </p>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant={nextPlayable.status === "current" ? "default" : "outline"}
                        className="w-full"
                        onClick={() => router.push(`/lessons/${nextPlayable.id}`)}
                      >
                        <Play className="h-3.5 w-3.5" />
                        {nextPlayable.status === "current"
                          ? ui.teenOpenNext
                          : ui.teenReviewModule}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <LearningPathPreview compact />
        </div>

        <div className="lg:col-span-5 space-y-5">
          {/* AI Companion Card */}
          <Card className="border-secondary/25 dark:border-secondary/30 shadow-card bg-gradient-to-br from-card to-eswas-tealTint/40 dark:to-secondary/10">
            <CardContent className="p-5 flex items-center gap-4">
              <AnimatedAiCompanion ageGroup="teen" />
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-secondary">
                  {ui.teenCompanionTag}
                </p>
                <h3 className="font-display text-lg font-bold leading-tight">
                  {ui.teenCompanionTitle}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {profile.mascotName}: {ui.teenCompanionSub}
                </p>
                <div className="flex gap-2 pt-0.5">
                  <Button size="sm" asChild>
                    <Link href="/ai-tutor">
                      <MessageCircle className="h-4 w-4" /> {ui.teenStartChat}
                    </Link>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <Link href="/ai-tutor">{ui.teenFullView}</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Interactive GBV Myth vs Reality Card */}
          <MythVsRealityCard
            locale={locale}
            statement={extra.teenMythStatement}
            isFact={false}
            explanation={extra.teenMythExplanation}
          />

          {/* Unified Engagement Card */}
          <Card className="shadow-soft">
            <CardContent className="p-5 space-y-4">
              <div className="grid grid-cols-2 rounded-xl bg-muted p-1 gap-1">
                {(
                  [
                    { id: "community", label: extra.teenPeerSpaceTab, icon: Users },
                    { id: "badges", label: extra.teenBadgesTab, icon: Award },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setRightTab(tab.id)}
                      className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-all ${
                        rightTab === tab.id
                          ? "bg-card text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {rightTab === "community" && topPost && (
                <div className="space-y-3">
                  <div className="rounded-xl bg-muted/40 p-3.5 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold">{topPost.anonymousAuthor}</span>
                      <Badge className="text-[10px]">{topPost.category}</Badge>
                    </div>
                    <p className="text-xs text-foreground/85 line-clamp-2">{topPost.content}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => togglePostReaction(topPost.id)}
                      className={`inline-flex items-center gap-1 ${
                        topPost.userReacted
                          ? "text-eswas-coral font-semibold"
                          : "text-muted-foreground"
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${topPost.userReacted ? "fill-current" : ""}`}
                      />
                      {topPost.reactions}
                    </button>
                    <Link href="/community" className="font-semibold text-primary hover:underline">
                      {extra.visitCommunity}
                    </Link>
                  </div>
                </div>
              )}

              {rightTab === "badges" && (
                <div className="flex flex-wrap gap-2">
                  {profile.badges.map((b) => (
                    <span
                      key={b.id}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium ${
                        b.earned
                          ? "border-eswas-coral/35 bg-eswas-coralTint text-[#9b311b] dark:bg-accent/20 dark:text-[#ffb4a2]"
                          : "border-border text-muted-foreground"
                      }`}
                    >
                      {b.earned ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-eswas-coral" />
                      ) : (
                        <Lock className="h-3 w-3" />
                      )}
                      {b.title}
                    </span>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-eswas-tealTint/45 dark:bg-secondary/10 border-secondary/25">
            <CardContent className="p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-xs font-medium">
                <LifeBuoy className="h-4 w-4 text-secondary shrink-0" />
                <span>{extra.discreetHelpDesc}</span>
              </div>
              <Button size="sm" variant="secondary" asChild>
                <Link href="/help-support">{ui.open}</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. ADULTS (18+): Differentiated Campus & Work / Home & Family Workspaces   */
/* -------------------------------------------------------------------------- */
export function AdultOverview() {
  const router = useRouter();
  const { profile, locale, adultTrack, selectAdultTrack } = useSafeSteps();
  const ui = getUiDictionary(locale).dashboards;
  const extra = getExtraUi(locale);
  const [certOpen, setCertOpen] = useState(false);

  const effectiveTrack: AdultTrack = adultTrack ?? "campus-work";
  const isCampusWork = effectiveTrack === "campus-work";

  const currentLesson =
    profile.lessons.find((l) => l.status === "current" && l.adultTrackScope === effectiveTrack) ??
    profile.lessons.find((l) => l.status === "current") ??
    profile.lessons[profile.lessons.length - 1];
  const completed = profile.lessons.filter((l) => l.status === "completed").length;
  const overallPct = Math.round(
    (completed / Math.max(1, profile.lessons.length)) * 100
  );

  const trackModules = useMemo(() => {
    const groups: { moduleId: string; moduleTitle: string; lessons: LessonItem[] }[] = [];
    const indexById = new Map<string, number>();
    profile.lessons.forEach((l) => {
      const idx = indexById.get(l.moduleId);
      if (idx !== undefined) {
        groups[idx].lessons.push(l);
      } else {
        indexById.set(l.moduleId, groups.length);
        groups.push({ moduleId: l.moduleId, moduleTitle: l.moduleTitle, lessons: [l] });
      }
    });
    return groups;
  }, [profile.lessons]);

  const pillars = isCampusWork ? extra.adultCampusPillars : extra.adultFamilyPillars;

  return (
    <div className="space-y-6">
      {/* Track Switcher Bar (Keeps Campus & Work and Home & Family strictly isolated) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
        <div className="text-xs">
          <span className="font-bold text-foreground">
            {adultTrack ? extra.adultActiveTrackLabel : extra.adultSelectTrackLabel}
          </span>{" "}
          <span className="text-muted-foreground">
            {isCampusWork ? extra.adultCampusTrackNote : extra.adultHomeTrackNote}
          </span>
        </div>
        <div className="inline-flex flex-wrap max-w-full rounded-xl border border-border bg-muted p-1 gap-1">
          <button
            type="button"
            onClick={() => selectAdultTrack("campus-work")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              isCampusWork
                ? "bg-secondary text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            {extra.adultCampusSwitchLabel}
          </button>
          <button
            type="button"
            onClick={() => selectAdultTrack("home-family")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              !isCampusWork
                ? "bg-primary text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <HeartHandshake className="h-3.5 w-3.5" />
            {extra.adultHomeSwitchLabel}
          </button>
        </div>
      </div>

      {/* Mature Executive Hero Differentiated by Track */}
      <div
        className={`relative overflow-hidden rounded-xl border p-6 sm:p-8 text-white shadow-xl ${
          isCampusWork
            ? "border-eswas-teal/40 bg-gradient-to-r from-[#1f2937] via-[#0e4d59] to-eswas-teal"
            : "border-eswas-plum/40 bg-gradient-to-r from-eswas-ink via-[#5d2061] to-[#873b78]"
        }`}
      >
        <div className="pointer-events-none absolute right-0 top-0 h-48 w-72 bg-white/10 blur-3xl" />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#a7f3f8]">
              <ShieldCheck className="h-4 w-4" />
              {isCampusWork ? extra.adultCampusPill : extra.adultFamilyPill}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {isCampusWork ? extra.adultCampusHeadline : extra.adultFamilyHeadline}
            </h2>
            <p className="text-sm text-white/85">
              {completed} {extra.ofConnector} {profile.lessons.length} {extra.adultTrackLessonsDoneOf} •{" "}
              {profile.streakDays}-{extra.adultTrackConsistency} • {profile.xpTotal} XP
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <ProgressRing value={overallPct} label={extra.adultTrackRingLabel} />
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-xl bg-white/15 border-white/30 text-white hover:bg-white/25"
              onClick={() => setCertOpen(true)}
            >
              <Award className="h-4 w-4" />
              {ui.adultMilestoneRecord}
            </Button>
            <Button variant="secondary" size="sm" asChild className="rounded-xl">
              <Link href="/rights-laws">
                <Scale className="h-4 w-4" />
                {ui.adultRightsLaws}
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Compact Track Focus Pillars */}
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        {pillars.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-border/80 bg-card p-3.5 shadow-sm"
          >
            <p className="text-xs font-bold text-foreground">{item.title}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-7 space-y-6">
          {currentLesson && (
            <Card className="rounded-xl shadow-card overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-primary to-secondary" />
              <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <LessonIllustration type={currentLesson.illustrationType} />
                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{currentLesson.moduleTag}</Badge>
                    <span className="text-xs text-muted-foreground">
                      {currentLesson.durationMinutes} {extra.childMinLabel} • {currentLesson.progressPercent}%
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold">{currentLesson.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {currentLesson.shortDescription}
                    </p>
                  </div>
                  <Progress value={currentLesson.progressPercent} className="h-2" />
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Button
                      onClick={() => router.push(`/lessons/${currentLesson.id}`)}
                      className="rounded-xl"
                    >
                      {ui.adultContinueModule}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" asChild className="rounded-xl">
                      <Link href="/learning-path">{ui.adultFullCurriculum}</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Track-Filtered Modules Breakdown */}
          <Card className="rounded-xl shadow-soft">
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
                    {isCampusWork ? extra.adultCampusModTag : extra.adultFamilyModTag}
                  </p>
                  <h3 className="font-display text-base font-bold">
                    {ui.adultModulesHeading}
                  </h3>
                </div>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </div>

              <div className="space-y-3">
                {trackModules.map((mod) => {
                  const doneInMod = mod.lessons.filter(
                    (l) => l.status === "completed"
                  ).length;
                  const nextPlayable =
                    mod.lessons.find((l) => l.status === "current") ??
                    mod.lessons.find((l) => l.status === "completed") ??
                    mod.lessons[0];
                  return (
                    <div
                      key={mod.moduleId}
                      className="rounded-xl border border-border bg-muted/20 p-4 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="min-w-0 space-y-1 flex-1">
                        <p className="font-display text-sm font-bold text-foreground">
                          {mod.moduleTitle}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {doneInMod} {extra.ofConnector} {mod.lessons.length} {extra.adultLessonsCompletedSuffix}
                        </p>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant={nextPlayable.status === "current" ? "default" : "outline"}
                        className="rounded-xl"
                        onClick={() => router.push(`/lessons/${nextPlayable.id}`)}
                      >
                        {nextPlayable.status === "current" ? ui.adultOpenNext : ui.adultReview}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <LearningPathPreview compact />
        </div>

        <div className="lg:col-span-5 space-y-5">
          <MythVsRealityCard
            mature
            locale={locale}
            statement={
              isCampusWork ? extra.adultCampusMythStmt : extra.adultFamilyFactStmt
            }
            isFact={!isCampusWork}
            explanation={
              isCampusWork ? extra.adultCampusMythExp : extra.adultFamilyFactExp
            }
          />

          <Card className="rounded-xl shadow-soft">
            <CardContent className="p-5 space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
                {extra.adultSupportToolsTitle}
              </p>
              <div className="space-y-2.5">
                {[
                  ...(!isCampusWork
                    ? [
                        {
                          href: "/parent-educator",
                          title: extra.adultFamilyClubTitle,
                          sub: extra.adultFamilyClubSub,
                          icon: ShieldCheck,
                        },
                      ]
                    : []),
                  {
                    href: "/ai-tutor",
                    title: `${extra.adultAskTitlePrefix} ${profile.mascotName} ${extra.adultAskTitleSuffix}`,
                    sub: extra.adultAskSub,
                    icon: MessageCircle,
                  },
                  {
                    href: "/community",
                    title: extra.adultForumTitle,
                    sub: `${profile.events.length} ${extra.adultForumSubSuffix}`,
                    icon: Users,
                  },
                  {
                    href: "/help-support",
                    title: extra.adultOneStopTitle,
                    sub: extra.adultOneStopSub,
                    icon: LifeBuoy,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border/80 p-3 hover:border-primary/40 hover:bg-muted/50 transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">{item.title}</p>
                          <p className="text-xs text-muted-foreground truncate">{item.sub}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                    </Link>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-xl shadow-soft">
            <CardContent className="p-5 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {extra.adultMilestonesHeading}
              </p>
              <div className="flex flex-wrap gap-2">
                {profile.badges.map((b) => (
                  <span
                    key={b.id}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium ${
                      b.earned
                        ? "border-secondary/35 bg-eswas-tealTint text-eswas-ink"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    <CheckCircle2
                      className={`h-3.5 w-3.5 ${
                        b.earned ? "text-secondary" : "text-muted-foreground/40"
                      }`}
                    />
                    {b.title}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <AdultCompletionCertificateModal
        open={certOpen}
        onOpenChange={setCertOpen}
        learnerName={profile.displayName}
        track={effectiveTrack}
        completedCount={completed}
        totalCount={profile.lessons.length}
      />
    </div>
  );
}
