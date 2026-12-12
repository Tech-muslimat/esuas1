"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Candy, ChevronRight, Heart, Play, Sparkles, Volume2 } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { getSpeechLangCode } from "@/lib/i18n";
import { speakText } from "@/lib/speech";
import { getUiDictionary } from "@/data/translations/ui";
import { getExtraUi } from "@/data/translations/ui-extra";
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

export function GirlsDashboard({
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
  const [phraseIdx, setPhraseIdx] = useState<number>(0);

  const sharedLessons = profile.lessons.filter(
    (l) => !l.learningPathScope || l.learningPathScope === "shared"
  );
  const girlsLessons = profile.lessons.filter((l) => l.learningPathScope === "girls");

  const activeStory =
    girlsLessons.find((l) => l.status === "current") ??
    sharedLessons.find((l) => l.status === "current") ??
    girlsLessons[0] ??
    profile.lessons[0];

  const completedTotal = profile.lessons.filter((l) => l.status === "completed").length;
  const overallPct = Math.round(
    (completedTotal / Math.max(1, profile.lessons.length)) * 100
  );
  const sharedCompleted = sharedLessons.filter((l) => l.status === "completed").length;
  const girlsCompleted = girlsLessons.filter((l) => l.status === "completed").length;

  return (
    <div className="space-y-6">
      {/* Girls' Personalized Welcome Hero */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-primary bg-primary p-5 sm:p-8 text-white shadow-xl"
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
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#f6e9f4] px-3 py-1 text-xs font-bold text-[#7a2e7e]">
                <ChildPathIcon path="girls" className="h-3.5 w-3.5" />
                <span>{ui.girlsPathTitle}</span>
              </div>
            </div>

            <h2 className="font-display text-xl sm:text-3xl font-bold leading-tight break-words">
              {ui.girlsHeroTitlePrefix} {childName}! {ui.girlsHeroSuffix}
            </h2>
            <p className="text-sm sm:text-base text-white/95">
              {ui.girlsHeroSub} <strong>{profile.mascotName}</strong>.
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
                      extra.childGirlsHeroListen(childName, profile.mascotName),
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

      <ChildQuickPlayTiles variant="girls" />

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Confidence & Self-Worth Daily Voice Strip */}
          <Card className="rounded-3xl border-2 border-eswas-plum/25 bg-[#fdf8fc] shadow-soft">
            <CardContent className="p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-eswas-lavender text-eswas-plum">
                    <Heart className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-foreground">
                      {ui.confidenceTitle}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {ui.confidenceSub}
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

              <div className="rounded-2xl border border-eswas-plum/20 bg-white p-3.5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm font-semibold text-eswas-ink">
                  &ldquo;{ui.confidencePhrases[phraseIdx % ui.confidencePhrases.length]}&rdquo;
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="rounded-xl"
                    onClick={() =>
                      speakText(
                        ui.confidencePhrases[phraseIdx % ui.confidencePhrases.length],
                        speechLang
                      )
                    }
                  >
                    <Volume2 className="h-3.5 w-3.5" /> {ui.hearIt}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="rounded-xl text-xs text-eswas-plum"
                    onClick={() =>
                      setPhraseIdx((prev) => (prev + 1) % ui.confidencePhrases.length)
                    }
                  >
                    {ui.nextPhrase}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Girls' Module-Based Duolingo-Inspired Journey */}
          <ChildJourneyMap
            lessons={girlsLessons}
            allLessons={profile.lessons}
            variant="girls"
            headerTag={ui.girlsMapTag}
            headerTitle={ui.girlsMapTitle}
            headerSubtitle={extra.childGirlsSubtitle}
            onSelectLesson={onSelectLesson}
          />

          {/* Shared Safety Foundation — For Every Child */}
          <div className="pt-2">
            <Badge className="mb-2 bg-eswas-lavender text-eswas-plum border border-eswas-plum/20">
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
            variant="girls"
            childName={childName}
          />
          <ChildSafeHelpersCard accent="coral" />
          <ChildLumiCompanionCard
            mascotName={profile.mascotName}
            description={extra.childGirlsLumiDesc}
            variant="girls"
          />
          <ChildProgressSummaryCard
            profile={profile}
            pathLabel={extra.childGirlsPathShort}
            pathLessonsCount={girlsLessons.length}
            pathCompletedCount={girlsCompleted}
            sharedLessonsCount={sharedLessons.length}
            sharedCompletedCount={sharedCompleted}
          />
        </div>
      </div>
    </div>
  );
}
