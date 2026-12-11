"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Bot,
  Compass,
  HeartHandshake,
  Lock,
  MessageCircleHeart,
  Scale,
  ShieldCheck,
  Sparkles,
  Sprout,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AgeGroup, ChildLearningPath, LessonItem } from "@/types/dashboard";

export function ChildPathIcon({
  path,
  className,
}: {
  path?: ChildLearningPath | null;
  className?: string;
}) {
  if (path === "girls") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("h-4 w-4 shrink-0", className)}
        aria-hidden="true"
      >
        <circle cx="12" cy="9" r="5" />
        <path d="M12 14v7" />
        <path d="M9 18h6" />
      </svg>
    );
  }
  if (path === "boys") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("h-4 w-4 shrink-0", className)}
        aria-hidden="true"
      >
        <circle cx="10" cy="14" r="5" />
        <path d="M19 5l-5.4 5.4" />
        <path d="M14 5h5v5" />
      </svg>
    );
  }
  return <Sprout className={cn("h-4 w-4 shrink-0", className)} aria-hidden="true" />;
}

export function ProgressRing({
  value,
  size = 76,
  strokeWidth = 7,
  label,
}: {
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, value));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e8664a"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <span className="font-display text-sm font-bold leading-none">{clamped}%</span>
        {label && <span className="text-[9px] text-white/80 mt-0.5">{label}</span>}
      </div>
    </div>
  );
}

export function MascotIllustration({ ageGroup }: { ageGroup: AgeGroup }) {
  const Icon =
    ageGroup === "adult"
      ? ShieldCheck
      : ageGroup === "child"
      ? Sparkles
      : Compass;

  return (
    <div
      className="flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-3xl border border-white/25 bg-white/15 text-white shadow-soft"
      aria-hidden="true"
    >
      <Icon className="h-10 w-10 sm:h-11 sm:w-11 stroke-[1.8]" />
    </div>
  );
}

export function AnimatedAiCompanion({ ageGroup }: { ageGroup: AgeGroup }) {
  return (
    <div
      className={cn(
        "flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl border shadow-soft",
        ageGroup === "adult"
          ? "border-secondary/30 bg-secondary/10 text-secondary"
          : "border-primary/25 bg-primary/10 text-primary"
      )}
      aria-hidden="true"
    >
      <Bot className="h-8 w-8 sm:h-9 sm:w-9 stroke-[1.85]" />
    </div>
  );
}

export function LessonIllustration({
  type,
}: {
  type: LessonItem["illustrationType"];
}) {
  const config: Record<
    LessonItem["illustrationType"],
    { Icon: React.ComponentType<{ className?: string }>; tone: string }
  > = {
    cyber: { Icon: Lock, tone: "bg-eswas-lavender text-eswas-plum border-eswas-plum/20" },
    consent: {
      Icon: MessageCircleHeart,
      tone: "bg-eswas-tealTint text-eswas-teal border-eswas-teal/20",
    },
    rights: { Icon: Scale, tone: "bg-eswas-lavender text-eswas-plum border-eswas-plum/20" },
    support: {
      Icon: HeartHandshake,
      tone: "bg-eswas-tealTint text-eswas-teal border-eswas-teal/20",
    },
    boundaries: { Icon: Users, tone: "bg-eswas-coralTint text-eswas-coral border-eswas-coral/25" },
    peer: { Icon: Users, tone: "bg-eswas-tealTint text-eswas-teal border-eswas-teal/20" },
    story: { Icon: BookOpen, tone: "bg-eswas-lavender text-eswas-plum border-eswas-plum/20" },
  };

  const { Icon, tone } = config[type] ?? config.story;

  return (
    <div
      className={cn(
        "flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-2xl border",
        tone
      )}
      aria-hidden="true"
    >
      <Icon className="h-9 w-9 sm:h-10 sm:w-10 stroke-[1.85]" />
    </div>
  );
}
