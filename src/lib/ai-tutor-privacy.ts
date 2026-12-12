import type { SupportedLanguage } from "../types/dashboard.ts";

export type TutorConsentChoice = "undecided" | "granted" | "declined";

export interface TutorPrivacyConsentState {
  textConsent: TutorConsentChoice;
  voiceConsent: TutorConsentChoice;
  providerName: "Hasab AI";
}

export interface MinimizedExternalChatPayload {
  query: string;
  language: SupportedLanguage;
  explicitConsent: true;
}

export interface ConsentDisclosureCopy {
  title: string;
  provider: string;
  whatLeavesDevice: string;
  historyIncluded: string;
  retentionNote: string;
  safetyWarning: string;
  declineOptionLabel: string;
  acceptOptionLabel: string;
}

export const TEXT_AI_CONSENT_DISCLOSURE: ConsentDisclosureCopy = {
  title: "Optional External AI Language Assist (Hasab AI)",
  provider: "Hasab AI (external third-party language service)",
  whatLeavesDevice:
    "Only your single typed question and selected language leave this device so Hasab AI can translate between Ethiopian languages and English.",
  historyIncluded:
    "Your previous chat history, name, age space, lesson progress, and vault records are NOT included.",
  retentionNote:
    "Once text is transmitted to an external provider, it cannot necessarily be recalled or guaranteed to be deleted.",
  safetyWarning:
    "Do not include names, phone numbers, addresses, IDs, or sensitive survivor disclosures. Local retrieval remains available anytime without external sharing.",
  declineOptionLabel: "Decline & Stay Local",
  acceptOptionLabel: "Allow External Text AI",
};

export const VOICE_AI_CONSENT_DISCLOSURE: ConsentDisclosureCopy = {
  title: "Optional Voice Recording & Upload (Hasab AI)",
  provider: "Hasab AI speech-to-text service",
  whatLeavesDevice:
    "When you stop recording, your temporary audio clip and selected language are uploaded over HTTPS to Hasab AI for transcription.",
  historyIncluded:
    "Consenting to typed text AI does not authorize microphone recording or audio upload. No profile or conversation history is attached.",
  retentionNote:
    "Hasab AI processes uploaded audio on its servers; this app cannot verify provider retention timelines or guarantee server-side deletion after upload.",
  safetyWarning:
    "Avoid speaking identifying names, phone numbers, locations, or sensitive disclosures. You can decline voice input and type locally anytime.",
  declineOptionLabel: "Decline Voice Upload",
  acceptOptionLabel: "Allow Microphone & Voice Upload",
};

export function createDefaultTutorConsentState(): TutorPrivacyConsentState {
  return {
    textConsent: "undecided",
    voiceConsent: "undecided",
    providerName: "Hasab AI",
  };
}

export function grantTextExternalConsent(
  state: TutorPrivacyConsentState
): TutorPrivacyConsentState {
  // Explicitly preserve voiceConsent separately — typed consent NEVER grants voice upload.
  return {
    ...state,
    textConsent: "granted",
  };
}

export function declineTextExternalConsent(
  state: TutorPrivacyConsentState
): TutorPrivacyConsentState {
  return {
    ...state,
    textConsent: "declined",
  };
}

export function grantVoiceExternalConsent(
  state: TutorPrivacyConsentState
): TutorPrivacyConsentState {
  // Explicitly preserve textConsent separately — voice consent NEVER changes text consent.
  return {
    ...state,
    voiceConsent: "granted",
  };
}

export function declineVoiceExternalConsent(
  state: TutorPrivacyConsentState
): TutorPrivacyConsentState {
  return {
    ...state,
    voiceConsent: "declined",
  };
}

/**
 * Checks whether a typed prompt contains identifying details (phone, email, @handle,
 * address/ID markers) or sensitive survivor/personal disclosures that must NOT be
 * forwarded to an external AI provider.
 */
export function containsSensitiveTutorDisclosure(text: string): string | null {
  if (/(\+?\d[\d\s-]{6,}\d)/.test(text)) {
    return "Your message looks like it includes a phone or ID number. Kept strictly on this device — please avoid sharing contact numbers.";
  }
  if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(text)) {
    return "Your message looks like it includes an email address. Kept strictly on this device — please remove personal contact info.";
  }
  if (/@[a-zA-Z0-9_]{3,}/.test(text)) {
    return "Your message includes an @username handle. Kept strictly on this device to protect your privacy.";
  }
  if (
    /\b(my name is|i live at|my address|kebele\s+\d+|woreda\s+\d+|passport|national id|fayda)\b/i.test(
      text
    )
  ) {
    return "Your message appears to include identifying location or identity details. Kept strictly on this device and not sent externally.";
  }
  if (
    /\b(i was (abused|assaulted|raped|beaten|hurt)|he (hits|hit|assaulted|raped|forced|touched) me|she (hits|hit|assaulted|forced) me|happened to me|touched me inappropriately|threatening to hurt me)\b/i.test(
      text
    )
  ) {
    return "Personal safety disclosures are never forwarded to external AI. Answering locally on this device — for confidential human support, open Help & Support.";
  }
  return null;
}

/**
 * Builds the strictly minimized outbound payload for explicitly consented external text AI.
 * Excludes ageGroup, lessonTitle, conversation history, device details, and profile fields.
 */
export function buildMinimizedExternalChatPayload(input: {
  query: string;
  language: SupportedLanguage;
  explicitConsent: boolean;
}): MinimizedExternalChatPayload | null {
  if (!input.explicitConsent) return null;
  const trimmed = input.query.trim();
  if (!trimmed) return null;
  return {
    query: trimmed,
    language: input.language,
    explicitConsent: true,
  };
}

export function sanitizeExternalAiError(err: unknown): string {
  const fallback =
    "External language service is unavailable right now. Using local verified knowledge instead.";
  if (!(err instanceof Error) || !err.message) return fallback;
  // Strip any echoed query text or contact patterns; expose only high-level status codes.
  const msg = err.message;
  if (/401|unauthorized/i.test(msg)) {
    return "External service credentials could not be verified. Using local knowledge instead.";
  }
  if (/402|token/i.test(msg)) {
    return "External language service quota is unavailable. Using local knowledge instead.";
  }
  if (/429|rate limit/i.test(msg)) {
    return "External language service is busy. Using local knowledge instead.";
  }
  if (/403|consent/i.test(msg)) {
    return "External AI requires explicit permission first. Staying in local mode.";
  }
  return fallback;
}
