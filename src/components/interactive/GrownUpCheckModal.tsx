"use client";

import React, { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface GrownUpCheckModalProps {
  open: boolean;
  targetLabel?: string;
  onCancel: () => void;
  onVerified: () => void;
}

/**
 * Zero-PII age-boundary confirmation shown before leaving an active Child (5–10)
 * or Teen (11–18) session to enter an older or Adult (18+) space on a shared device.
 * Stores no personal data, passwords, or PINs.
 */
export function GrownUpCheckModal({
  open,
  targetLabel = "another space",
  onCancel,
  onVerified,
}: GrownUpCheckModalProps) {
  const { ageGroup, childSessionLocked, teenSessionLocked } = useSafeSteps();
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (open) {
      setConfirmed(false);
    }
  }, [open]);

  const isTeenOnly = !childSessionLocked && (teenSessionLocked || ageGroup === "teen");

  const title = isTeenOnly
    ? "18+ Adult Space Confirmation"
    : "Switch Out of Child Space?";

  const description = isTeenOnly
    ? `You are currently in the Youth Space (Ages 11–18). "${targetLabel}" is designed for adults (18+) or educators. Your Youth progress stays isolated and no personal data is collected.`
    : `Child Space (Ages 5–10) is currently active on this device. Please confirm an adult or parent is switching to "${targetLabel}".`;

  const checkboxText = isTeenOnly
    ? "I confirm that I am 18+ (or a parent/educator) and want to open this adult space."
    : "I confirm that a parent, guardian, or adult (18+) is making this switch.";

  const stayLabel = isTeenOnly ? "Stay in Youth Space" : "Stay in Child Space";

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmed) return;
    onVerified();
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
            <ShieldCheck className="h-5 w-5" />
          </div>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleConfirm} className="space-y-4">
          <label className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-3.5 text-xs sm:text-sm text-foreground cursor-pointer select-none">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
            />
            <span className="leading-snug">{checkboxText}</span>
          </label>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button type="button" variant="outline" onClick={onCancel}>
              {stayLabel}
            </Button>
            <Button type="submit" disabled={!confirmed}>
              Continue
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
