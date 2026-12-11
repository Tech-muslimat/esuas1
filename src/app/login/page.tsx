"use client";

import React, { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Heart,
  Home,
  Lock,
  Scale,
  Users,
} from "lucide-react";
import logoImg from "@assets/logo.png";
import littleLearnersImg from "@assets/image copy.png";
import knowYourRightsImg from "@assets/image copy 2.png";
import campusWorkImg from "@assets/image copy 3.png";
import homeFamilyImg from "@assets/image copy 4.png";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AdultTrack, AgeGroup } from "@/types/dashboard";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { QuickExitButton } from "@/components/landing/QuickExitCover";
import { GrownUpCheckModal } from "@/components/interactive/GrownUpCheckModal";
import { AGE_CONFIGS } from "@/lib/age-config";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tAuth = useTranslations("auth");
  const tCommon = useTranslations("common");
  const tLanding = useTranslations("landing");
  const {
    enterLearningPath,
    childSessionLocked,
    unlockChildSession,
    teenSessionLocked,
    unlockTeenSession,
  } = useSafeSteps();

  const pathParam = searchParams.get("path");
  const isLockedFromAdult = childSessionLocked || teenSessionLocked;
  const [adultsExpanded, setAdultsExpanded] = useState(
    !isLockedFromAdult && (pathParam === "adult-campus" || pathParam === "adult-family")
  );
  const [pendingPath, setPendingPath] = useState<
    { group: AgeGroup; track: AdultTrack | null } | "expand-adults" | null
  >(null);

  useEffect(() => {
    if (!isLockedFromAdult && (pathParam === "adult-campus" || pathParam === "adult-family")) {
      setAdultsExpanded(true);
    } else if (isLockedFromAdult) {
      setAdultsExpanded(false);
    }
  }, [isLockedFromAdult, pathParam]);

  const handleSelectPath = (group: AgeGroup, track: AdultTrack | null = null) => {
    if ((childSessionLocked && group !== "child") || (teenSessionLocked && group === "adult")) {
      setPendingPath({ group, track });
      return;
    }
    enterLearningPath(group, track);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#fdf8fc] text-[#2b1a2e] antialiased">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#ead8e8] bg-[#fdf8fc]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-[1.15rem] font-extrabold tracking-tight text-[#7a2e7e] no-underline"
          >
            <Image
              src={logoImg}
              alt="እሷስ logo"
              className="h-8 w-8 rounded-lg object-cover shadow-sm"
              priority
            />
            <span>እሷስ</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <LanguageSelector variant="select" showIcon={false} />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#ead8e8] bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#2b1a2e] no-underline transition-colors hover:bg-[#f1dff0]/60"
            >
              <ArrowLeft className="h-4 w-4" />
              {tCommon("backToHome")}
            </Link>
            <Link
              href="/dashboard"
              className="inline-block rounded-xl border border-[#ead8e8] bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#2b1a2e] no-underline transition-colors hover:bg-[#f1dff0]/60"
            >
              Dashboard
            </Link>
            <Link
              href="/help-support"
              className="inline-block rounded-xl border border-[#ead8e8] bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#2b1a2e] no-underline transition-colors hover:bg-[#f1dff0]/60"
            >
              Help &amp; Support
            </Link>
            <Link
              href="/register"
              className="inline-block rounded-xl border border-[#7a2e7e] bg-[#7a2e7e] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white no-underline transition-opacity hover:opacity-95"
            >
              {tLanding("nav.register")}
            </Link>
            <QuickExitButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[980px] px-5 py-10 sm:py-14">
        <div className="text-center">
          <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
            {tAuth("demoBadge")}
          </span>
          <h1 className="mt-3 text-[clamp(1.85rem,4vw,2.6rem)] font-extrabold leading-tight tracking-tight text-[#2b1a2e]">
            {tAuth("loginTitle")}
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-[1.05rem] leading-relaxed text-[#6a566d]">
            {tAuth("loginSubtitle")}
          </p>
        </div>

        {/* Step 1: Three Initial Choices */}
        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* 1. Little Learners */}
          <button
            type="button"
            onClick={() => handleSelectPath("child")}
            className={`group flex flex-col justify-between rounded-[22px] border bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#7a2e7e] hover:shadow-[0_10px_24px_rgba(122,46,126,0.12)] ${pathParam === "child" ? "border-[#7a2e7e] ring-2 ring-[#7a2e7e]/20" : "border-[#ead8e8]"
              }`}
          >
            <div>
              <div className="mb-4 overflow-hidden rounded-2xl border border-[#ead8e8] bg-[#fdf8fc]">
                <Image
                  src={littleLearnersImg}
                  alt="Teacher reading a story with young children"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#fde6df] text-[#e8664a]">
                  <Heart className="h-5 w-5" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0e7c86]">
                  Ages 5–10
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#2b1a2e] group-hover:text-[#7a2e7e]">
                Little Learners
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6a566d]">
                Enters the Family Club storybook experience: Level 1–3 safety stories, picture
                quizzes, Safe Helpers, and read-aloud narration.
              </p>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#7a2e7e]">
              <span>Enter Little Learners</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </button>

          {/* 2. Know Your Rights */}
          <button
            type="button"
            onClick={() => handleSelectPath("teen")}
            className={`group flex flex-col justify-between rounded-[22px] border bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#7a2e7e] hover:shadow-[0_10px_24px_rgba(122,46,126,0.12)] ${pathParam === "teen" ? "border-[#7a2e7e] ring-2 ring-[#7a2e7e]/20" : "border-[#ead8e8]"
              }`}
          >
            <div>
              <div className="mb-4 overflow-hidden rounded-2xl border border-[#ead8e8] bg-[#fdf8fc]">
                <Image
                  src={knowYourRightsImg}
                  alt="Youth gathered around a table with books and the scales of justice"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f1dff0] text-[#7a2e7e]">
                  <Scale className="h-5 w-5" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0e7c86]">
                  Ages 11–18
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#2b1a2e] group-hover:text-[#7a2e7e]">
                Know Your Rights
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6a566d]">
                Consent, digital privacy, peer pressure scenarios, Ethiopian rights summaries, and
                discreet support tools.
              </p>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#7a2e7e]">
              <span>Enter Know Your Rights</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </button>

          {/* 3. Adults (expands into Campus and Work / Home and Family) */}
          <button
            type="button"
            aria-expanded={adultsExpanded}
            onClick={() => {
              if (childSessionLocked || teenSessionLocked) {
                setPendingPath("expand-adults");
                return;
              }
              setAdultsExpanded(true);
            }}
            className={`group flex flex-col justify-between rounded-[22px] border bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#7a2e7e] hover:shadow-[0_10px_24px_rgba(122,46,126,0.12)] ${adultsExpanded
                ? "border-[#7a2e7e] bg-[#fdf8fc] ring-2 ring-[#7a2e7e]/20"
                : "border-[#ead8e8]"
              }`}
          >
            <div>
              <div className="mb-4 overflow-hidden rounded-2xl border border-[#ead8e8] bg-[#fdf8fc]">
                <Image
                  src={campusWorkImg}
                  alt="Adults learning with books and a laptop"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mb-2.5 flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e0f3f4] text-[#0e7c86]">
                  <Users className="h-5 w-5" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0e7c86]">
                  Ages 18+
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#2b1a2e] group-hover:text-[#7a2e7e]">
                Adults
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6a566d]">
                Choose between Campus and Work (unmarried adults) or Home and Family (married adults)
                below.
              </p>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#7a2e7e]">
              <span>Choose adult path</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          </button>
        </div>

        {/* Step 2: Adult Sub-Choices Modal (visible immediately without scrolling) */}
        <Dialog open={adultsExpanded} onOpenChange={setAdultsExpanded}>
          <DialogContent className="max-w-2xl border-[#ead8e8] bg-white p-6">
            <DialogHeader>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0e7c86]">
                Adults · Ages 18+
              </span>
              <DialogTitle className="text-xl font-bold text-[#2b1a2e]">
                Select your adult focus
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm text-[#6a566d]">
                Choose your focus area below to enter the 18+ Adults workspace.
              </DialogDescription>
            </DialogHeader>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Campus and Work */}
              <button
                type="button"
                onClick={() => {
                  setAdultsExpanded(false);
                  handleSelectPath("adult", "campus-work");
                }}
                className={`group flex flex-col justify-between rounded-2xl border p-4 sm:p-5 text-left transition-all hover:border-[#0e7c86] hover:bg-[#e0f3f4]/25 ${pathParam === "adult-campus"
                    ? "border-[#0e7c86] ring-2 ring-[#0e7c86]/20"
                    : "border-[#ead8e8]"
                  }`}
              >
                <div>
                  <div className="mb-3 overflow-hidden rounded-xl border border-[#ead8e8]">
                    <Image
                      src={campusWorkImg}
                      alt="Two young adults with a book and laptop"
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#e0f3f4] text-[#0e7c86]">
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <span className="rounded-full bg-[#e0f3f4] px-2.5 py-0.5 text-[11px] font-semibold text-[#0e7c86]">
                      Unmarried adults
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#2b1a2e]">Campus and Work</h3>
                  <p className="mt-1 text-sm text-[#6a566d]">
                    Opens the 18+ Adults workspace (GBV foundations, Ethiopian law &amp; workplace
                    protections). Track-specific campus/work modules are in prototype preview.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0e7c86]">
                  Enter Campus and Work <ArrowRight className="h-4 w-4" />
                </span>
              </button>

              {/* Home and Family */}
              <button
                type="button"
                onClick={() => {
                  setAdultsExpanded(false);
                  handleSelectPath("adult", "home-family");
                }}
                className={`group flex flex-col justify-between rounded-2xl border p-4 sm:p-5 text-left transition-all hover:border-[#7a2e7e] hover:bg-[#f1dff0]/30 ${pathParam === "adult-family"
                    ? "border-[#7a2e7e] ring-2 ring-[#7a2e7e]/20"
                    : "border-[#ead8e8]"
                  }`}
              >
                <div>
                  <div className="mb-3 overflow-hidden rounded-xl border border-[#ead8e8]">
                    <Image
                      src={homeFamilyImg}
                      alt="Ethiopian family portrait with parents and children"
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#f1dff0] text-[#7a2e7e]">
                      <Home className="h-4 w-4" />
                    </span>
                    <span className="rounded-full bg-[#f1dff0] px-2.5 py-0.5 text-[11px] font-semibold text-[#7a2e7e]">
                      Married adults
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#2b1a2e]">Home and Family</h3>
                  <p className="mt-1 text-sm text-[#6a566d]">
                    Opens the 18+ Adults workspace with direct access to Ethiopian Family Code
                    summaries and the Family Club Parent View. Dedicated marriage modules are in
                    prototype preview.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#7a2e7e]">
                  Enter Home and Family <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Open Access & Privacy Notice */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#ead8e8] bg-white px-5 py-4 text-xs text-[#6a566d]">
          <span className="inline-flex items-center gap-2">
            <Lock className="h-4 w-4 shrink-0 text-[#0e7c86]" />
            <span>
              <strong className="text-[#2b1a2e]">Zero-Data &amp; Age-Isolated Access:</strong>{" "}
              No password or personal data required — Little Learners sessions use a Grown-Up Check before opening Youth or Adult paths, and Youth (11–18) sessions verify before opening Adult (18+) spaces.
            </span>
          </span>
        </div>
      </main>

      <GrownUpCheckModal
        open={pendingPath !== null}
        targetLabel={
          pendingPath === "expand-adults"
            ? `${AGE_CONFIGS.adult.label} (${AGE_CONFIGS.adult.ageRange})`
            : pendingPath
            ? `${AGE_CONFIGS[pendingPath.group].label} (${AGE_CONFIGS[pendingPath.group].ageRange})`
            : ""
        }
        onCancel={() => setPendingPath(null)}
        onVerified={() => {
          if (!pendingPath) return;
          const next = pendingPath;
          setPendingPath(null);
          unlockChildSession();
          unlockTeenSession();
          if (next === "expand-adults") {
            setAdultsExpanded(true);
            return;
          }
          enterLearningPath(next.group, next.track);
          router.push("/dashboard");
        }}
      />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#fdf8fc] text-sm text-[#6a566d]">
          Loading እሷስ login...
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
