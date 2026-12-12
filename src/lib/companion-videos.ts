import type { AgeGroup, LocaleCode } from "../types/dashboard.ts";

export interface CompanionVideoEntry {
  src: string;
  label: string;
  exactMatch: boolean;
  aspectClass: "aspect-video" | "aspect-[9/16]";
}

export interface StaticChildVideoItem {
  id: string;
  locale: LocaleCode;
  languageLabel: string;
  src: string;
  label: string;
  description: string;
  aspectClass: "aspect-video" | "aspect-[9/16]";
}

export const STATIC_CHILD_VIDEOS: StaticChildVideoItem[] = [
  {
    id: "static-child-am",
    locale: "am",
    languageLabel: "አማርኛ",
    src: "/videos/ai/child-amharic.mp4",
    label: "Lumi • አማርኛ (Child)",
    description:
      "Lumi teaches body safety, kind boundaries, and talking to trusted grown-ups in Amharic.",
    aspectClass: "aspect-video",
  },
  {
    id: "static-child-om",
    locale: "om",
    languageLabel: "Afaan Oromoo",
    src: "/videos/ai/child-oromifa.mp4",
    label: "Lumi • Afaan Oromoo (Child)",
    description:
      "Lumi teaches body safety, kind boundaries, and talking to trusted grown-ups in Afaan Oromoo.",
    aspectClass: "aspect-video",
  },
  {
    id: "static-child-so",
    locale: "so",
    languageLabel: "Af-Soomaali",
    src: "/videos/ai/child-somali.mp4",
    label: "Lumi • Af-Soomaali (Child)",
    description:
      "Lumi teaches body safety, kind boundaries, and talking to trusted grown-ups in Somali.",
    aspectClass: "aspect-video",
  },
  {
    id: "static-child-ti",
    locale: "ti",
    languageLabel: "ትግርኛ",
    src: "/videos/ai/child-tigrinya.mp4",
    label: "Lumi • ትግርኛ (Child)",
    description:
      "Lumi teaches body safety, kind boundaries, and talking to trusted grown-ups in Tigrinya.",
    aspectClass: "aspect-video",
  },
];

const CHILD_VIDEOS: Record<LocaleCode, CompanionVideoEntry> = {
  am: {
    src: "/videos/ai/child-amharic.mp4",
    label: "Lumi • አማርኛ (Child)",
    exactMatch: true,
    aspectClass: "aspect-video",
  },
  om: {
    src: "/videos/ai/child-oromifa.mp4",
    label: "Lumi • Afaan Oromoo (Child)",
    exactMatch: true,
    aspectClass: "aspect-video",
  },
  so: {
    src: "/videos/ai/child-somali.mp4",
    label: "Lumi • Af-Soomaali (Child)",
    exactMatch: true,
    aspectClass: "aspect-video",
  },
  ti: {
    src: "/videos/ai/child-tigrinya.mp4",
    label: "Lumi • ትግርኛ (Child)",
    exactMatch: true,
    aspectClass: "aspect-video",
  },
  en: {
    src: "/videos/ai/child-amharic.mp4",
    label: "Lumi • አማርኛ (Child)",
    exactMatch: false,
    aspectClass: "aspect-video",
  },
};

export function getDefaultStaticChildVideo(locale: LocaleCode): StaticChildVideoItem {
  return STATIC_CHILD_VIDEOS.find((v) => v.locale === locale) ?? STATIC_CHILD_VIDEOS[0];
}

const ADULT_VIDEOS: Record<LocaleCode, CompanionVideoEntry> = {
  en: {
    src: "/videos/ai/adult-english.mp4",
    label: "Lumi • English (Adult)",
    exactMatch: true,
    aspectClass: "aspect-video",
  },
  am: {
    src: "/videos/ai/adult-amharic.mp4",
    label: "Lumi • አማርኛ (Adult)",
    exactMatch: true,
    aspectClass: "aspect-[9/16]",
  },
  om: {
    src: "/videos/ai/adult-oromifa.mp4",
    label: "Lumi • Afaan Oromoo (Adult)",
    exactMatch: true,
    aspectClass: "aspect-video",
  },
  so: {
    src: "/videos/ai/child-somali.mp4",
    label: "Lumi • Af-Soomaali",
    exactMatch: false,
    aspectClass: "aspect-video",
  },
  ti: {
    src: "/videos/ai/child-tigrinya.mp4",
    label: "Lumi • ትግርኛ",
    exactMatch: false,
    aspectClass: "aspect-video",
  },
};

export function getCompanionVideo(
  ageGroup: AgeGroup,
  locale: LocaleCode
): CompanionVideoEntry {
  if (ageGroup === "child") {
    return CHILD_VIDEOS[locale] ?? CHILD_VIDEOS.am;
  }
  return ADULT_VIDEOS[locale] ?? ADULT_VIDEOS.en;
}
