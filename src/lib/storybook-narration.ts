import type { SupportedLanguage } from "../types/dashboard";

export type StorybookConsentChoice = "undecided" | "granted" | "declined";

export interface StorybookNarrationInput {
  language: SupportedLanguage;
  chapterTitle: string;
  paragraphs: string[];
  keyLesson: string;
}

export interface StorybookPlaybackPlanInput {
  language: SupportedLanguage;
  isOnline: boolean;
  isTranslating: boolean;
  hasTranslatedContent: boolean;
  consentChoice: StorybookConsentChoice;
}

export type StorybookPlaybackPlan =
  | { status: "ready"; mode: "browser" | "hasab" }
  | { status: "needs-consent" }
  | { status: "blocked-translating"; message: string }
  | { status: "blocked-untranslated"; message: string }
  | { status: "blocked-offline"; message: string };

export const STORYBOOK_TTS_CONSENT_DISCLOSURE = {
  title: "Allow Hasab AI Audio Narration?",
  provider: "Hasab AI (/api/hasab/tts)",
  whatLeavesDevice:
    "Only the current storybook page text (chapter title, paragraphs, and key lesson) and your selected language are sent to Hasab AI to generate audio.",
  whatIsNotSent:
    "No child name, profile details, reading progress, or private notes are sent, and no conversation or audio history is stored.",
  fallbackNote:
    "If you choose text-only or Hasab AI is unavailable, playback will stop instead of reading in an English voice.",
  declineLabel: "Use Text Only",
  acceptLabel: "Allow Hasab AI Audio",
} as const;

export function canUseBrowserFallbackForLanguage(
  language: SupportedLanguage
): boolean {
  return language === "English";
}

export function buildStorybookNarrationText({
  language,
  chapterTitle,
  paragraphs,
  keyLesson,
}: StorybookNarrationInput): string {
  const chapter = chapterTitle.trim();
  const body = paragraphs
    .map((p) => p.trim())
    .filter(Boolean)
    .join(" ");
  const lesson = keyLesson.trim();

  if (language === "English") {
    return `${chapter}. ${body} Key lesson: ${lesson}`.trim();
  }

  return [chapter ? `${chapter}.` : "", body, lesson]
    .filter(Boolean)
    .join(" ")
    .trim();
}

export function resolveStorybookPlaybackPlan({
  language,
  isOnline,
  isTranslating,
  hasTranslatedContent,
  consentChoice,
}: StorybookPlaybackPlanInput): StorybookPlaybackPlan {
  if (language === "English") {
    return { status: "ready", mode: "browser" };
  }

  if (isTranslating) {
    return {
      status: "blocked-translating",
      message: `Translating this page into ${language}. Please wait a moment before listening.`,
    };
  }

  if (!isOnline) {
    return {
      status: "blocked-offline",
      message: `Hasab AI voice narration for ${language} requires an internet connection. Playback was stopped instead of using an English voice.`,
    };
  }

  if (!hasTranslatedContent) {
    return {
      status: "blocked-untranslated",
      message: `This page could not be translated into ${language} yet, so audio playback was stopped instead of reading English text.`,
    };
  }

  if (consentChoice !== "granted") {
    return { status: "needs-consent" };
  }

  return { status: "ready", mode: "hasab" };
}

export function getHasabTtsUnavailableMessage(
  language: SupportedLanguage,
  isOnline: boolean
): string {
  if (!isOnline) {
    return `Offline — Hasab AI voice narration for ${language} is unavailable. Playback stopped instead of falling back to English.`;
  }
  return `Hasab AI voice narration is currently unavailable for ${language}. Playback stopped instead of falling back to English.`;
}
