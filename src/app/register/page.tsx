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
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { QuickExitButton } from "@/components/landing/QuickExitCover";
import { GrownUpCheckModal } from "@/components/interactive/GrownUpCheckModal";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import {
  RegisterPathKey,
  RegistrationFlow,
} from "@/components/register/RegistrationForms";

function isRegisterPathKey(v: string | null): v is RegisterPathKey {
  return v === "child" || v === "teen" || v === "adult-campus" || v === "adult-family";
}

function PathParamSync({
  onPathParam,
}: {
  onPathParam: (path: RegisterPathKey) => void;
}) {
  const searchParams = useSearchParams();
  const pathParam = searchParams.get("path");

  useEffect(() => {
    if (isRegisterPathKey(pathParam)) {
      onPathParam(pathParam);
    }
  }, [onPathParam, pathParam]);

  return null;
}

export default function RegisterPage() {
  const router = useRouter();
  const tAuth = useTranslations("auth");
  const tCommon = useTranslations("common");
  const tLanding = useTranslations("landing");
  const {
    childSessionLocked,
    unlockChildSession,
    teenSessionLocked,
    unlockTeenSession,
  } = useSafeSteps();

  const [selectedPath, setSelectedPath] = useState<RegisterPathKey | null>(null);
  const [pendingPath, setPendingPath] = useState<RegisterPathKey | null>(null);

  const openPath = React.useCallback((path: RegisterPathKey) => {
    setSelectedPath(path);
  }, []);

  const requiresGrownUpCheck = React.useCallback(
    (path: RegisterPathKey) =>
      (childSessionLocked && path !== "child") ||
      (teenSessionLocked && (path === "adult-campus" || path === "adult-family")),
    [childSessionLocked, teenSessionLocked]
  );

  const requestPathSelection = React.useCallback(
    (path: RegisterPathKey) => {
      if (requiresGrownUpCheck(path)) {
        setPendingPath(path);
        return;
      }
      openPath(path);
    },
    [openPath, requiresGrownUpCheck]
  );

  const handleQueryPath = React.useCallback(
    (path: RegisterPathKey) => {
      if (requiresGrownUpCheck(path)) {
        setPendingPath(path);
        return;
      }
      openPath(path);
    },
    [openPath, requiresGrownUpCheck]
  );

  return (
    <div className="min-h-screen bg-[#fdf8fc] text-[#2b1a2e] antialiased">
      <Suspense fallback={null}>
        <PathParamSync onPathParam={handleQueryPath} />
      </Suspense>
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#ead8e8] bg-[#fdf8fc]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-2 px-4 sm:px-5 py-2.5 sm:py-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-[1.1rem] sm:text-[1.15rem] font-extrabold tracking-tight text-[#7a2e7e] no-underline shrink-0"
          >
            <Image
              src={logoImg}
              alt="እሷስ logo"
              className="h-8 w-8 rounded-lg object-cover shadow-sm"
              priority
            />
            <span>እሷስ</span>
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LanguageSelector variant="select" showIcon={false} />
            <Link
              href="/"
              aria-label={tCommon("backToHome")}
              title={tCommon("backToHome")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#ead8e8] bg-white text-[#2b1a2e] no-underline transition-colors hover:bg-[#f1dff0]/60"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link
              href="/yourspace"
              className="inline-block rounded-xl border border-[#ead8e8] bg-white px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs sm:text-sm font-medium text-[#2b1a2e] no-underline transition-colors hover:bg-[#f1dff0]/60"
            >
              {tLanding("nav.login")}
            </Link>
            <QuickExitButton compact />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1120px] px-5 py-8 sm:py-12">
        <div className="mb-4 flex items-center">
          <button
            type="button"
            onClick={() => {
              if (selectedPath) {
                setSelectedPath(null);
                return;
              }
              if (typeof window !== "undefined" && window.history.length > 1) {
                router.back();
              } else {
                router.push("/");
              }
            }}
            aria-label={tCommon("back")}
            title={tCommon("back")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#ead8e8] bg-white text-[#2b1a2e] shadow-sm transition-colors hover:border-[#7a2e7e] hover:bg-[#f1dff0]/60 hover:text-[#7a2e7e]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        </div>

        <div className="text-center">
          <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
            {tAuth("registerBadge")}
          </span>
          <h1 className="mt-3 text-[clamp(1.85rem,4vw,2.6rem)] font-extrabold leading-tight tracking-tight text-[#2b1a2e]">
            {tAuth("registerTitle")}
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-[1.02rem] leading-relaxed text-[#6a566d]">
            {tAuth("registerSubtitle")}
          </p>
        </div>

        {/* Onboarding Language Selection */}
        <div className="mt-7 rounded-2xl border border-[#ead8e8] bg-white p-4 sm:p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#7a2e7e] mb-2.5">
            {tAuth("preferredLanguage")}
          </p>
          <LanguageSelector variant="cards" />
        </div>

        {!selectedPath ? (
          <>
            {/* Four Direct Registration Sections */}
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* 1. Ages 5-10 */}
              <button
                type="button"
                onClick={() => openPath("child")}
                className="group flex flex-col justify-between rounded-[22px] border border-[#ead8e8] bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#7a2e7e] hover:shadow-[0_10px_24px_rgba(122,46,126,0.12)]"
              >
                <div>
                  <div className="mb-4 overflow-hidden rounded-2xl border border-[#ead8e8] bg-[#fdf8fc]">
                    <Image
                      src={littleLearnersImg}
                      alt="Teacher reading with young children"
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
                  <h2 className="text-lg font-bold text-[#2b1a2e] group-hover:text-[#7a2e7e]">
                    Little Learners
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6a566d]">
                    Playful anonymous child nickname profile(s) with avatar and storybook path — no
                    personal details needed.
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#7a2e7e]">
                  <span>Set Up 5–10 Profile</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>

              {/* 2. Ages 11-18 */}
              <button
                type="button"
                onClick={() => requestPathSelection("teen")}
                className="group flex flex-col justify-between rounded-[22px] border border-[#ead8e8] bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#7a2e7e] hover:shadow-[0_10px_24px_rgba(122,46,126,0.12)]"
              >
                <div>
                  <div className="mb-4 overflow-hidden rounded-2xl border border-[#ead8e8] bg-[#fdf8fc]">
                    <Image
                      src={knowYourRightsImg}
                      alt="Youth learning together around a table"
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
                  <h2 className="text-lg font-bold text-[#2b1a2e] group-hover:text-[#7a2e7e]">
                    Know Your Rights
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6a566d]">
                    Anonymous teen profile setup with age bracket and age-isolated youth learning.
                    Zero personal data collected.
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#7a2e7e]">
                  <span>Set Up 11–18 Profile</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>

              {/* 3. 18+ Unmarried */}
              <button
                type="button"
                onClick={() => requestPathSelection("adult-campus")}
                className="group flex flex-col justify-between rounded-[22px] border border-[#ead8e8] bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#0e7c86] hover:shadow-[0_10px_24px_rgba(14,124,134,0.12)]"
              >
                <div>
                  <div className="mb-4 overflow-hidden rounded-2xl border border-[#ead8e8] bg-[#fdf8fc]">
                    <Image
                      src={campusWorkImg}
                      alt="Two young adults with a book and laptop"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e0f3f4] text-[#0e7c86]">
                      <BookOpen className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0e7c86]">
                      18+ · Unmarried
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[#2b1a2e] group-hover:text-[#0e7c86]">
                    Campus and Work
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6a566d]">
                    Unmarried adults path covering consent, campus/workplace harassment, digital
                    safety, and reporting rights.
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0e7c86]">
                  <span>Set Up Unmarried 18+</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>

              {/* 4. 18+ Married */}
              <button
                type="button"
                onClick={() => requestPathSelection("adult-family")}
                className="group flex flex-col justify-between rounded-[22px] border border-[#ead8e8] bg-white p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#7a2e7e] hover:shadow-[0_10px_24px_rgba(122,46,126,0.12)]"
              >
                <div>
                  <div className="mb-4 overflow-hidden rounded-2xl border border-[#ead8e8] bg-[#fdf8fc]">
                    <Image
                      src={homeFamilyImg}
                      alt="Ethiopian family portrait"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f1dff0] text-[#7a2e7e]">
                      <Users className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7a2e7e]">
                      18+ · Married
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-[#2b1a2e] group-hover:text-[#7a2e7e]">
                    Home and Family
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6a566d]">
                    Married adults path with Family / Safe Space setup, healthy marriage, and
                    optional child profile creation.
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#7a2e7e]">
                  <span>Set Up Married 18+</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            </div>
          </>
        ) : (
          <RegistrationFlow
            key={selectedPath}
            selectedPath={selectedPath}
            onBackToSelection={() => setSelectedPath(null)}
            onResetAll={() => setSelectedPath(null)}
          />
        )}

        {/* Guest Mode & Privacy Footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#ead8e8] bg-white px-5 py-4 text-xs text-[#6a566d]">
          <span className="inline-flex items-center gap-2">
            <Lock className="h-4 w-4 shrink-0 text-[#0e7c86]" />
            <span>
              Prefer not to register?{" "}
              <strong className="text-[#2b1a2e]">Guest learning is always available</strong> with
              no name and no ID.
            </span>
          </span>
          <Link
            href="/yourspace"
            className="rounded-xl border border-[#ead8e8] bg-[#fdf8fc] px-3.5 py-2 text-xs font-semibold text-[#7a2e7e] no-underline hover:bg-[#f1dff0]"
          >
            Continue as Guest in Your Space →
          </Link>
        </div>
      </main>

      <GrownUpCheckModal
        open={pendingPath !== null}
        targetLabel={
          pendingPath === "teen"
            ? "Know Your Rights (Ages 11–18)"
            : pendingPath === "adult-campus"
            ? "Campus and Work (18+ · Unmarried)"
            : "Home and Family (18+ · Married)"
        }
        onCancel={() => setPendingPath(null)}
        onVerified={() => {
          const next = pendingPath;
          setPendingPath(null);
          unlockChildSession();
          unlockTeenSession();
          if (next) {
            openPath(next);
          }
        }}
      />
    </div>
  );
}
