import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  buildMinimizedExternalChatPayload,
  containsSensitiveTutorDisclosure,
  createDefaultTutorConsentState,
  declineTextExternalConsent,
  declineVoiceExternalConsent,
  grantTextExternalConsent,
  grantVoiceExternalConsent,
  sanitizeExternalAiError,
  TEXT_AI_CONSENT_DISCLOSURE,
  VOICE_AI_CONSENT_DISCLOSURE,
} from "../src/lib/ai-tutor-privacy.ts";
import { executeOrderedQuickExit, RequestGenerationTracker } from "../src/lib/quick-exit.ts";
import { SessionManagerController } from "../src/lib/session-manager.ts";

const ROOT = path.resolve(import.meta.dirname, "..");

function readSrc(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

describe("Phase 6: AI Tutor Privacy Redesign", () => {
  it("1 & 2. uses local retrieval by default and triggers no external request before explicit consent", () => {
    const defaultConsent = createDefaultTutorConsentState();
    assert.equal(defaultConsent.textConsent, "undecided");
    assert.equal(defaultConsent.voiceConsent, "undecided");

    // Payload builder refuses to emit an outbound payload without explicit consent
    assert.equal(
      buildMinimizedExternalChatPayload({
        query: "What is consent?",
        language: "Amharic",
        explicitConsent: false,
      }),
      null
    );

    // Store runs local ragEngine first and gates /api/hasab/chat on allowExternal && isOnline && targetLanguage !== "English"
    const storeSrc = readSrc("src/hooks/useSafeStepsStore.tsx");
    assert.match(storeSrc, /tutorConsent\.textConsent === "granted"/);
    assert.match(storeSrc, /if \(allowExternal && isOnline && targetLanguage !== "English"\)/);

    // AiTutorWorkspace does not auto-translate welcome/prompts or call external TTS before consent
    const workspaceSrc = readSrc("src/components/interactive/AiTutorWorkspace.tsx");
    assert.match(workspaceSrc, /tutorConsent\.textConsent !== "granted"/);
    assert.match(workspaceSrc, /allowExternalTts:\s*tutorConsent\.textConsent === "granted"/);

    const speechSrc = readSrc("src/lib/speech.ts");
    assert.match(speechSrc, /options\.allowExternalTts === true/);
  });

  it("3 & 13. declining consent prevents external transmission while keeping local retrieval usable", () => {
    const initial = createDefaultTutorConsentState();
    const declinedText = declineTextExternalConsent(initial);
    assert.equal(declinedText.textConsent, "declined");
    assert.equal(declinedText.voiceConsent, "undecided");

    const declinedVoice = declineVoiceExternalConsent(declinedText);
    assert.equal(declinedVoice.voiceConsent, "declined");

    // Store still runs local ragEngine before checking external branch
    const storeSrc = readSrc("src/hooks/useSafeStepsStore.tsx");
    assert.match(storeSrc, /const localResult = ragEngine\.generateResponse\(/);
    assert.match(storeSrc, /sourceMode:\s*"Simulated Offline RAG"/);

    // Server endpoints independently enforce explicitConsent === true
    const chatRoute = readSrc("src/app/api/hasab/chat/route.ts");
    const sttRoute = readSrc("src/app/api/hasab/stt/route.ts");
    const ttsRoute = readSrc("src/app/api/hasab/tts/route.ts");
    assert.match(chatRoute, /body\.explicitConsent !== true[\s\S]*status:\s*403/);
    assert.match(sttRoute, /formData\.get\("explicitConsent"\) !== "true"[\s\S]*status:\s*403/);
    assert.match(ttsRoute, /body\.explicitConsent !== true[\s\S]*status:\s*403/);
  });

  it("4 & 5. keeps typed text consent and voice upload consent strictly separate with full disclosures", () => {
    const afterTextConsent = grantTextExternalConsent(createDefaultTutorConsentState());
    assert.equal(afterTextConsent.textConsent, "granted");
    assert.equal(afterTextConsent.voiceConsent, "undecided");

    // Even when voice consent is granted separately, text consent state remains independent
    const afterVoiceOnly = grantVoiceExternalConsent(createDefaultTutorConsentState());
    assert.equal(afterVoiceOnly.voiceConsent, "granted");
    assert.equal(afterVoiceOnly.textConsent, "undecided");

    // Consent disclosures cover provider, what leaves device, history exclusion, warning, and non-recallability
    assert.match(TEXT_AI_CONSENT_DISCLOSURE.provider, /Hasab AI/);
    assert.match(TEXT_AI_CONSENT_DISCLOSURE.historyIncluded, /NOT included/i);
    assert.match(TEXT_AI_CONSENT_DISCLOSURE.retentionNote, /cannot necessarily be recalled/i);
    assert.match(TEXT_AI_CONSENT_DISCLOSURE.safetyWarning, /survivor disclosures/i);

    assert.match(VOICE_AI_CONSENT_DISCLOSURE.provider, /Hasab AI/);
    assert.match(VOICE_AI_CONSENT_DISCLOSURE.historyIncluded, /does not authorize microphone recording/i);
    assert.match(VOICE_AI_CONSENT_DISCLOSURE.retentionNote, /cannot verify provider retention/i);

    const workspaceSrc = readSrc("src/components/interactive/AiTutorWorkspace.tsx");
    assert.match(workspaceSrc, /if \(tutorConsent\.voiceConsent !== "granted"\)/);
  });

  it("6 & 7. transmits only minimized query/language payload without history, ageGroup, or lessonTitle, and blocks sensitive disclosures", () => {
    const payload = buildMinimizedExternalChatPayload({
      query: "  What is consent in healthy relationships?  ",
      language: "Amharic",
      explicitConsent: true,
    });
    assert.deepEqual(payload, {
      query: "What is consent in healthy relationships?",
      language: "Amharic",
      explicitConsent: true,
    });
    assert.deepEqual(Object.keys(payload!).sort(), ["explicitConsent", "language", "query"]);

    // Sensitive personal / survivor disclosures are blocked from external AI
    assert.ok(containsSensitiveTutorDisclosure("Call me at +251 911 223344"));
    assert.ok(containsSensitiveTutorDisclosure("Reach me at user@example.com"));
    assert.ok(containsSensitiveTutorDisclosure("My name is Selam and I live at Kebele 04"));
    assert.ok(containsSensitiveTutorDisclosure("I was assaulted and he threatened me"));
    assert.equal(containsSensitiveTutorDisclosure("What are healthy boundaries at school?"), null);

    const chatRoute = readSrc("src/app/api/hasab/chat/route.ts");
    assert.match(chatRoute, /containsSensitiveTutorDisclosure\(query\)/);
    assert.match(chatRoute, /cacheResult:\s*false/);
    assert.doesNotMatch(chatRoute, /lessonTitle|ageGroup/);
  });

  it("8 & 9. keeps conversations in memory only and clears conversations & consent on session cleanup", () => {
    const storeSrc = readSrc("src/hooks/useSafeStepsStore.tsx");
    assert.doesNotMatch(storeSrc, /localStorage\.setItem\(getTutorStorageKey/);
    assert.doesNotMatch(storeSrc, /sessionStorage\.setItem\([^)]*tutor/i);
    assert.match(storeSrc, /setTutorConsent\(createDefaultTutorConsentState\(\)\)/);

    // Adult vault never stores tutor chats
    const vaultDialogSrc = readSrc("src/components/vault/AdultVaultDialog.tsx");
    assert.match(vaultDialogSrc, /AI Tutor conversations and child\/teen data are\s+never imported/i);
  });

  it("10 & 11. integrates with Quick Exit to clear conversations, abort pending requests, and reject late responses", async () => {
    const tracker = new RequestGenerationTracker();
    const pendingHandle = tracker.beginRequest();
    let clearedTutor = false;
    let navigated = false;

    const mgr = new SessionManagerController({
      onExpire: () => undefined,
      onVaultTimeout: () => undefined,
    });
    mgr.startSession({ ageGroup: "teen" });

    executeOrderedQuickExit({
      cancelPendingRequests: () => {
        tracker.cancelAll();
      },
      lockVault: () => undefined,
      endSession: () => {
        mgr.endSession();
        clearedTutor = true;
      },
      navigateNeutral: () => {
        navigated = true;
      },
    });

    assert.equal(pendingHandle.signal.aborted, true);
    assert.equal(pendingHandle.isCurrent(), false);
    assert.equal(clearedTutor, true);
    assert.equal(navigated, true);

    const storeSrc = readSrc("src/hooks/useSafeStepsStore.tsx");
    assert.match(storeSrc, /signal:\s*reqHandle\.signal/);
    assert.match(storeSrc, /if \(!reqHandle\.isCurrent\(\)\) return prev;/);
  });

  it("12. sanitizes errors and prevents echoing sensitive message content or raw upstream payloads", () => {
    const leakedMessage = sanitizeExternalAiError(
      new Error("Hasab translate failed (500): User wrote sensitive secret XYZ +251911223344")
    );
    assert.doesNotMatch(leakedMessage, /XYZ|\+251911223344|500:/);
    assert.match(leakedMessage, /Using local verified knowledge instead/);

    assert.match(
      sanitizeExternalAiError(new Error("Unauthorized (401)")),
      /credentials could not be verified/i
    );
    assert.match(
      sanitizeExternalAiError(new Error("Explicit consent required (403)")),
      /explicit permission/i
    );

    const hasabSrc = readSrc("src/lib/hasab.ts");
    assert.doesNotMatch(hasabSrc, /errText\.slice/);
    assert.doesNotMatch(hasabSrc, /console\.(log|error|warn)/);

    const chatRoute = readSrc("src/app/api/hasab/chat/route.ts");
    const sttRoute = readSrc("src/app/api/hasab/stt/route.ts");
    const ttsRoute = readSrc("src/app/api/hasab/tts/route.ts");
    assert.doesNotMatch(chatRoute, /console\.(log|error|warn)/);
    assert.doesNotMatch(sttRoute, /console\.(log|error|warn)/);
    assert.doesNotMatch(ttsRoute, /console\.(log|error|warn)/);
  });
});
