"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeftRight, ShieldCheck } from "lucide-react";
import type { SwitchConfirmationKind } from "@/lib/age-access";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ExperienceSwitchDialogProps {
  open: boolean;
  kind: Exclude<SwitchConfirmationKind, "none">;
  targetLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

/**
 * Zero-PII confirmation modal for switching experiences/paths/tracks.
 * Does not collect passwords, PINs, or identity details.
 */
export function ExperienceSwitchDialog({
  open,
  kind,
  targetLabel,
  onCancel,
  onConfirm,
}: ExperienceSwitchDialogProps) {
  const [adultDeclared, setAdultDeclared] = useState(false);

  useEffect(() => {
    if (open) {
      setAdultDeclared(false);
    }
  }, [open]);

  const isAdultDeclaration = kind === "adult-18-declaration";

  const title = isAdultDeclaration
    ? "18+ Adult Experience Confirmation"
    : "Switch Learning Experience?";

  const description = isAdultDeclaration
    ? `Opening "${targetLabel}" leaves your Youth (11–18) session. Switching ends the current session, clears temporary AI companion messages, and locks any open vault while keeping saved spaces on this device.`
    : `Switching to "${targetLabel}" will end your current session, lock any open Private Vault, clear temporary AI companion chats, and return to the neutral entry screen. Any saved learning space or Private Vault remains stored on this device.`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAdultDeclaration && !adultDeclared) return;
    onConfirm();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onCancel();
      }}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            {isAdultDeclaration ? (
              <ShieldCheck className="h-5 w-5" />
            ) : (
              <ArrowLeftRight className="h-5 w-5" />
            )}
          </div>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isAdultDeclaration && (
            <label className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-3.5 text-xs sm:text-sm text-foreground cursor-pointer select-none">
              <input
                type="checkbox"
                checked={adultDeclared}
                onChange={(e) => setAdultDeclared(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
              />
              <span className="leading-snug">
                I declare that I am 18 years or older (or a parent/educator) and want to continue.
              </span>
            </label>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button type="button" variant="outline" onClick={onCancel}>
              Stay Here
            </Button>
            <Button type="submit" disabled={isAdultDeclaration && !adultDeclared}>
              {isAdultDeclaration ? "Confirm 18+ & Continue" : "End Session & Switch"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
