import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  buildStorybookNarrationText,
  canUseBrowserFallbackForLanguage,
  getHasabTtsUnavailableMessage,
  resolveStorybookPlaybackPlan,
  STORYBOOK_TTS_CONSENT_DISCLOSURE,
} from "../src/lib/storybook-narration.ts";
import { speakTutorText } from "../src/lib/speech.ts";
import type { SupportedLanguage } from "../src/types/dashboard.ts";

const ROOT = path.resolve(import.meta.dirname, "..");

function readSrc(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

describe("Phase 6.1: Children's Storybook Multilingual Narration", () => {
  it("1. builds translated narration using chapter, paragraphs, and key lesson without English 'Key lesson:' for non-English", () => {
    const english = buildStorybookNarrationText({
      language: "English",
      chapterTitle: "Chapter 1: Morning",
      paragraphs: ["Rahel sat on a mat.", "Mother smiled gently."],
      keyLesson: "Your body belongs to you.",
    });
    assert.equal(
      english,
      "Chapter 1: Morning. Rahel sat on a mat. Mother smiled gently. Key lesson: Your body belongs to you."
    );

    const nonEnglishCases: Array<{
      language: SupportedLanguage;
      chapterTitle: string;
      paragraphs: string[];
      keyLesson: string;
    }> = [
      {
        language: "Amharic",
        chapterTitle: "ምዕራፍ 1",
        paragraphs: ["ራሄል በምንጣፍ ላይ ተቀመጠች።", "እናቷ ፈገግ አለች።"],
        keyLesson: "ሰውነትሽ የራስሽ ነው።",
      },
      {
        language: "Afaan Oromoo",
        chapterTitle: "Boqonnaa 1",
        paragraphs: ["Raheel afata irra teessee jirti.", "Haati ishee seeqxe."],
        keyLesson: "Qaamni kee kan keeti.",
      },
      {
        language: "Tigrinya",
        chapterTitle: "ምዕራፍ 1",
        paragraphs: ["ራሄል ኣብ መንጸፍ ተቐሚጣ።", "ኣዲኣ ፍሽኽ በለት።"],
        keyLesson: "ኣካልኪ ናትኪ እዩ።",
      },
      {
        language: "Somali",
        chapterTitle: "Cutubka 1",
        paragraphs: ["Rahel waxay ku fadhiisatay sijaayad.", "Hooyadeed way dhoolla caddeysay."],
        keyLesson: "Jidhkaagu adiga ayuu kuu gaar yahay.",
      },
    ];

    for (const tc of nonEnglishCases) {
      const text = buildStorybookNarrationText(tc);
      assert.doesNotMatch(text, /Key lesson:/i);
      assert.ok(text.includes(tc.chapterTitle));
      assert.ok(text.includes(tc.paragraphs[0]));
      assert.ok(text.includes(tc.paragraphs[1]));
      assert.ok(text.includes(tc.keyLesson));
    }
  });

  it("2. enforces explicit consent and blocks playback while translating, offline, or untranslated", () => {
    // English uses browser narration directly without Hasab consent
    assert.deepEqual(
      resolveStorybookPlaybackPlan({
        language: "English",
        isOnline: false,
        isTranslating: false,
        hasTranslatedContent: true,
        consentChoice: "undecided",
      }),
      { status: "ready", mode: "browser" }
    );

    // Blocks while translating
    const translatingPlan = resolveStorybookPlaybackPlan({
      language: "Amharic",
      isOnline: true,
      isTranslating: true,
      hasTranslatedContent: false,
      consentChoice: "granted",
    });
    assert.equal(translatingPlan.status, "blocked-translating");

    // Blocks when offline (never silently falls back to English)
    const offlinePlan = resolveStorybookPlaybackPlan({
      language: "Afaan Oromoo",
      isOnline: false,
      isTranslating: false,
      hasTranslatedContent: true,
      consentChoice: "granted",
    });
    assert.equal(offlinePlan.status, "blocked-offline");

    // Blocks when page content is not actually translated
    const untranslatedPlan = resolveStorybookPlaybackPlan({
      language: "Tigrinya",
      isOnline: true,
      isTranslating: false,
      hasTranslatedContent: false,
      consentChoice: "granted",
    });
    assert.equal(untranslatedPlan.status, "blocked-untranslated");

    // Requires explicit consent when undecided or declined
    for (const consentChoice of ["undecided", "declined"] as const) {
      const consentPlan = resolveStorybookPlaybackPlan({
        language: "Somali",
        isOnline: true,
        isTranslating: false,
        hasTranslatedContent: true,
        consentChoice,
      });
      assert.deepEqual(consentPlan, { status: "needs-consent" });
    }

    // Only uses Hasab TTS when translated, online, and explicitly consented
    assert.deepEqual(
      resolveStorybookPlaybackPlan({
        language: "Amharic",
        isOnline: true,
        isTranslating: false,
        hasTranslatedContent: true,
        consentChoice: "granted",
      }),
      { status: "ready", mode: "hasab" }
    );
  });

  it("3. prevents silent English browser fallback for non-English languages", () => {
    assert.equal(canUseBrowserFallbackForLanguage("English"), true);
    assert.equal(canUseBrowserFallbackForLanguage("Amharic"), false);
    assert.equal(canUseBrowserFallbackForLanguage("Afaan Oromoo"), false);
    assert.equal(canUseBrowserFallbackForLanguage("Tigrinya"), false);
    assert.equal(canUseBrowserFallbackForLanguage("Somali"), false);

    assert.match(getHasabTtsUnavailableMessage("Amharic", true), /unavailable/i);
    assert.match(getHasabTtsUnavailableMessage("Tigrinya", false), /Offline/i);
    assert.match(STORYBOOK_TTS_CONSENT_DISCLOSURE.whatLeavesDevice, /Hasab AI/i);
    assert.match(STORYBOOK_TTS_CONSENT_DISCLOSURE.fallbackNote, /stop instead/i);
  });

  it("4. speakTutorText does not fall back to speechSynthesis or advance onEnd when Hasab TTS is unavailable and disableBrowserFallback is true", async () => {
    const origWindow = globalThis.window;
    const origFetch = globalThis.fetch;

    let speakCalled = false;
    let onEndCalled = false;
    let fetchCalls = 0;

    try {
      (globalThis as Record<string, unknown>).window = {
        speechSynthesis: {
          speak: () => {
            speakCalled = true;
          },
          cancel: () => undefined,
        },
      };

      // Case A: allowExternalTts=false with disableBrowserFallback=true must not call Hasab or browser speech
      const noConsentResult = await speakTutorText("ሰውነትሽ የራስሽ ነው።", {
        language: "Amharic",
        isOnline: true,
        allowExternalTts: false,
        disableBrowserFallback: true,
        onEnd: () => {
          onEndCalled = true;
        },
      });
      assert.equal(noConsentResult, "unavailable");
      assert.equal(fetchCalls, 0);
      assert.equal(speakCalled, false);
      assert.equal(onEndCalled, false);

      // Case B: Hasab TTS returns 503 Service Unavailable -> must return "unavailable", never English browser speech
      (globalThis as Record<string, unknown>).fetch = async () => {
        fetchCalls += 1;
        return new Response(JSON.stringify({ error: "unavailable", fallback: true }), {
          status: 503,
          headers: { "Content-Type": "application/json" },
        });
      };

      const unavailableResult = await speakTutorText("Qaamni kee kan keeti.", {
        language: "Afaan Oromoo",
        isOnline: true,
        allowExternalTts: true,
        disableBrowserFallback: true,
        speakerName: "Selam",
        onEnd: () => {
          onEndCalled = true;
        },
      });
      assert.equal(unavailableResult, "unavailable");
      assert.equal(fetchCalls, 1);
      assert.equal(speakCalled, false);
      assert.equal(onEndCalled, false);
    } finally {
      if (origWindow === undefined) {
        delete (globalThis as Record<string, unknown>).window;
      } else {
        (globalThis as Record<string, unknown>).window = origWindow;
      }
      if (origFetch === undefined) {
        delete (globalThis as Record<string, unknown>).fetch;
      } else {
        (globalThis as Record<string, unknown>).fetch = origFetch;
      }
    }
  });

  it("5. preserves consent, audio cleanup, and AI Tutor privacy isolation in source files", () => {
    const storybookSrc = readSrc("src/components/dashboard/child/ChildStorybooksLibrary.tsx");
    assert.match(storybookSrc, /useState<StorybookConsentChoice>\("undecided"\)/);
    assert.match(storybookSrc, /data\.translatedByHasab/);
    assert.match(storybookSrc, /allowExternalTts:\s*plan\.mode === "hasab"/);
    assert.match(storybookSrc, /disableBrowserFallback:\s*!allowBrowserFallback/);
    assert.match(storybookSrc, /\[accessibility\.language,\s*stopAudio\]/);
    assert.doesNotMatch(storybookSrc, /localStorage\.setItem\([^)]*consent/i);

    const ttsRouteSrc = readSrc("src/app/api/hasab/tts/route.ts");
    assert.match(ttsRouteSrc, /body\.explicitConsent !== true[\s\S]*status:\s*403/);

    const workspaceSrc = readSrc("src/components/interactive/AiTutorWorkspace.tsx");
    assert.match(workspaceSrc, /allowExternalTts:\s*tutorConsent\.textConsent === "granted"/);
  });
});
