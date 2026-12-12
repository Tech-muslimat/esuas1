"use client";

import React from "react";
import { AlertTriangle, Mic, ShieldCheck } from "lucide-react";
import {
  TEXT_AI_CONSENT_DISCLOSURE,
  VOICE_AI_CONSENT_DISCLOSURE,
} from "@/lib/ai-tutor-privacy";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface AiTutorConsentDialogProps {
  open: boolean;
  kind: "text" | "voice";
  onDecline: () => void;
  onAllow: () => void;
  onCancel?: () => void;
}

export function AiTutorConsentDialog({
  open,
  kind,
  onDecline,
  onAllow,
  onCancel,
}: AiTutorConsentDialogProps) {
  const copy =
    kind === "voice" ? VOICE_AI_CONSENT_DISCLOSURE : TEXT_AI_CONSENT_DISCLOSURE;

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          (onCancel ?? onDecline)();
        }
      }}
    >
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            {kind === "voice" ? (
              <Mic className="h-5 w-5" />
            ) : (
              <ShieldCheck className="h-5 w-5" />
            )}
          </div>
          <DialogTitle>{copy.title}</DialogTitle>
          <DialogDescription>
            Provider: <strong>{copy.provider}</strong>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 text-xs sm:text-sm text-foreground">
          <div className="rounded-xl border border-border bg-muted/40 p-3 space-y-2">
            <p>
              <strong>What leaves this device:</strong> {copy.whatLeavesDevice}
            </p>
            <p>
              <strong>What is NOT sent:</strong> {copy.historyIncluded}
            </p>
            <p className="text-muted-foreground">
              <strong>Data retention &amp; recall:</strong> {copy.retentionNote}
            </p>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-eswas-coral/40 bg-eswas-coralTint/60 dark:border-accent/40 dark:bg-accent/15 p-3 text-xs">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[#9b311b] dark:text-[#ffb4a2]" />
            <span>{copy.safetyWarning}</span>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <Button type="button" variant="outline" onClick={onDecline}>
              {copy.declineOptionLabel}
            </Button>
            <Button type="button" onClick={onAllow}>
              {copy.acceptOptionLabel}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
