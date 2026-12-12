"use client";

import type { SupportedLanguage } from "../types/dashboard";

const BCP47_BY_LANGUAGE: Record<SupportedLanguage, string> = {
  English: "en-US",
  Amharic: "am-ET",
  "Afaan Oromoo": "om-ET",
  Tigrinya: "ti-ET",
  Somali: "so-SO",
};

let activeAudio: HTMLAudioElement | null = null;
let activeAudioUrl: string | null = null;
let activeTtsController: AbortController | null = null;

function cleanupActiveAudio() {
  if (activeTtsController) {
    try {
      activeTtsController.abort("stop-speaking");
    } catch {
      // Ignore abort errors
    }
    activeTtsController = null;
  }
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.src = "";
    } catch {
      // Ignore cleanup errors
    }
    activeAudio = null;
  }
  if (activeAudioUrl) {
    URL.revokeObjectURL(activeAudioUrl);
    activeAudioUrl = null;
  }
}

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speakText(
  text: string,
  onEndOrLang?: (() => void) | string,
  languageOrBcp47: SupportedLanguage | string = "en-US"
): boolean {
  const onEnd = typeof onEndOrLang === "function" ? onEndOrLang : undefined;
  const langInput =
    typeof onEndOrLang === "string" ? onEndOrLang : languageOrBcp47;

  stopSpeaking();
  if (!isSpeechSupported()) {
    onEnd?.();
    return false;
  }
  try {
    const utterance = new SpeechSynthesisUtterance(text);
    const mapped =
      langInput in BCP47_BY_LANGUAGE
        ? BCP47_BY_LANGUAGE[langInput as SupportedLanguage]
        : langInput;
    if (mapped) {
      utterance.lang = mapped;
    }
    utterance.rate = 0.96;
    utterance.pitch = 1.02;
    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}

export interface SpeakTutorOptions {
  language: SupportedLanguage;
  isOnline: boolean;
  allowExternalTts?: boolean;
  disableBrowserFallback?: boolean;
  speakerName?: string;
  onEnd?: () => void;
}

/**
 * Plays natural multilingual speech via `/api/hasab/tts` when online and configured,
 * falling back seamlessly to browser `speechSynthesis` when offline or unconfigured.
 */
export async function speakTutorText(
  text: string,
  options: SpeakTutorOptions
): Promise<"hasab" | "browser" | "unavailable"> {
  const trimmed = text.trim();
  if (!trimmed) {
    options.onEnd?.();
    return "unavailable";
  }

  stopSpeaking();

  if (options.isOnline && options.allowExternalTts === true && typeof window !== "undefined") {
    const controller = new AbortController();
    activeTtsController = controller;
    try {
      const response = await fetch("/api/hasab/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          text: trimmed,
          language: options.language,
          speakerName: options.speakerName,
          explicitConsent: true,
        }),
      });

      if (controller.signal.aborted) {
        return "unavailable";
      }

      if (response.ok) {
        const blob = await response.blob();
        if (controller.signal.aborted) {
          return "unavailable";
        }
        if (blob.size > 0) {
          const url = URL.createObjectURL(blob);
          const audio = new Audio(url);
          activeAudio = audio;
          activeAudioUrl = url;

          const finish = () => {
            if (activeAudio === audio) {
              cleanupActiveAudio();
            } else {
              URL.revokeObjectURL(url);
            }
            options.onEnd?.();
          };

          audio.onended = finish;
          audio.onerror = finish;
          await audio.play();
          return "hasab";
        }
      }
    } catch {
      if (controller.signal.aborted) {
        return "unavailable";
      }
      // Fall back to browser speech synthesis below
    } finally {
      if (activeTtsController === controller) {
        activeTtsController = null;
      }
    }
  }

  if (options.disableBrowserFallback) {
    return "unavailable";
  }

  const started = speakText(trimmed, options.onEnd, options.language);
  return started ? "browser" : "unavailable";
}

export function stopSpeaking(): void {
  cleanupActiveAudio();
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }
}
