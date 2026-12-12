"use client";

import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Lock,
  Wifi,
  Globe,
  Heart,
  Scale,
  BookOpen,
  Users,
  MessageCircle,
  Accessibility,
  Check,
  Phone,
  ArrowRight,
} from "lucide-react";
import heroWomenImg from "@assets/image.png";
import logoImg from "@assets/logo.png";
import littleLearnersImg from "@assets/image copy.png";
import knowYourRightsImg from "@assets/image copy 2.png";
import campusWorkImg from "@assets/image copy 3.png";
import homeFamilyImg from "@assets/image copy 4.png";
import safetySunriseImg from "@assets/image copy 5.png";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { LOCALE_OPTIONS } from "@/lib/i18n";
import { getUiDictionary } from "@/data/translations/ui";
import {
  AnonymousExperienceChoice,
  evaluateExperienceSwitch,
  getExperienceTarget,
  SwitchConfirmationKind,
} from "@/lib/age-access";
import { AGE_CONFIGS } from "@/lib/age-config";
import { LocaleCode } from "@/types/dashboard";
import { QuickExitButton } from "@/components/landing/QuickExitCover";
import { ExperienceSwitchDialog } from "@/components/interactive/ExperienceSwitchDialog";
import { ETHIOPIA_HELP_CENTERS } from "@/data/help-centers";

const LANDING_EMERGENCY_IDS = [
  "hc-police-991",
  "hc-red-cross-907",
  "hc-hiwot-936",
  "hc-ewla-7711",
  "hc-mental-health-8335",
  "hc-antitrafficking-8797",
];

interface LearningPathCardData {
  age: string;
  title: string;
  description: string;
  ctaLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  iconTone: "amber" | "plum" | "teal";
  image: StaticImageData;
  imageAlt: string;
}

const LEARNING_PATHS: LearningPathCardData[] = [
  {
    age: "Ages 5–10",
    title: "Little Learners",
    description:
      "An animated guide, stories, songs and games teach body safety, feelings and who to tell, covering every kind of abuse, for girls and boys.",
    ctaLabel: "20 lessons",
    href: "/yourspace?path=child",
    icon: Heart,
    iconTone: "amber",
    image: littleLearnersImg,
    imageAlt: "Teacher reading a storybook to four young children sitting together",
  },
  {
    age: "Ages 11–18",
    title: "Know Your Rights",
    description:
      "Real stories and choose-your-path scenarios on consent, school life, online safety and Ethiopian law.",
    ctaLabel: "20 lessons + media safety",
    href: "/yourspace?path=teen",
    icon: Scale,
    iconTone: "plum",
    image: knowYourRightsImg,
    imageAlt: "Youth seated around a table with open books and the scales of justice",
  },
  {
    age: "Adults 18+ · unmarried",
    title: "Campus and Work",
    description:
      "Consent, harassment, workplace rights, digital safety and how to report and support others.",
    ctaLabel: "20 lessons",
    href: "/yourspace?path=adult-campus",
    icon: BookOpen,
    iconTone: "teal",
    image: campusWorkImg,
    imageAlt: "Two young adults with a book and a laptop under a graduation cap icon",
  },
  {
    age: "Adults 18+ · married",
    title: "Home and Family",
    description:
      "Healthy marriage, recognising abuse, family rights, parenting and a private safety plan.",
    ctaLabel: "20 lessons",
    href: "/yourspace?path=adult-family",
    icon: Users,
    iconTone: "plum",
    image: homeFamilyImg,
    imageAlt: "Smiling Ethiopian family portrait with parents and children",
  },
];

function IconBox({
  icon: Icon,
  tone,
}: {
  icon: React.ComponentType<{ className?: string }>;
  tone: "plum" | "teal" | "amber";
}) {
  const toneClass =
    tone === "teal"
      ? "bg-[#e0f3f4] text-[#0e7c86]"
      : tone === "amber"
        ? "bg-[#fde6df] text-[#e8664a]"
        : "bg-[#f1dff0] text-[#7a2e7e]";

  return (
    <div className={`mb-2.5 grid h-12 w-12 place-items-center rounded-[14px] ${toneClass}`}>
      <Icon className="h-5 w-5" />
    </div>
  );
}

function TickItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="relative flex items-start gap-3 py-1.5 text-[16px] leading-relaxed text-[#2b1a2e]">
      <span
        aria-hidden="true"
        className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e0f3f4] text-[#0e7c86]"
      >
        <Check className="h-3.5 w-3.5 stroke-[3]" />
      </span>
      <span>{children}</span>
    </li>
  );
}

export default function LandingPage() {
  const router = useRouter();
  const {
    locale,
    setLocale,
    sessionActive,
    sessionNotice,
    dismissSessionNotice,
    ageGroup,
    childPath,
    adultTrack,
    childSessionLocked,
    teenSessionLocked,
    enterLearningPath,
    endSession,
  } = useSafeSteps();
  const t = useTranslations("landing");
  const tCommon = useTranslations("common");
  const ui = getUiDictionary(locale).dashboards;
  const [pendingSwitch, setPendingSwitch] = useState<{
    choice: AnonymousExperienceChoice;
    kind: Exclude<SwitchConfirmationKind, "none">;
  } | null>(null);

  const enterChoiceNow = (choice: AnonymousExperienceChoice) => {
    const target = getExperienceTarget(choice);
    enterLearningPath(target.ageGroup, target.adultTrack, target.childPath);
    router.push("/dashboard");
  };

  const handleSelectChoice = (choice: AnonymousExperienceChoice) => {
    const target = getExperienceTarget(choice);
    const kind = evaluateExperienceSwitch({
      sessionActive,
      currentAgeGroup: ageGroup,
      currentChildPath: childPath,
      currentAdultTrack: adultTrack,
      childSessionLocked,
      teenSessionLocked,
      targetAgeGroup: target.ageGroup,
      targetChildPath: target.childPath,
      targetAdultTrack: target.adultTrack,
    });
    if (kind !== "none") {
      setPendingSwitch({ choice, kind });
      return;
    }
    enterChoiceNow(choice);
  };

  const pendingChoice = pendingSwitch?.choice ?? null;

  const pendingTarget = pendingChoice ? getExperienceTarget(pendingChoice) : null;
  const pendingLabel =
    pendingChoice === "adult-campus"
      ? `${t("paths.unTitle")} (18+)`
      : pendingChoice === "adult-family"
        ? `${t("paths.marTitle")} (18+)`
        : pendingTarget
          ? `${AGE_CONFIGS[pendingTarget.ageGroup].label} (${AGE_CONFIGS[pendingTarget.ageGroup].ageRange})`
          : "";

  const emergencyCenters = LANDING_EMERGENCY_IDS.map((id) =>
    ETHIOPIA_HELP_CENTERS.find((center) => center.id === id)
  ).filter((center): center is NonNullable<typeof center> => Boolean(center));

  const translatedPaths: LearningPathCardData[] = [
    {
      age: t("paths.kidAge"),
      title: t("paths.kidTitle"),
      description: t("paths.kidDesc"),
      ctaLabel: t("paths.kidCta"),
      href: "/yourspace?path=child",
      icon: Heart,
      iconTone: "amber",
      image: littleLearnersImg,
      imageAlt: PATH_IMAGE_ALTS[0],
    },
    {
      age: t("paths.teenAge"),
      title: t("paths.teenTitle"),
      description: t("paths.teenDesc"),
      ctaLabel: t("paths.teenCta"),
      href: "/yourspace?path=teen",
      icon: Scale,
      iconTone: "plum",
      image: knowYourRightsImg,
      imageAlt: PATH_IMAGE_ALTS[1],
    },
    {
      age: t("paths.unAge"),
      title: t("paths.unTitle"),
      description: t("paths.unDesc"),
      ctaLabel: t("paths.unCta"),
      href: "/yourspace?path=adult-campus",
      icon: BookOpen,
      iconTone: "teal",
      image: campusWorkImg,
      imageAlt: PATH_IMAGE_ALTS[2],
    },
    {
      age: t("paths.marAge"),
      title: t("paths.marTitle"),
      description: t("paths.marDesc"),
      ctaLabel: t("paths.marCta"),
      href: "/yourspace?path=adult-family",
      icon: Users,
      iconTone: "plum",
      image: homeFamilyImg,
      imageAlt: PATH_IMAGE_ALTS[3],
    },
  ];

  const translatedFeatures = [
    { title: t("features.f1Title"), description: t("features.f1Desc"), icon: Wifi, tone: "plum" as const },
    { title: t("features.f2Title"), description: t("features.f2Desc"), icon: Globe, tone: "teal" as const },
    { title: t("features.f3Title"), description: t("features.f3Desc"), icon: MessageCircle, tone: "amber" as const },
    { title: t("features.f4Title"), description: t("features.f4Desc"), icon: ShieldCheck, tone: "plum" as const },
    { title: t("features.f5Title"), description: t("features.f5Desc"), icon: Accessibility, tone: "teal" as const },
    { title: t("features.f6Title"), description: t("features.f6Desc"), icon: Scale, tone: "amber" as const },
  ];

  return (
    <div className="min-h-screen bg-[#fdf8fc] text-[#2b1a2e] antialiased selection:bg-[#f1dff0] selection:text-[#7a2e7e]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[99] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#2b1a2e] focus:shadow"
      >
        Skip to content
      </a>

      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[#ead8e8] bg-[#fdf8fc]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1120px] px-5">
          <div className="flex flex-wrap items-center gap-2.5 py-2.5">
            <a
              href="#top"
              aria-label="እሷስ home"
              className="flex items-center gap-2 text-[1.2rem] font-extrabold tracking-tight text-[#7a2e7e] no-underline"
            >
              <Image
                src={logoImg}
                alt="እሷስ logo"
                className="h-9 w-9 rounded-xl object-cover shadow-sm"
                priority
              />
              <span>እሷስ</span>
            </a>

            <div className="ml-auto flex flex-wrap items-center gap-2">
              <nav aria-label="Landing quick links" className="flex flex-wrap items-center gap-1 mr-1">
                <a
                  href="#top"
                  className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#6a566d] no-underline hover:bg-[#f1dff0]/60 hover:text-[#7a2e7e]"
                >
                  {t("nav.home")}
                </a>
                <a
                  href="#paths"
                  className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#6a566d] no-underline hover:bg-[#f1dff0]/60 hover:text-[#7a2e7e]"
                >
                  {t("nav.paths")}
                </a>
                <a
                  href="#how"
                  className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#6a566d] no-underline hover:bg-[#f1dff0]/60 hover:text-[#7a2e7e]"
                >
                  {t("nav.how")}
                </a>
                <a
                  href="#help-support"
                  className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#6a566d] no-underline hover:bg-[#f1dff0]/60 hover:text-[#7a2e7e]"
                >
                  {t("nav.helpSupport")}
                </a>
              </nav>

              <label htmlFor="landing-lang" className="sr-only">
                {tCommon("languageLabel")}
              </label>
              <select
                id="landing-lang"
                aria-label={tCommon("selectLanguage")}
                value={locale}
                onChange={(e) => setLocale(e.target.value as LocaleCode)}
                className="rounded-xl border border-[#ead8e8] bg-white px-3 py-2 text-[0.92rem] font-medium text-[#2b1a2e] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300]"
              >
                {LOCALE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.nativeName}
                  </option>
                ))}
              </select>

              <Link
                href="/register"
                className="inline-flex items-center rounded-xl border border-[#ead8e8] bg-white px-3.5 py-2 text-sm font-semibold text-[#2b1a2e] no-underline transition-colors hover:bg-[#f1dff0]/60"
              >
                {t("nav.register")}
              </Link>
              <Link
                href="/yourspace"
                className="inline-flex items-center rounded-xl border border-[#7a2e7e] bg-[#7a2e7e] px-4 py-2 text-[0.95rem] font-semibold text-white no-underline transition-opacity hover:opacity-95 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300]"
              >
                {tCommon("quickStart")}
              </a>
              <QuickExitButton />
            </div>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section
          id="top"
          className="scroll-mt-20 bg-gradient-to-b from-[#f6e9f4] to-[#fdf8fc] pb-8 pt-12"
        >
          <div className="mx-auto grid max-w-[1120px] items-center gap-8 px-5 md:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
                {t("hero.pill")}
              </span>
              <h1 className="my-3 text-[clamp(2.1rem,5.2vw,3.4rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#2b1a2e]">
                {t("hero.h1Before")}
                <em className="not-italic text-[#7a2e7e]">{t("hero.h1Highlight")}</em>
                {t("hero.h1After")}
              </h1>
              <p className="max-w-[34em] text-[1.15rem] leading-relaxed text-[#6a566d]">
                {t("hero.sub")}
              </p>

              <div className="mb-2.5 mt-6 flex flex-wrap gap-3">
                <Link
                  href="/yourspace"
                  className="inline-block rounded-xl border border-[#7a2e7e] bg-[#7a2e7e] px-6 py-3.5 text-[1.05rem] font-semibold text-white no-underline transition-opacity hover:opacity-95"
                >
                  {t("hero.ctaPrimary")}
                </a>
                <a
                  href="#safety"
                  className="inline-block rounded-xl border border-[#ead8e8] bg-white px-6 py-3.5 text-[1.05rem] font-medium text-[#2b1a2e] no-underline transition-colors hover:bg-[#f1dff0]/60"
                >
                  {t("hero.ctaSecondary")}
                </a>
              </div>

              <div className="mt-4 flex flex-wrap gap-4 text-[0.9rem] text-[#6a566d]">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-4 w-4 text-[#7a2e7e]" />
                  {t("hero.trustPrivate")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wifi className="h-4 w-4 text-[#7a2e7e]" />
                  {t("hero.trustOffline")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-[#7a2e7e]" />
                  {t("hero.trustLanguages")}
                </span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-[#ead8e8] bg-white/70 p-2 shadow-sm">
              <Image
                src={heroWomenImg}
                alt="Illustration of seven women of different backgrounds standing together"
                priority
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </section>

        {/* Statistics Band */}
        <section aria-label="Why this matters" className="bg-[#7a2e7e] py-9 text-white">
          <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-5 px-5 text-center sm:grid-cols-3">
            <div>
              <b className="block text-[3rem] font-extrabold leading-[1.1]">{t("stats.stat1Value")}</b>
              <p className="mt-1 text-[1rem] text-white/95">{t("stats.stat1Text")}</p>
            </div>
            <div>
              <b className="block text-[3rem] font-extrabold leading-[1.1]">{t("stats.stat2Value")}</b>
              <p className="mt-1 text-[1rem] text-white/95">{t("stats.stat2Text")}</p>
            </div>
            <div>
              <b className="block text-[3rem] font-extrabold leading-[1.1]">{t("stats.stat3Value")}</b>
              <p className="mt-1 text-[1rem] text-white/95">{t("stats.stat3Text")}</p>
            </div>
            <small className="col-span-full mt-2 block text-center text-[0.88rem] opacity-85">
              {t("stats.footnote")}
            </small>
          </div>
        </section>

        {/* Four Learning Paths */}
        <section id="paths" className="scroll-mt-20 py-16">
          <div className="mx-auto max-w-[1120px] px-5 text-center">
            {sessionNotice === "expired" && (
              <div
                role="status"
                aria-live="polite"
                className="mx-auto mb-6 flex max-w-2xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#d6b9d5] bg-[#f6e9f4] px-4 py-3 text-left text-sm text-[#2b1a2e]"
              >
                <div className="space-y-0.5">
                  <p className="font-semibold text-[#7a2e7e]">
                    Your previous learning session ended due to inactivity
                  </p>
                  <p className="text-xs leading-relaxed text-[#6a566d]">
                    Any saved learning space or Private Vault on this device stays stored until you choose to open it again. Select an experience below when you are ready.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={dismissSessionNotice}
                  className="shrink-0 rounded-lg border border-[#d6b9d5] bg-white px-3 py-1.5 text-xs font-semibold text-[#7a2e7e] hover:bg-[#f1dff0]"
                >
                  Dismiss
                </button>
              </div>
            )}
            <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
              {t("paths.pill")}
            </span>
            <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
              {t("paths.title")}
            </h2>
            <p className="mx-auto mt-2 max-w-[34em] text-[1.15rem] leading-relaxed text-[#6a566d]">
              {t("paths.subtitle")}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
              {translatedPaths.map((path, idx) => {
                const isChildCard = idx === 0;
                const choiceForCard: AnonymousExperienceChoice =
                  idx === 1
                    ? "teen"
                    : idx === 2
                      ? "adult-campus"
                      : "adult-family";
                const directActionLabel =
                  idx === 1
                    ? "Teen Learning Space"
                    : idx === 2
                      ? t("paths.unTitle")
                      : t("paths.marTitle");

                return (
                  <div
                    key={path.title}
                    className="flex flex-col justify-between rounded-[20px] border border-[#ead8e8] bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(122,46,126,0.12)]"
                  >
                    <div>
                      <div className="mb-4 overflow-hidden rounded-2xl border border-[#ead8e8] bg-[#fdf8fc]">
                        <Image
                          src={path.image}
                          alt={path.imageAlt}
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                      <IconBox icon={path.icon} tone={path.iconTone} />
                      <div className="text-[0.8rem] font-bold uppercase tracking-[0.06em] text-[#0e7c86]">
                        {path.age}
                      </div>
                      <h3 className="mt-1 text-[1.2rem] font-bold text-[#2b1a2e]">{path.title}</h3>
                      <p className="mb-3 mt-1.5 text-[0.96rem] leading-relaxed text-[#6a566d]">
                        {path.description}
                      </p>
                      <p className="mb-4 text-xs font-semibold text-[#6a566d]">{path.ctaLabel}</p>
                    </div>

                    {isChildCard ? (
                      <div className="flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => handleSelectChoice("child-girls")}
                          className="inline-flex w-full items-center justify-between rounded-xl border border-[#7a2e7e]/35 bg-[#f6e9f4] px-3.5 py-2 text-[0.9rem] font-semibold text-[#7a2e7e] transition-colors hover:bg-[#7a2e7e] hover:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300]"
                        >
                          <span>{ui.girlsPathTitle}</span>
                          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectChoice("child-boys")}
                          className="inline-flex w-full items-center justify-between rounded-xl border border-[#0e7c86]/35 bg-[#e0f3f4] px-3.5 py-2 text-[0.9rem] font-semibold text-[#0e7c86] transition-colors hover:bg-[#0e7c86] hover:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300]"
                        >
                          <span>{ui.boysPathTitle}</span>
                          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSelectChoice(choiceForCard)}
                        className="inline-flex w-full items-center justify-between rounded-xl border border-[#ead8e8] bg-white px-4 py-2.5 text-[0.92rem] font-semibold text-[#2b1a2e] transition-colors hover:border-[#7a2e7e] hover:bg-[#f1dff0]/60 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300]"
                      >
                        <span>{directActionLabel}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#7a2e7e]" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Community */}
        <section id="community" className="bg-[#f6e9f4] py-16">
          <div className="mx-auto grid max-w-[1120px] items-center gap-10 px-5 md:grid-cols-2">
            <div>
              <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
                {t("community.pill")}
              </span>
              <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
                {t("community.title")}
              </h2>
              <p className="mt-2 max-w-[34em] text-[1.15rem] leading-relaxed text-[#6a566d]">
                {t("community.subtitle")}
              </p>
              <ul className="mt-4 list-none space-y-1 p-0">
                <TickItem>{t("community.point1")}</TickItem>
                <TickItem>{t("community.point2")}</TickItem>
                <TickItem>{t("community.point3")}</TickItem>
              </ul>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#ead8e8] bg-white p-2 shadow-sm">
              <Image
                src={homeFamilyImg}
                alt="Illustration of a diverse Ethiopian family of different ages standing together"
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-16">
          <div className="mx-auto max-w-[1120px] px-5 text-center">
            <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
              {t("features.pill")}
            </span>
            <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
              {t("features.title")}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
              {translatedFeatures.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-[20px] border border-[#ead8e8] bg-white p-5"
                >
                  <IconBox icon={feat.icon} tone={feat.tone} />
                  <h3 className="text-[1.15rem] font-bold text-[#2b1a2e]">{feat.title}</h3>
                  <p className="mt-1.5 text-[0.97rem] leading-relaxed text-[#6a566d]">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Safety */}
        <section id="safety" className="bg-[#f6e9f4] py-16">
          <div className="mx-auto max-w-[1120px] px-5">
            <div className="grid items-center gap-10 rounded-[24px] border-2 border-[#f1dff0] bg-white p-7 sm:p-9 md:grid-cols-2">
              <div>
                <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
                  {t("safety.pill")}
                </span>
                <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
                  {t("safety.title")}
                </h2>
                <p className="mt-2 max-w-[34em] text-[1.15rem] leading-relaxed text-[#6a566d]">
                  {t("safety.subtitle")}
                </p>

                <ul className="mt-4 list-none space-y-1 p-0">
                  <TickItem>{t("safety.p1")}</TickItem>
                  <TickItem>{t("safety.p2")}</TickItem>
                  <TickItem>{t("safety.p3")}</TickItem>
                  <TickItem>{t("safety.p4")}</TickItem>
                </ul>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#ead8e8] bg-[#fdf8fc] p-2">
                <Image
                  src={safetySunriseImg}
                  alt="Illustration of five women standing arm in arm facing a rising sun"
                  className="h-auto w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how" className="scroll-mt-20 py-16">
          <div className="mx-auto max-w-[1120px] px-5 text-center">
            <span className="inline-block rounded-full bg-[#f1dff0] px-3.5 py-1 text-[0.85rem] font-semibold text-[#7a2e7e]">
              {t("how.pill")}
            </span>
            <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
              {t("how.title")}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {[
                { num: "1", title: t("how.s1Title"), body: t("how.s1Desc") },
                { num: "2", title: t("how.s2Title"), body: t("how.s2Desc") },
                { num: "3", title: t("how.s3Title"), body: t("how.s3Desc") },
              ].map((step) => (
                <div key={step.num} className="p-3 text-center">
                  <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#7a2e7e] text-lg font-extrabold text-white">
                    {step.num}
                  </div>
                  <h3 className="text-[1.15rem] font-bold text-[#2b1a2e]">{step.title}</h3>
                  <p className="mt-1.5 text-[0.97rem] leading-relaxed text-[#6a566d]">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>

            <div
              aria-label={tCommon("languageLabel")}
              className="mt-6 flex flex-wrap justify-center gap-2.5"
            >
              {LOCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLocale(opt.code)}
                  className={`rounded-full border px-5 py-2 text-[0.95rem] font-semibold transition-colors ${locale === opt.code
                      ? "border-[#7a2e7e] bg-[#7a2e7e] text-white"
                      : "border-[#ead8e8] bg-white text-[#2b1a2e] hover:border-[#7a2e7e]"
                    }`}
                >
                  {opt.nativeName}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency Help & Support */}
        <section id="help-support" className="scroll-mt-20 bg-[#f6e9f4] py-16">
          <div className="mx-auto max-w-[1120px] px-5">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#fde6df] px-3.5 py-1 text-[0.85rem] font-semibold text-[#b3261e]">
                {t("emergency.pill")}
              </span>
              <h2 className="mt-2 text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2] text-[#2b1a2e]">
                {t("emergency.title")}
              </h2>
              <p className="mx-auto mt-2 max-w-[38em] text-[1.08rem] leading-relaxed text-[#6a566d]">
                {t("emergency.subtitle")}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {emergencyCenters.map((center) => (
                <div
                  key={center.id}
                  className="flex flex-col justify-between rounded-[20px] border border-[#ead8e8] bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#f1dff0] px-2.5 py-0.5 text-xs font-semibold text-[#7a2e7e]">
                        {center.category}
                      </span>
                      <span className="text-xs font-medium text-[#0e7c86]">
                        {center.availability}
                      </span>
                    </div>
                    <h3 className="mt-3 text-[1.08rem] font-bold text-[#2b1a2e]">
                      {center.name}
                    </h3>
                    <p className="mt-1.5 text-[0.92rem] leading-relaxed text-[#6a566d]">
                      {center.description}
                    </p>
                  </div>

                  {center.phoneNumbers && center.phoneNumbers.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-[#f1dff0] pt-3">
                      {center.phoneNumbers.map((num) => (
                        <a
                          key={num}
                          href={`tel:${num}`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#b3261e]/25 bg-[#fde6df]/70 px-3 py-1.5 text-sm font-bold text-[#b3261e] no-underline transition-colors hover:bg-[#b3261e] hover:text-white"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{num}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-7 text-center">
              <Link
                href="/help-support"
                className="inline-flex items-center gap-2 rounded-xl border border-[#7a2e7e] bg-white px-5 py-2.5 text-sm font-semibold text-[#7a2e7e] no-underline transition-colors hover:bg-[#7a2e7e] hover:text-white"
              >
                <span>{t("emergency.directoryCta")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-[1120px] px-5 pt-14">
          <div className="rounded-[28px] bg-gradient-to-br from-[#7a2e7e] to-[#9b3f8f] px-7 py-12 text-center text-white">
            <div className="mx-auto mb-4 max-w-[420px] overflow-hidden rounded-2xl bg-white p-2.5 shadow-md">
              <Image
                src={safetySunriseImg}
                alt="Illustration of five women holding each other together under a rising sun"
                className="h-auto w-full rounded-xl object-cover"
              />
            </div>
            <h2 className="text-[clamp(1.6rem,3.6vw,2.2rem)] font-bold leading-[1.2]">
              {t("finalCta.title")}
            </h2>
            <p className="mx-auto mb-5 mt-2 max-w-[34em] text-[1.05rem] opacity-95">
              {t("finalCta.subtitle")}
            </p>
            <Link
              href="/yourspace"
              className="inline-block rounded-xl bg-white px-7 py-3.5 text-[1.05rem] font-bold text-[#7a2e7e] no-underline transition-opacity hover:opacity-95"
            >
              {t("finalCta.button")}
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-[#2b1a2e] pb-6 pt-10 text-[#e9dcea]">
        <div className="mx-auto max-w-[1120px] px-5">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="text-base font-bold text-white">እሷስ</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e9dcea]/90">
                {t("footer.about")}
              </p>
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{t("footer.explore")}</h3>
              <div className="mt-2 flex flex-col gap-1 text-sm">
                <a href="#paths" className="text-[#e6c6e4] no-underline hover:underline">
                  {t("nav.paths")}
                </a>
                <a href="#features" className="text-[#e6c6e4] no-underline hover:underline">
                  {t("nav.features")}
                </a>
                <a href="#safety" className="text-[#e6c6e4] no-underline hover:underline">
                  {t("nav.safety")}
                </a>
                <a href="#how" className="text-[#e6c6e4] no-underline hover:underline">
                  {t("nav.how")}
                </a>
                <a href="#help-support" className="text-[#e6c6e4] no-underline hover:underline">
                  {t("nav.helpSupport")}
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{t("footer.helpTitle")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e9dcea]/90">
                {t("footer.helpText")}
              </p>
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{t("footer.a11yTitle")}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e9dcea]/90">
                {t("footer.a11yText")}
              </p>
            </div>
          </div>
          <p className="mt-8 border-t border-white/10 pt-4 text-xs text-[#e9dcea]/75">
            {t("footer.disclaimer")}
          </p>
        </div>
      </footer>

      <ExperienceSwitchDialog
        open={pendingSwitch !== null}
        kind={pendingSwitch?.kind ?? "confirm-switch"}
        targetLabel={pendingLabel}
        onCancel={() => setPendingSwitch(null)}
        onConfirm={() => {
          if (!pendingSwitch) return;
          const next = pendingSwitch.choice;
          setPendingSwitch(null);
          endSession("switched");
          enterChoiceNow(next);
        }}
      />
    </div>
  );
}
