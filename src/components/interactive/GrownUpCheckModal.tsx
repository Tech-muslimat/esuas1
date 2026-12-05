"use client";

import React, { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface GrownUpCheckModalProps {
  open: boolean;
  targetLabel?: string;
  onCancel: () => void;
  onVerified: () => void;
}

function generateChallenge() {
  const a = 14 + Math.floor(Math.random() * 18); // 14..31
  const b = 12 + Math.floor(Math.random() * 17); // 12..28
  return { a, b, answer: a + b };
}

/**
 * Lightweight zero-PII grown-up math verification shown only when leaving an
 * active Child Mode (5–10) session toward Youth/Adult/Admin spaces on a shared device.
 * Stores no personal data, passwords, or PINs.
 */
export function GrownUpCheckModal({
  open,
  targetLabel = "another space",
  onCancel,
  onVerified,
}: GrownUpCheckModalProps) {
  const [challenge, setChallenge] = useState(() => generateChallenge());
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (open) {
      setChallenge(generateChallenge());
      setInput("");
      setError(false);
    }
  }, [open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(input.trim()) === challenge.answer) {
      onVerified();
      return;
    }
    setError(true);
    setInput("");
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onCancel();
      }}
    >
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <DialogTitle>Grown-Up Check</DialogTitle>
          <DialogDescription>
            Child Mode (Ages 5–10) is active on this device. Solve this quick check to open{" "}
            <strong className="text-foreground">{targetLabel}</strong> — no password or personal
            data required.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="rounded-xl border border-border bg-muted/40 p-3.5 text-center">
            <p className="text-xs text-muted-foreground mb-1">What is:</p>
            <p className="font-display text-2xl font-bold tracking-wide text-foreground">
              {challenge.a} + {challenge.b} = ?
            </p>
          </div>

          <Input
            type="number"
            inputMode="numeric"
            autoFocus
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (error) setError(false);
            }}
            placeholder="Enter answer"
            className="text-center text-base"
          />

          {error && (
            <p className="text-xs font-medium text-destructive">
              That doesn&apos;t match. Please try again.
            </p>
          )}

          <div className="flex items-center justify-end gap-2">
            <Button type="button" variant="outline" onClick={onCancel}>
              Stay in Child Mode
            </Button>
            <Button type="submit" disabled={!input.trim()}>
              Continue
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
