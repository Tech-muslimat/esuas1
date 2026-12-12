"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Candy,
  ChevronRight,
  Flame,
  Frown,
  Play,
  Smile,
  Sparkles,
  Star,
  Volume2,
  Wind,
} from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { getSpeechLangCode } from "@/lib/i18n";
import { speakText } from "@/lib/speech";
import { getUiDictionary } from "@/data/translations/ui";
import { getExtraUi } from "@/data/translations/ui-extra";
import { cn } from "@/lib/utils";
import { AgeGroupProfile, LessonItem } from "@/types/dashboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChildPathIcon,
  MascotIllustration,
  ProgressRing,
} from "@/components/dashboard/Illustrations";
import { CandyJarWidget } from "./CandyJarWidget";
import { ChildJourneyMap } from "./ChildJourneyMap";
import {
  ChildLumiCompanionCard,
  ChildProgressSummaryCard,
  ChildQuickPlayTiles,
  ChildSafeHelpersCard,
} from "./ChildSharedWidgets";

const FEELING_ICONS: {
  id: "happy" | "calm" | "worried" | "frustrated" | "proud";
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "happy", Icon: Smile },
  { id: "calm", Icon: Wind },
  { id: "worried", Icon: Frown },
  { id: "frustrated", Icon: Flame },
  { id: "proud", Icon: Star },
];

export function BoysDashboard({
  profile,
  childName,
  candySummary,
  onSelectLesson,
}: {
  profile: AgeGroupProfile;
  childName: string;
  candySummary: {
    totalCandies: number;
    completedModulesCount: number;
    totalModulesCount: number;
    totalLessonsCount?: number;
  };
  onSelectLesson: (lesson: LessonItem) => void;
}) {
  const { locale } = useSafeSteps();
  const ui = getUiDictionary(locale).dashboards;
  const extra = getExtraUi(locale);
  const speechLang = getSpeechLangCode(locale);

  // Temporary UI-only check-in state: never persisted, never sent to Parent View.
  const [selectedFeelingId, setSelectedFeelingId] = useState<
    "happy" | "calm" | "worried" | "frustrated" | "proud" | null
  >(null);
  const [checkInSkipped, setCheckInSkipped] = useState(false);

  const sharedLessons = profile.lessons.filter(
    (l) => !l.learningPathScope || l.learningPathScope === "shared"
  );
  const boysLessons = profile.lessons.filter((l) => l.learningPathScope === "boys");

  const activeStory =
    boysLessons.find((l) => l.status === "current") ??
    sharedLessons.find((l) => l.status === "current") ??
    boysLessons[0] ??
    profile.lessons[0];

  const completedTotal = profile.lessons.filter((l) => l.status === "completed").length;
  const overallPct = Math.round(
    (completedTotal / Math.max(1, profile.lessons.length)) * 100
  );
  const sharedCompleted = sharedLessons.filter((l) => l.status === "completed").length;
  const boysCompleted = boysLessons.filter((l) => l.status === "completed").length;

  const activeFeeling = selectedFeelingId ? ui.feelingsLabels[selectedFeelingId] : null;

  return (
    <div className="space-y-6">
      {/* Boys' Personalized Welcome Hero */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-eswas-teal bg-eswas-teal p-5 sm:p-8 text-white shadow-xl"
      >
        <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-3.5 text-center sm:text-left max-w-xl min-w-0 w-full">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-3.5 py-1 text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5 text-[#ffd5ca]" />
                <span>{profile.xpTotal} {ui.starsLabel}</span>
                <span aria-hidden="true">•</span>
                <Candy className="h-3.5 w-3.5 text-[#ffd5ca]" />
                <span>{candySummary.totalCandies} {ui.candiesLabel}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#e0f3f4] px-3 py-1 text-xs font-bold text-[#0e7c86]">
                <ChildPathIcon path="boys" className="h-3.5 w-3.5" />
                <span>{ui.boysPathTitle}</span>
              </div>
            </div>

            <h2 className="font-display text-xl sm:text-3xl font-bold leading-tight break-words">
              {ui.boysHeroTitlePrefix} {childName}! {ui.boysHeroSuffix}
            </h2>
            <p className="text-sm sm:text-base text-white/95">
              {ui.boysHeroSub} <strong>{profile.mascotName}</strong>.
            </p>

            {activeStory && (
              <div className="flex flex-wrap justify-center sm:justify-start gap-3 pt-1">
                <Button
                  variant="amber"
                  size="lg"
                  className="rounded-2xl font-bold shadow-[0_4px_0_0_#b23d28] hover:-translate-y-0.5 transition-transform whitespace-normal text-center h-auto min-h-[44px] py-2.5 px-4 max-w-full w-full sm:w-auto"
                  onClick={() => onSelectLesson(activeStory)}
                >
                  <Play className="h-4 w-4 fill-current shrink-0" />
                  <span>{ui.playPrefix} {activeStory.title}</span>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-2xl bg-white/15 border-white/30 text-white hover:bg-white/25 w-full sm:w-auto"
                  onClick={() =>
                    speakText(
                      extra.childBoysHeroListen(childName, profile.mascotName),
                      speechLang
                    )
                  }
                >
                  <Volume2 className="h-4 w-4" />
                  {ui.listenBtn}
                </Button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <ProgressRing value={overallPct} label={ui.completeLabel} />
            <MascotIllustration ageGroup="child" />
          </div>
        </div>
      </motion.div>

      <ChildQuickPlayTiles variant="boys" />

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Understanding My Emotions + Ephemeral Feelings Check-In */}
          <Card className="rounded-3xl border-2 border-eswas-teal/30 bg-[#f4fbfb] shadow-soft">
            <CardContent className="p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-eswas-tealTint text-eswas-teal">
                    <Smile className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-foreground">
                      {ui.emotionsTitle}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {ui.emotionsSub}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="rounded-xl" asChild>
                  <Link href="/learning-path">
                    {ui.fullStoryPath}
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>

              {!checkInSkipped ? (
                <div className="rounded-2xl border border-eswas-teal/20 bg-white p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm font-bold text-foreground">
                      {ui.howFeelingPrompt}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFeelingId(null);
                        setCheckInSkipped(true);
                      }}
                      className="text-xs font-semibold text-muted-foreground underline hover:text-foreground"
                    >
                      {ui.skipForNow}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {FEELING_ICONS.map(({ id, Icon: FeelingIcon }) => {
                      const active = selectedFeelingId === id;
                      const feeling = ui.feelingsLabels[id];
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setSelectedFeelingId(id)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-2xl border px-3.5 py-2 text-xs font-bold transition min-h-[40px]",
                            active
                              ? "border-eswas-teal bg-eswas-teal text-white shadow-sm"
                              : "border-border bg-background text-foreground hover:border-eswas-teal/50"
                          )}
                        >
                          <FeelingIcon className="h-3.5 w-3.5 shrink-0" />
                          <span>{feeling.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {activeFeeling && (
                    <div className="rounded-xl bg-eswas-tealTint/70 px-3.5 py-2.5 text-xs text-foreground leading-relaxed flex flex-wrap items-center justify-between gap-2">
                      <span>{activeFeeling.message}</span>
                      <button
                        type="button"
                        onClick={() => speakText(activeFeeling.message, speechLang)}
                        className="inline-flex items-center gap-1 font-bold text-eswas-teal hover:underline"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> {ui.listenBtn}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-2xl border border-border bg-white/80 px-4 py-2.5 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{ui.skippedNotice}</span>
                  <button
                    type="button"
                    onClick={() => setCheckInSkipped(false)}
                    className="font-semibold text-eswas-teal underline"
                  >
                    {ui.showCheckIn}
                  </button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Boys' Module-Based Duolingo-Inspired Journey */}
          <ChildJourneyMap
            lessons={boysLessons}
            allLessons={profile.lessons}
            variant="boys"
            headerTag={ui.boysMapTag}
            headerTitle={ui.boysMapTitle}
            headerSubtitle={extra.childBoysSubtitle}
            onSelectLesson={onSelectLesson}
          />

          {/* Shared Safety Foundation — For Every Child */}
          <div className="pt-2">
            <Badge className="mb-2 bg-eswas-tealTint text-eswas-teal border border-eswas-teal/25">
              {ui.equalFoundationBadge}
            </Badge>
            <ChildJourneyMap
              lessons={sharedLessons}
              allLessons={profile.lessons}
              variant="shared"
              headerTag={ui.sharedMapTag}
              headerTitle={ui.sharedMapTitle}
              headerSubtitle={extra.childSharedSubtitle}
              onSelectLesson={onSelectLesson}
            />
          </div>
        </div>

        {/* Right Sidebar: Candy Jar, Safe Helpers & Progress */}
        <div className="lg:col-span-4 space-y-5">
          <CandyJarWidget
            totalCandies={candySummary.totalCandies}
            totalGoalCandies={candySummary.totalLessonsCount ?? candySummary.totalModulesCount}
            completedModulesCount={candySummary.completedModulesCount}
            totalModulesCount={candySummary.totalModulesCount}
            variant="boys"
            childName={childName}
          />
          <ChildSafeHelpersCard accent="teal" />
          <ChildLumiCompanionCard
            mascotName={profile.mascotName}
            description={extra.childBoysLumiDesc}
            variant="boys"
          />
          <ChildProgressSummaryCard
            profile={profile}
            pathLabel={extra.childBoysPathShort}
            pathLessonsCount={boysLessons.length}
            pathCompletedCount={boysCompleted}
            sharedLessonsCount={sharedLessons.length}
            sharedCompletedCount={sharedCompleted}
          />
        </div>
      </div>
    </div>
  );
}
