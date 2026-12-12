"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Candy, Sparkles, Star, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const JAR_CANDIES = [
  { cx: 52, cy: 170, color: "#e8664a", stripe: "#ffd5ca" },
  { cx: 80, cy: 172, color: "#7a2e7e", stripe: "#f1dff0" },
  { cx: 108, cy: 171, color: "#0e7c86", stripe: "#d5eff1" },
  { cx: 130, cy: 168, color: "#f59e0b", stripe: "#fef3c7" },
  { cx: 64, cy: 150, color: "#d9468f", stripe: "#fce7f3" },
  { cx: 94, cy: 151, color: "#0e7c86", stripe: "#d5eff1" },
  { cx: 122, cy: 149, color: "#e8664a", stripe: "#ffd5ca" },
  { cx: 52, cy: 130, color: "#f59e0b", stripe: "#fef3c7" },
  { cx: 80, cy: 131, color: "#7a2e7e", stripe: "#f1dff0" },
  { cx: 110, cy: 130, color: "#d9468f", stripe: "#fce7f3" },
  { cx: 130, cy: 128, color: "#0e7c86", stripe: "#d5eff1" },
  { cx: 65, cy: 110, color: "#e8664a", stripe: "#ffd5ca" },
  { cx: 95, cy: 111, color: "#f59e0b", stripe: "#fef3c7" },
  { cx: 122, cy: 109, color: "#7a2e7e", stripe: "#f1dff0" },
  { cx: 54, cy: 91, color: "#d9468f", stripe: "#fce7f3" },
  { cx: 82, cy: 92, color: "#0e7c86", stripe: "#d5eff1" },
  { cx: 110, cy: 91, color: "#e8664a", stripe: "#ffd5ca" },
  { cx: 128, cy: 89, color: "#f59e0b", stripe: "#fef3c7" },
  { cx: 72, cy: 72, color: "#7a2e7e", stripe: "#f1dff0" },
  { cx: 104, cy: 72, color: "#d9468f", stripe: "#fce7f3" },
];

const CONFETTI_PARTICLES = [
  { id: 1, x: -95, y: -75, rotate: -35, color: "#e8664a", size: 10, delay: 0.05 },
  { id: 2, x: 95, y: -80, rotate: 45, color: "#f59e0b", size: 11, delay: 0.1 },
  { id: 3, x: -115, y: -20, rotate: -60, color: "#0e7c86", size: 9, delay: 0.14 },
  { id: 4, x: 115, y: -25, rotate: 55, color: "#d9468f", size: 10, delay: 0.08 },
  { id: 5, x: -75, y: -105, rotate: 20, color: "#7a2e7e", size: 8, delay: 0.18 },
  { id: 6, x: 75, y: -105, rotate: -25, color: "#14b8a6", size: 9, delay: 0.16 },
  { id: 7, x: -105, y: 40, rotate: 70, color: "#f59e0b", size: 8, delay: 0.2 },
  { id: 8, x: 105, y: 38, rotate: -50, color: "#e8664a", size: 9, delay: 0.22 },
  { id: 9, x: 0, y: -115, rotate: 15, color: "#d9468f", size: 11, delay: 0.12 },
  { id: 10, x: -45, y: -90, rotate: -40, color: "#0e7c86", size: 7, delay: 0.24 },
  { id: 11, x: 48, y: -92, rotate: 38, color: "#7a2e7e", size: 7, delay: 0.26 },
];

export interface CandyJarCelebrationProps {
  previousCandies: number;
  newCandies: number;
  candyGained: number;
  xpGained: number;
  totalGoalCandies: number;
  variant?: "girls" | "boys" | "shared";
  completedModuleTitle?: string | null;
  moduleStarUnlockedLabel?: string;
  successTitle: string;
  successMessage: string;
  candiesLabel: string;
  candySingular: string;
}

export function CandyJarCelebration({
  previousCandies,
  newCandies,
  candyGained,
  xpGained,
  totalGoalCandies,
  variant = "girls",
  completedModuleTitle,
  moduleStarUnlockedLabel,
  successTitle,
  successMessage,
  candiesLabel,
  candySingular,
}: CandyJarCelebrationProps) {
  const safeGoal = Math.max(1, totalGoalCandies);
  const startCandies = Math.max(0, Math.min(previousCandies, newCandies));
  const [displayCount, setDisplayCount] = useState(startCandies);
  const [burstKey, setBurstKey] = useState(0);

  // Smooth count-up animation from previousCandies to newCandies
  useEffect(() => {
    if (startCandies === newCandies) {
      setDisplayCount(newCandies);
      return;
    }

    let rafId = 0;
    const durationMs = 950;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(startCandies + (newCandies - startCandies) * eased);
      setDisplayCount(current);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayCount(newCandies);
      }
    };

    const timer = window.setTimeout(() => {
      rafId = requestAnimationFrame(tick);
    }, 280);

    return () => {
      window.clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [startCandies, newCandies]);

  const prevFillPct = Math.min(100, Math.round((startCandies / safeGoal) * 100));
  const newFillPct = Math.min(100, Math.round((newCandies / safeGoal) * 100));

  const prevVisibleCount = Math.min(startCandies, JAR_CANDIES.length);
  const newVisibleCount = Math.min(newCandies, JAR_CANDIES.length);
  const visibleCandies = useMemo(
    () => JAR_CANDIES.slice(0, newVisibleCount),
    [newVisibleCount]
  );

  const isBoys = variant === "boys";
  const jarAccent = isBoys ? "#0e7c86" : "#7a2e7e";
  const jarLidAccent = isBoys ? "#149aa6" : "#96409b";
  const jarTint = isBoys ? "#d7f2f4" : "#f5e3f3";

  const prevTintHeight = Math.round((140 * prevFillPct) / 100);
  const newTintHeight = Math.round((140 * newFillPct) / 100);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "relative overflow-hidden rounded-3xl border-2 p-6 text-center shadow-soft",
        isBoys
          ? "border-eswas-teal/35 bg-gradient-to-b from-[#effbfb] via-white to-[#e6f7f8]"
          : "border-eswas-plum/30 bg-gradient-to-b from-[#fdf5fc] via-white to-[#f9ecfa]"
      )}
    >
      {/* Celebratory Confetti Burst */}
      <div
        key={burstKey}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        {CONFETTI_PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            initial={{ x: 0, y: 20, scale: 0, opacity: 1, rotate: 0 }}
            animate={{
              x: p.x,
              y: p.y,
              scale: [0, 1.2, 0.9, 0],
              opacity: [0, 1, 1, 0],
              rotate: p.rotate,
            }}
            transition={{
              duration: 1.35,
              delay: p.delay,
              ease: "easeOut",
            }}
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
            }}
            className="absolute rounded-sm shadow-sm"
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center space-y-4">
        {/* Top Reward Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <AnimatePresence>
            {candyGained > 0 && (
              <motion.div
                initial={{ scale: 0, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 16, delay: 0.15 }}
              >
                <Badge className="bg-eswas-coral text-white border-0 px-3 py-1 text-xs font-bold shadow-sm">
                  <Candy className="h-3.5 w-3.5" /> +{candyGained}{" "}
                  {candyGained === 1 ? candySingular : candiesLabel}
                </Badge>
              </motion.div>
            )}
          </AnimatePresence>
          {xpGained > 0 && (
            <motion.div
              initial={{ scale: 0, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 16, delay: 0.25 }}
            >
              <Badge variant="amber" className="px-3 py-1 text-xs font-bold shadow-sm">
                <Sparkles className="h-3.5 w-3.5" /> +{xpGained} XP
              </Badge>
            </motion.div>
          )}
        </div>

        {/* Interactive Animated Candy Jar */}
        <motion.button
          type="button"
          onClick={() => setBurstKey((k) => k + 1)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          aria-label={`Animated candy jar with ${newCandies} ${candiesLabel}. Tap to celebrate!`}
          className="group relative flex h-48 w-40 cursor-pointer items-center justify-center focus:outline-none"
        >
          {/* Glow ring behind jar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.95, 1.06, 0.95] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className={cn(
              "absolute h-36 w-36 rounded-full blur-xl",
              isBoys ? "bg-eswas-teal/25" : "bg-eswas-plum/25"
            )}
          />

          <svg viewBox="0 0 180 215" className="relative h-full w-full drop-shadow-md">
            {/* Animated Jar Lid (lifts slightly as new candy drops) */}
            <motion.g
              initial={{ y: candyGained > 0 ? -12 : 0, rotate: candyGained > 0 ? -6 : 0 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.55 }}
              style={{ originX: "90px", originY: "26px" }}
            >
              <rect x="52" y="14" width="76" height="16" rx="6" fill={jarAccent} />
              <rect x="46" y="26" width="88" height="10" rx="5" fill={jarLidAccent} />
            </motion.g>

            {/* Jar Body */}
            <rect
              x="32"
              y="38"
              width="116"
              height="156"
              rx="28"
              fill="#ffffff"
              stroke={jarAccent}
              strokeWidth="4"
            />

            {/* Animated Rising Fill Tint */}
            <motion.rect
              x="36"
              width="108"
              rx="22"
              fill={jarTint}
              opacity="0.8"
              initial={{
                y: 190 - prevTintHeight,
                height: prevTintHeight,
              }}
              animate={{
                y: 190 - newTintHeight,
                height: newTintHeight,
              }}
              transition={{ duration: 0.95, ease: "easeOut", delay: 0.25 }}
            />

            {/* Candies Inside Jar */}
            {visibleCandies.map((candy, idx) => {
              const isNewlyEarned = idx >= prevVisibleCount;
              return (
                <motion.g
                  key={`${candy.cx}-${candy.cy}-${idx}`}
                  initial={
                    isNewlyEarned
                      ? { y: -115, scale: 0.4, opacity: 0, rotate: -35 }
                      : { y: -12, scale: 0.85, opacity: 0 }
                  }
                  animate={{ y: 0, scale: 1, opacity: 1, rotate: 0 }}
                  transition={
                    isNewlyEarned
                      ? {
                          type: "spring",
                          stiffness: 240,
                          damping: 13,
                          delay: 0.35 + (idx - prevVisibleCount) * 0.14,
                        }
                      : {
                          type: "spring",
                          stiffness: 280,
                          damping: 20,
                          delay: idx * 0.02,
                        }
                  }
                >
                  <polygon
                    points={`${candy.cx - 14},${candy.cy - 4} ${candy.cx - 8},${candy.cy} ${candy.cx - 14},${candy.cy + 4}`}
                    fill={candy.color}
                  />
                  <polygon
                    points={`${candy.cx + 14},${candy.cy - 4} ${candy.cx + 8},${candy.cy} ${candy.cx + 14},${candy.cy + 4}`}
                    fill={candy.color}
                  />
                  <circle cx={candy.cx} cy={candy.cy} r="10.5" fill={candy.color} />
                  <path
                    d={`M ${candy.cx - 6} ${candy.cy - 5} Q ${candy.cx} ${candy.cy} ${candy.cx + 6} ${candy.cy + 5}`}
                    stroke={candy.stripe}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </motion.g>
              );
            })}

            {/* Glass Highlight */}
            <path
              d="M 48 56 V 172"
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.8"
            />
          </svg>
        </motion.button>

        {/* Smooth Counting Total Display */}
        <motion.div
          key={newCandies}
          initial={{ scale: 0.92 }}
          animate={{ scale: [0.92, 1.07, 1] }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="inline-flex items-center gap-2 rounded-2xl border border-amber-300/70 bg-amber-50 px-4 py-2 shadow-sm"
        >
          <Star className="h-4 w-4 text-amber-500 fill-amber-400" />
          <span className="font-display text-lg font-extrabold text-foreground tabular-nums">
            {displayCount}
          </span>
          <span className="text-xs font-semibold text-muted-foreground">
            / {safeGoal} {displayCount === 1 ? candySingular : candiesLabel}
          </span>
        </motion.div>

        {/* Animated Jar Progress Bar */}
        <div className="w-full max-w-xs space-y-1">
          <Progress value={newFillPct} className="h-2.5" />
          <p className="text-[11px] font-semibold text-muted-foreground">{newFillPct}%</p>
        </div>

        {/* Success Message */}
        <div className="space-y-1 max-w-md">
          <h4 className="font-display text-xl font-bold text-foreground">
            {successTitle}
          </h4>
          <p className="text-sm font-medium text-muted-foreground">
            {successMessage}
          </p>
        </div>

        {completedModuleTitle && moduleStarUnlockedLabel && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-xl border border-eswas-coral/35 bg-white px-4 py-2.5 text-xs font-bold text-eswas-plum inline-flex items-center gap-2 shadow-sm"
          >
            <Trophy className="h-4 w-4 text-eswas-coral shrink-0" />
            <span>
              {moduleStarUnlockedLabel} {completedModuleTitle}!
            </span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
