"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Volume2,
} from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { getSpeechLangCode } from "@/lib/i18n";
import { speakText } from "@/lib/speech";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export interface KindnessScenarioQuestion {
  id: string;
  emoji: string;
  title: string;
  story: string;
  question: string;
  options: {
    id: string;
    emoji: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export const CHILD_KINDNESS_SCENARIOS: KindnessScenarioQuestion[] = [
  {
    id: "ks-1",
    emoji: "🖍️",
    title: "Dropped Crayons",
    story: "Your friend's box of crayons falls on the floor and rolls everywhere.",
    question: "What should you do?",
    options: [
      {
        id: "a",
        emoji: "😆",
        label: "Laugh and walk away",
        isCorrect: false,
        feedback: "Laughing can hurt a friend's feelings. Try a kind choice!",
      },
      {
        id: "b",
        emoji: "🤝",
        label: "Help pick up the crayons",
        isCorrect: true,
        feedback: "Great! That's the right answer! Helping friends makes everyone smile.",
      },
      {
        id: "c",
        emoji: "🙈",
        label: "Hide their crayons",
        isCorrect: false,
        feedback: "Hiding things is not kind. Let's pick a helpful choice!",
      },
    ],
  },
  {
    id: "ks-2",
    emoji: "🎁",
    title: "Safe Surprise vs. Unsafe Secret",
    story: "Someone asks you to keep a secret that makes your tummy feel scared or worried.",
    question: "What is the right answer?",
    options: [
      {
        id: "a",
        emoji: "🗣️",
        label: "Tell Mom, Dad, or a safe grown-up",
        isCorrect: true,
        feedback: "Great! That's the right answer! Unsafe secrets should always be told to a trusted adult.",
      },
      {
        id: "b",
        emoji: "🤫",
        label: "Keep the scary secret forever",
        isCorrect: false,
        feedback: "Remember: scary secrets are never okay to keep. Tell a safe helper!",
      },
      {
        id: "c",
        emoji: "😟",
        label: "Worry all by yourself",
        isCorrect: false,
        feedback: "You never have to carry a worry alone. Safe grown-ups love helping you!",
      },
    ],
  },
  {
    id: "ks-3",
    emoji: "🖐️",
    title: "No Thank You Hug",
    story: "Someone tries to tickle or hug you when you do not feel like being touched.",
    question: "What can you say?",
    options: [
      {
        id: "a",
        emoji: "🛑",
        label: "Say 'No thank you!' and step back",
        isCorrect: true,
        feedback: "Great! That's the right answer! Your body belongs to you.",
      },
      {
        id: "b",
        emoji: "🤐",
        label: "Stay quiet even if you feel uncomfortable",
        isCorrect: false,
        feedback: "It is always okay to say 'No' politely when you don't want a hug or tickle!",
      },
      {
        id: "c",
        emoji: "😞",
        label: "Think your feelings don't matter",
        isCorrect: false,
        feedback: "Your feelings matter! Let's choose the brave, kind answer.",
      },
    ],
  },
  {
    id: "ks-4",
    emoji: "⚽",
    title: "Playing Together",
    story: "A child is sitting alone by the tree watching everyone play ball.",
    question: "What is the kindest thing to do?",
    options: [
      {
        id: "a",
        emoji: "🚫",
        label: "Tell them they cannot play",
        isCorrect: false,
        feedback: "Leaving kids out makes them sad. Let's include others!",
      },
      {
        id: "b",
        emoji: "🌟",
        label: "Wave and invite them to play!",
        isCorrect: true,
        feedback: "Great! That's the right answer! Inviting friends makes playtime twice as fun.",
      },
      {
        id: "c",
        emoji: "🏃",
        label: "Run away with the ball",
        isCorrect: false,
        feedback: "Try the choice that makes a new friend feel welcome!",
      },
    ],
  },
  {
    id: "ks-5",
    emoji: "🍬",
    title: "Candy From a Stranger",
    story: "A grown-up you do not know offers you candy and asks you to come to their car.",
    question: "What is the safe answer?",
    options: [
      {
        id: "a",
        emoji: "🚗",
        label: "Walk with them to get the candy",
        isCorrect: false,
        feedback: "Never go anywhere or take treats from someone you don't know without your parent!",
      },
      {
        id: "b",
        emoji: "🛡️",
        label: "Say 'No!' and run back to Mom, Dad, or Teacher",
        isCorrect: true,
        feedback: "Great! That's the right answer! Always stay near your safe grown-ups.",
      },
      {
        id: "c",
        emoji: "🍭",
        label: "Take the candy quietly",
        isCorrect: false,
        feedback: "Check with your safe grown-up first! Try the safest answer.",
      },
    ],
  },
  {
    id: "ks-6",
    emoji: "💬",
    title: "Something Feels Scary",
    story: "Something happens at school or outside that makes you feel confused or scared.",
    question: "Who can you tell right away?",
    options: [
      {
        id: "a",
        emoji: "👨‍👩‍👧",
        label: "One of your 5 Safe Grown-Up Helpers",
        isCorrect: true,
        feedback: "Great! That's the right answer! Parents, grandparents, and teachers want to help.",
      },
      {
        id: "b",
        emoji: "🛏️",
        label: "Hide under the blanket and tell nobody",
        isCorrect: false,
        feedback: "Safe grown-ups can help fix scary things when you tell them!",
      },
      {
        id: "c",
        emoji: "🤐",
        label: "Wait until next year to speak up",
        isCorrect: false,
        feedback: "Tell a trusted grown-up right away so they can keep you safe!",
      },
    ],
  },
];

export function ChildKindnessGame() {
  const { locale } = useSafeSteps();
  const speechLang = getSpeechLangCode(locale);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [starsEarned, setStarsEarned] = useState(0);
  const [solvedIds, setSolvedIds] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  const current = CHILD_KINDNESS_SCENARIOS[currentIndex];
  const selectedOption =
    current.options.find((opt) => opt.id === selectedOptionId) ?? null;
  const isCurrentCorrect = Boolean(selectedOption?.isCorrect);
  const progressPct = Math.round(
    ((finished ? CHILD_KINDNESS_SCENARIOS.length : currentIndex + (isCurrentCorrect ? 1 : 0)) /
      CHILD_KINDNESS_SCENARIOS.length) *
      100
  );

  const handleChooseOption = (optionId: string) => {
    const picked = current.options.find((o) => o.id === optionId);
    if (!picked) return;
    setSelectedOptionId(optionId);
    speakText(picked.feedback, speechLang);

    if (picked.isCorrect && !solvedIds[current.id]) {
      setSolvedIds((prev) => ({ ...prev, [current.id]: true }));
      setStarsEarned((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedOptionId(null);
    if (currentIndex + 1 >= CHILD_KINDNESS_SCENARIOS.length) {
      setFinished(true);
      speakText("Hooray! You finished Kindness Corner!", speechLang);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setStarsEarned(0);
    setSolvedIds({});
    setFinished(false);
  };

  return (
    <div className="max-w-3xl space-y-5 pb-8">
      {/* Header Banner */}
      <div className="rounded-3xl border-2 border-[#632267] bg-[#7a2e7e] p-5 sm:p-6 text-white shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
              <Heart className="h-3.5 w-3.5 fill-current text-[#ffd5ca]" />
              <span>Kindness Corner Game</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              What Should You Do? 🌟
            </h2>
            <p className="text-xs sm:text-sm text-white/90">
              Read or listen to the little story and pick the kind, safe answer!
            </p>
          </div>
          <Badge variant="amber" className="px-3.5 py-1.5 text-sm font-extrabold">
            <Star className="h-4 w-4 fill-current" />
            <span>
              {starsEarned} / {CHILD_KINDNESS_SCENARIOS.length} Stars
            </span>
          </Badge>
        </div>

        <div className="mt-4 space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-white/90">
            <span>
              {finished
                ? "All stories done!"
                : `Story ${currentIndex + 1} of ${CHILD_KINDNESS_SCENARIOS.length}`}
            </span>
            <span>{progressPct}%</span>
          </div>
          <Progress
            value={progressPct}
            className="bg-white/25"
            indicatorClassName="bg-[#f5a300]"
          />
        </div>
      </div>

      {finished ? (
        <Card className="rounded-3xl border-2 border-secondary/40 bg-[#f4fbfb] shadow-soft">
          <CardContent className="p-6 sm:p-8 text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-100 text-amber-600 shadow-sm">
              <Trophy className="h-9 w-9" />
            </div>
            <h3 className="font-display text-2xl font-extrabold text-foreground">
              Great Job! You Got {starsEarned} Stars! 🎉
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              You know how to be a kind friend, say &ldquo;No&rdquo; to unsafe touches, and tell
              safe grown-ups whenever something feels scary.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button type="button" size="lg" className="rounded-2xl" onClick={handleRestart}>
                <RotateCcw className="h-4 w-4" /> Play Again
              </Button>
              <Button type="button" variant="outline" size="lg" className="rounded-2xl" asChild>
                <Link href="/dashboard">Back to My Home</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="rounded-3xl border-2 border-primary/20 shadow-card">
          <CardContent className="p-5 sm:p-7 space-y-5">
            {/* Scenario Story Box */}
            <div className="rounded-2xl border-2 border-[#ead8e8] bg-[#fdf8fc] p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-3xl shadow-xs border border-[#ead8e8]"
                  >
                    {current.emoji}
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      Story {currentIndex + 1}
                    </p>
                    <h3 className="font-display text-lg font-extrabold text-foreground">
                      {current.title}
                    </h3>
                  </div>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="rounded-xl"
                  onClick={() =>
                    speakText(`${current.story} ${current.question}`, speechLang)
                  }
                >
                  <Volume2 className="h-4 w-4" /> Listen
                </Button>
              </div>

              <p className="text-base sm:text-lg font-semibold text-foreground leading-snug">
                {current.story}
              </p>
              <p className="inline-flex items-center gap-1.5 rounded-xl bg-primary/10 px-3 py-1.5 text-sm font-extrabold text-primary">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>{current.question}</span>
              </p>
            </div>

            {/* Answer Choices */}
            <div className="space-y-3">
              {current.options.map((opt) => {
                const isPicked = selectedOptionId === opt.id;
                const isRightPicked = isPicked && opt.isCorrect;
                const isWrongPicked = isPicked && !opt.isCorrect;

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleChooseOption(opt.id)}
                    className={cn(
                      "w-full flex items-center gap-3.5 rounded-2xl border-2 p-4 text-left transition-all min-h-[60px]",
                      isRightPicked
                        ? "border-emerald-500 bg-emerald-50 text-emerald-950 shadow-sm"
                        : isWrongPicked
                          ? "border-amber-400 bg-amber-50 text-amber-950"
                          : "border-border bg-white hover:border-primary/50 hover:bg-[#fdf8fc]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-muted/60 text-2xl"
                    >
                      {opt.emoji}
                    </span>
                    <span className="flex-1 text-sm sm:text-base font-bold">
                      {opt.label}
                    </span>
                    {isRightPicked && (
                      <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Immediate Feedback */}
            {selectedOption && (
              <div
                role="status"
                className={cn(
                  "rounded-2xl border-2 p-4 flex flex-wrap items-center justify-between gap-3",
                  selectedOption.isCorrect
                    ? "border-emerald-400 bg-emerald-50 text-emerald-950"
                    : "border-amber-300 bg-amber-50 text-amber-950"
                )}
              >
                <div className="flex items-start gap-2.5 flex-1 min-w-[200px]">
                  {selectedOption.isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Lightbulb className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <p className="text-sm font-bold leading-snug">{selectedOption.feedback}</p>
                </div>

                {selectedOption.isCorrect && (
                  <Button
                    type="button"
                    size="lg"
                    className="rounded-2xl font-bold"
                    onClick={handleNext}
                  >
                    <span>
                      {currentIndex + 1 >= CHILD_KINDNESS_SCENARIOS.length
                        ? "See My Trophy!"
                        : "Next Story"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
