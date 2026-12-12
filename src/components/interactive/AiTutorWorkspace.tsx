"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  FileCheck2,
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  AlertTriangle,
  Loader2,
  Sparkles,
  ShieldCheck,
  Lock,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { sanitizeExternalAiError } from "@/lib/ai-tutor-privacy";
import { startWavRecording, WavRecorderSession } from "@/lib/audio-recorder";
import { TUTOR_SAMPLE_PROMPTS } from "@/lib/rag/multilingual-kb";
import { ragEngine } from "@/lib/rag/retriever";
import { speakTutorText, stopSpeaking } from "@/lib/speech";
import { SupportedLanguage } from "@/types/dashboard";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { AiTutorConsentDialog } from "@/components/interactive/AiTutorConsentDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AiTutorWorkspaceProps {
  initialLessonTitle?: string;
  compact?: boolean;
}

export function AiTutorWorkspace({
  initialLessonTitle,
  compact = false,
}: AiTutorWorkspaceProps) {
  const t = useTranslations("aiTutor");
  const tLearning = useTranslations("learning");
  const {
    profile,
    ageGroup,
    isOnline,
    accessibility,
    locale,
    tutorMessages,
    isTutorResponding,
    sendTutorMessage,
    tutorConsent,
    grantTutorTextConsent,
    declineTutorTextConsent,
    grantTutorVoiceConsent,
    declineTutorVoiceConsent,
    resetTutorConsent,
  } = useSafeSteps();

  const cfg = AGE_CONFIGS[ageGroup];
  const activeLesson =
    profile.lessons.find((l) => l.status === "current") ?? profile.lessons[0];

  const [lessonContext, setLessonContext] = useState(
    initialLessonTitle ?? activeLesson?.title ?? ""
  );
  const [draft, setDraft] = useState("");
  const [autoSpeakReplies, setAutoSpeakReplies] = useState(true);
  const [hasabConfigured, setHasabConfigured] = useState(false);
  const [speakerName, setSpeakerName] = useState("Selam");
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [consentDialogKind, setConsentDialogKind] = useState<"text" | "voice" | null>(null);

  const basePrompts =
    TUTOR_SAMPLE_PROMPTS[locale]?.[ageGroup] ?? profile.tutorSamplePrompts;
  const [localizedPrompts, setLocalizedPrompts] = useState<string[]>(basePrompts);
  const [localizedWelcomeText, setLocalizedWelcomeText] = useState<string | null>(
    null
  );

  const chatEndRef = useRef<HTMLDivElement>(null);
  const recorderSessionRef = useRef<WavRecorderSession | null>(null);
  const sttAbortRef = useRef<AbortController | null>(null);

  // Check whether server-side HASAB_API_KEY is configured
  useEffect(() => {
    let active = true;
    fetch("/api/hasab/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { configured?: boolean; speakerName?: string } | null) => {
        if (!active || !data) return;
        setHasabConfigured(Boolean(data.configured));
        if (data.speakerName) setSpeakerName(data.speakerName);
      })
      .catch(() => {
        if (active) setHasabConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const firstWelcomeId =
    tutorMessages[0]?.id.startsWith("tutor-welcome-") ? tutorMessages[0].id : null;
  const firstWelcomeText = firstWelcomeId ? tutorMessages[0].text : null;

  // Translate welcome greeting + quick sample prompts ONLY when external text AI is explicitly consented
  useEffect(() => {
    setLocalizedPrompts(basePrompts);
    setLocalizedWelcomeText(null);
    if (
      !isOnline ||
      !hasabConfigured ||
      accessibility.language === "English" ||
      tutorConsent.textConsent !== "granted"
    ) {
      return;
    }

    const hasLocalizedStaticPrompts = Boolean(TUTOR_SAMPLE_PROMPTS[locale]?.[ageGroup]);
    const textsToTranslate = hasLocalizedStaticPrompts
      ? firstWelcomeText
        ? [firstWelcomeText]
        : []
      : firstWelcomeText
      ? [...basePrompts, firstWelcomeText]
      : basePrompts;

    if (textsToTranslate.length === 0) return;

    const controller = new AbortController();
    let cancelled = false;
    fetch("/api/hasab/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        texts: textsToTranslate,
        sourceLanguage: "English",
        targetLanguage: accessibility.language,
        cacheStatic: true,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { translations?: string[] } | null) => {
        if (cancelled || !data?.translations) return;
        if (hasLocalizedStaticPrompts) {
          if (firstWelcomeText && data.translations[0]) {
            setLocalizedWelcomeText(data.translations[0]);
          }
        } else {
          const promptCount = basePrompts.length;
          if (data.translations.length >= promptCount) {
            setLocalizedPrompts(data.translations.slice(0, promptCount));
          }
          if (firstWelcomeText && data.translations[promptCount]) {
            setLocalizedWelcomeText(data.translations[promptCount]);
          }
        }
      })
      .catch(() => {
        // Keep base prompts on translation failure
      });

    return () => {
      cancelled = true;
      controller.abort("cleanup");
    };
  }, [
    accessibility.language,
    ageGroup,
    basePrompts,
    firstWelcomeId,
    firstWelcomeText,
    hasabConfigured,
    isOnline,
    locale,
    tutorConsent.textConsent,
  ]);

  // Keep chat scrolled to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [tutorMessages.length, isTutorResponding]);

  // Stop active recording, STT upload, & playback on unmount
  useEffect(() => {
    return () => {
      stopSpeaking();
      sttAbortRef.current?.abort("unmount");
      sttAbortRef.current = null;
      recorderSessionRef.current?.cancel();
      recorderSessionRef.current = null;
    };
  }, []);

  const playMessageAudio = async (
    msgId: string,
    text: string,
    language?: SupportedLanguage
  ) => {
    if (speakingMsgId === msgId) {
      stopSpeaking();
      setSpeakingMsgId(null);
      return;
    }
    setSpeakingMsgId(msgId);
    await speakTutorText(text, {
      language: language ?? accessibility.language,
      isOnline,
      allowExternalTts: tutorConsent.textConsent === "granted",
      speakerName,
      onEnd: () => {
        setSpeakingMsgId((current) => (current === msgId ? null : current));
      },
    });
  };

  const dispatchMessage = async (text: string, shouldSpeakReply = false) => {
    const trimmed = text.trim();
    if (!trimmed || isTutorResponding) return;
    setVoiceNotice(null);
    const reply = await sendTutorMessage(trimmed, lessonContext || undefined);
    if (reply?.warning) {
      setVoiceNotice(reply.warning);
    }
    if (reply && shouldSpeakReply && accessibility.readAloudEnabled) {
      await playMessageAudio(reply.id, reply.text, reply.language);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || isTutorResponding) return;
    const text = draft;
    setDraft("");
    await dispatchMessage(text, false);
  };

  const handleCancelRecording = () => {
    sttAbortRef.current?.abort("cancelled");
    sttAbortRef.current = null;
    recorderSessionRef.current?.cancel();
    recorderSessionRef.current = null;
    setIsRecording(false);
    setVoiceNotice(null);
  };

  const startVoiceRecordingNow = async () => {
    try {
      stopSpeaking();
      setSpeakingMsgId(null);
      recorderSessionRef.current = await startWavRecording();
      setIsRecording(true);
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : "Microphone permission was denied. Please allow mic access or type below.";
      setVoiceNotice(msg);
    }
  };

  const handleMicToggle = async () => {
    setVoiceNotice(null);

    if (isRecording && recorderSessionRef.current) {
      if (tutorConsent.voiceConsent !== "granted") {
        handleCancelRecording();
        setConsentDialogKind("voice");
        return;
      }

      const session = recorderSessionRef.current;
      recorderSessionRef.current = null;
      setIsRecording(false);

      setIsTranscribing(true);
      const sttController = new AbortController();
      sttAbortRef.current = sttController;
      try {
        const { blob, durationMs, peakLevel } = await session.stop();
        if (sttController.signal.aborted) return;

        if (durationMs < 350) {
          setVoiceNotice(
            "Recording was too short. Click the mic, speak for at least 1 second, then click Stop & Send."
          );
          return;
        }
        if (peakLevel < 0.004) {
          setVoiceNotice(
            "No microphone sound was detected. Check that your microphone is unmuted and selected in browser permissions."
          );
          return;
        }

        const formData = new FormData();
        formData.append("audio", blob, "voice-query.wav");
        formData.append("language", accessibility.language);
        formData.append("explicitConsent", "true");

        const res = await fetch("/api/hasab/stt", {
          method: "POST",
          body: formData,
          signal: sttController.signal,
        });
        if (sttController.signal.aborted) return;
        const data = (await res.json()) as { text?: string; error?: string };

        if (!res.ok || !data.text) {
          setVoiceNotice(
            data.error || "Could not understand the recording. Please try speaking again."
          );
          return;
        }

        await dispatchMessage(data.text, autoSpeakReplies);
      } catch (err) {
        if (sttController.signal.aborted) return;
        setVoiceNotice(sanitizeExternalAiError(err));
      } finally {
        if (sttAbortRef.current === sttController) {
          sttAbortRef.current = null;
        }
        setIsTranscribing(false);
      }
      return;
    }

    if (!isOnline || !hasabConfigured) {
      setVoiceNotice(
        !isOnline
          ? "Voice input requires online mode. You can stay in local text mode below."
          : "External speech service is not configured—type your question below to use local knowledge mode."
      );
      return;
    }

    if (tutorConsent.voiceConsent !== "granted") {
      setConsentDialogKind("voice");
      return;
    }

    await startVoiceRecordingNow();
  };

  const latestMessage = tutorMessages[tutorMessages.length - 1];
  const showExternalOffer =
    Boolean(latestMessage?.unavailableNotice) &&
    tutorConsent.textConsent === "undecided" &&
    isOnline &&
    hasabConfigured &&
    accessibility.language !== "English";

  return (
    <div className="space-y-3">
      {/* Privacy Mode & Consent Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-muted/35 px-3 py-2 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
            {tutorConsent.textConsent === "granted" ? (
              <Sparkles className="h-3.5 w-3.5 text-secondary" />
            ) : (
              <Lock className="h-3.5 w-3.5 text-primary" />
            )}
            {tutorConsent.textConsent === "granted"
              ? "External Text AI: Enabled (Hasab AI)"
              : "Local Mode (On-device retrieval)"}
          </span>
          <span className="text-muted-foreground">
            • Voice upload:{" "}
            <strong>
              {tutorConsent.voiceConsent === "granted"
                ? "Allowed"
                : tutorConsent.voiceConsent === "declined"
                  ? "Declined"
                  : "Requires separate consent"}
            </strong>
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {tutorConsent.textConsent === "granted" ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={declineTutorTextConsent}
              className="h-7 px-2.5 text-[11px]"
            >
              Switch Back to Local
            </Button>
          ) : isOnline && hasabConfigured && accessibility.language !== "English" ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setConsentDialogKind("text")}
              className="h-7 px-2.5 text-[11px]"
            >
              <ShieldCheck className="h-3 w-3" />
              External Language Assist
            </Button>
          ) : null}
          {(tutorConsent.textConsent !== "undecided" ||
            tutorConsent.voiceConsent !== "undecided") && (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={resetTutorConsent}
              className="h-7 px-2 text-[11px] text-muted-foreground"
            >
              Reset Permissions
            </Button>
          )}
        </div>
      </div>
      {/* Slim Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <select
          aria-label={t("contextLabel")}
          value={lessonContext}
          onChange={(e) => setLessonContext(e.target.value)}
          className="rounded-xl border border-input bg-background px-3 py-1.5 text-xs font-medium w-full sm:w-auto sm:max-w-[230px]"
        >
          <option value="">
            {t("generalTopics")} ({cfg.label})
          </option>
          {profile.lessons.map((l) => (
            <option key={l.id} value={l.title}>
              {l.title}
            </option>
          ))}
        </select>

        <div className="flex flex-wrap items-center gap-2">
          <LanguageSelector variant="select" showIcon={false} />

          <Button
            type="button"
            variant={autoSpeakReplies ? "secondary" : "outline"}
            size="sm"
            onClick={() => {
              if (autoSpeakReplies) {
                stopSpeaking();
                setSpeakingMsgId(null);
              }
              setAutoSpeakReplies((v) => !v);
            }}
            title="Automatically read voice replies aloud"
          >
            {autoSpeakReplies ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            {autoSpeakReplies ? "Voice On" : "Voice Off"}
          </Button>
        </div>
      </div>

      {/* Clean Chat Area */}
      <div
        className={`overflow-y-auto space-y-3 rounded-2xl border border-border bg-muted/25 p-3 sm:p-4 ${
          compact ? "max-h-72" : "h-[300px] sm:h-[380px]"
        }`}
      >
        {tutorMessages.map((msg) => {
          const isSpeakingThis = speakingMsgId === msg.id;
          const displayText =
            msg.id.startsWith("tutor-welcome-") && localizedWelcomeText
              ? localizedWelcomeText
              : msg.text;
          const displayLang =
            msg.id.startsWith("tutor-welcome-") && localizedWelcomeText
              ? accessibility.language
              : msg.language;
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.sender === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed space-y-2 ${
                  msg.sender === "user"
                    ? "bg-primary text-primary-foreground"
                    : msg.unavailableNotice
                    ? "border border-eswas-coral/40 bg-eswas-coralTint/70 dark:border-accent/40 dark:bg-accent/15"
                    : "border border-border bg-card"
                }`}
              >
                {msg.unavailableNotice && (
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#9b311b] dark:text-[#ffb4a2]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    {t("verifiedSource")}
                  </div>
                )}

                <p className="whitespace-pre-line">{displayText}</p>

                {msg.sources && msg.sources.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.sources.map((src) => (
                      <Badge key={src.chunkId} variant="outline" className="text-[10px]">
                        <FileCheck2 className="h-2.5 w-2.5 text-secondary" />
                        {src.sourceDoc}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                <span>
                  {msg.sender === "tutor" ? profile.mascotName : profile.learnerFirstName}
                </span>
                {msg.sender === "tutor" &&
                  (msg.sourceMode === "Hasab AI Multilingual" ||
                    Boolean(msg.id.startsWith("tutor-welcome-") && localizedWelcomeText)) && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-secondary font-medium">
                      <Sparkles className="h-2.5 w-2.5" />
                      {displayLang ?? accessibility.language}
                    </span>
                  )}
                {msg.sender === "tutor" && (
                  <button
                    type="button"
                    onClick={() => playMessageAudio(msg.id, displayText, displayLang)}
                    className="inline-flex items-center gap-1 text-primary hover:underline"
                  >
                    {isSpeakingThis ? (
                      <>
                        <VolumeX className="h-3 w-3" /> Stop
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3 w-3" /> {tLearning("readAloud")}
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {(isTutorResponding || isTranscribing) && (
          <div className="flex items-start">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-2.5 text-xs text-muted-foreground">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-primary" />
              {isTranscribing
                ? `Listening in ${accessibility.language}...`
                : `${profile.mascotName} is preparing a ${accessibility.language} reply...`}
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {isRecording && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs">
          <span className="inline-flex items-center gap-2 font-medium text-destructive">
            <span className="h-2 w-2 rounded-full bg-destructive animate-pulse" />
            Recording in {accessibility.language}… Speak now, then click Stop &amp; Send.
          </span>
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={handleCancelRecording}
            >
              Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              variant="destructive"
              onClick={handleMicToggle}
            >
              <MicOff className="h-3.5 w-3.5" />
              Stop &amp; Send
            </Button>
          </div>
        </div>
      )}

      {voiceNotice && (
        <div className="flex items-start gap-2 rounded-xl border border-eswas-coral/40 bg-eswas-coralTint/60 dark:border-accent/40 dark:bg-accent/15 px-3 py-2 text-xs text-foreground">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#9b311b] dark:text-[#ffb4a2]" />
          <span>{voiceNotice}</span>
        </div>
      )}

      {showExternalOffer && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary/25 bg-primary/5 px-3 py-2.5 text-xs">
          <span className="text-foreground">
            No matching local card was found. You can optionally allow Hasab AI language assist or stay in local mode.
          </span>
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={declineTutorTextConsent}
              className="h-7 px-2.5 text-[11px]"
            >
              Stay Local
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => setConsentDialogKind("text")}
              className="h-7 px-2.5 text-[11px]"
            >
              Review External AI
            </Button>
          </div>
        </div>
      )}

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-1.5">
        {localizedPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={isTutorResponding || isTranscribing}
            onClick={() => dispatchMessage(prompt, false)}
            className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground hover:border-primary hover:text-primary transition-colors text-left disabled:opacity-50"
          >
            {prompt}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <Button
          type="button"
          variant={isRecording ? "destructive" : "outline"}
          onClick={handleMicToggle}
          disabled={isTutorResponding || isTranscribing}
          aria-label={isRecording ? "Stop recording" : t("voiceInput")}
          title={
            isRecording
              ? "Click to stop and send"
              : `${t("voiceInput")} (${accessibility.language})`
          }
        >
          {isRecording ? (
            <MicOff className="h-4 w-4 animate-pulse" />
          ) : (
            <Mic className="h-4 w-4" />
          )}
        </Button>

        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          disabled={isTutorResponding || isTranscribing}
          placeholder={
            isRecording
              ? `Recording in ${accessibility.language}... click Stop & Send`
              : t("placeholder")
          }
        />

        <Button
          type="submit"
          aria-label={t("send")}
          disabled={!draft.trim() || isTutorResponding || isTranscribing}
        >
          {isTutorResponding ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>
      </form>

      <p className="text-[11px] text-muted-foreground">
        Avoid entering real names, phone numbers, addresses, or sensitive personal disclosures. Conversations stay temporarily in memory for this session only.{" "}
        {hasabConfigured && isOnline && tutorConsent.textConsent === "granted"
          ? `Hasab AI translation enabled (${accessibility.language}).`
          : ragEngine.isLocalOfflineModelIntegrated
          ? "Local offline RAG active."
          : isOnline
          ? t("prototypeNotice")
          : "Local verified knowledge preview."}
      </p>

      <AiTutorConsentDialog
        open={consentDialogKind !== null}
        kind={consentDialogKind ?? "text"}
        onCancel={() => setConsentDialogKind(null)}
        onDecline={() => {
          const kind = consentDialogKind;
          setConsentDialogKind(null);
          if (kind === "voice") {
            declineTutorVoiceConsent();
          } else {
            declineTutorTextConsent();
          }
        }}
        onAllow={() => {
          const kind = consentDialogKind;
          setConsentDialogKind(null);
          if (kind === "voice") {
            grantTutorVoiceConsent();
            void startVoiceRecordingNow();
          } else {
            grantTutorTextConsent();
          }
        }}
      />
    </div>
  );
}
