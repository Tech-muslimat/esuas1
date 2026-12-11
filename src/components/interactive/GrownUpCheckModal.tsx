"use client";

import React, { useEffect, useState } from "react";
import { Calculator, RefreshCw, ShieldCheck } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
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

interface MathChallenge {
  prompt: string;
  answer: number;
}

function generateParentMathChallenge(): MathChallenge {
  const a = Math.floor(Math.random() * 6) + 6; // 6..11
  const b = Math.floor(Math.random() * 6) + 4; // 4..9
  const c = Math.floor(Math.random() * 15) + 5; // 5..19
  const useAdd = Math.random() >= 0.5;
  if (useAdd) {
    return {
      prompt: `${a} × ${b} + ${c} = ?`,
      answer: a * b + c,
    };
  }
  return {
    prompt: `${a} × ${b} − ${c} = ?`,
    answer: a * b - c,
  };
}

/**
 * Parent/guardian verification modal before leaving an active Child (5–10)
 * or Teen (11–18) session on a shared device.
 * Child logout/switch requires solving a parent-level math question so children
 * cannot accidentally access higher-age resources or pages.
 */
export function GrownUpCheckModal({
  open,
  targetLabel = "another space",
  onCancel,
  onVerified,
}: GrownUpCheckModalProps) {
  const { ageGroup, childSessionLocked, teenSessionLocked } = useSafeSteps();
  const [confirmed, setConfirmed] = useState(false);
  const [challenge, setChallenge] = useState<MathChallenge>(() =>
    generateParentMathChallenge()
  );
  const [mathAnswer, setMathAnswer] = useState("");
  const [mathError, setMathError] = useState("");

  useEffect(() => {
    if (open) {
      setConfirmed(false);
      setChallenge(generateParentMathChallenge());
      setMathAnswer("");
      setMathError("");
    }
  }, [open]);

  const isChildVerification = ageGroup === "child" || childSessionLocked;
  const isTeenOnly = !isChildVerification && teenSessionLocked;

  const title = isTeenOnly
    ? "18+ Adult Space Confirmation"
    : "Parent Verification Required";

  const description = isTeenOnly
    ? `You are currently in the Youth Space (Ages 11–18). "${targetLabel}" is designed for adults (18+) or educators. Your Youth progress stays isolated and no personal data is collected.`
    : `Child Space (Ages 5–10) is active. To log out or open "${targetLabel}", a parent or guardian must solve this quick math question.`;

  const stayLabel = isTeenOnly ? "Stay in Youth Space" : "Stay in Child Space";

  const refreshQuestion = () => {
    setChallenge(generateParentMathChallenge());
    setMathAnswer("");
    setMathError("");
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (isTeenOnly) {
      if (!confirmed) return;
      onVerified();
      return;
    }

    const parsed = Number(mathAnswer.trim());
    if (!mathAnswer.trim() || Number.isNaN(parsed)) {
      setMathError("Please enter a number.");
      return;
    }
    if (parsed !== challenge.answer) {
      setMathError("Incorrect answer. Please ask a parent or guardian to try again.");
      return;
    }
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
            {isTeenOnly ? (
              <ShieldCheck className="h-5 w-5" />
            ) : (
              <Calculator className="h-5 w-5" />
            )}
          </div>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleConfirm} className="space-y-4">
          {isTeenOnly ? (
            <label className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-3.5 text-xs sm:text-sm text-foreground cursor-pointer select-none">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
              />
              <span className="leading-snug">
                I confirm that I am 18+ (or a parent/educator) and want to open this adult space.
              </span>
            </label>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Solve to continue
                  </p>
                  <p className="font-display text-xl font-bold text-foreground mt-0.5">
                    {challenge.prompt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={refreshQuestion}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                  title="New math question"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  New
                </button>
              </div>

              <div>
                <label
                  htmlFor="parent-math-answer"
                  className="text-xs font-semibold block mb-1.5"
                >
                  Your Answer
                </label>
                <Input
                  id="parent-math-answer"
                  type="number"
                  inputMode="numeric"
                  value={mathAnswer}
                  onChange={(e) => {
                    setMathAnswer(e.target.value);
                    if (mathError) setMathError("");
                  }}
                  placeholder="Enter the answer"
                  autoFocus
                />
              </div>

              {mathError && (
                <p className="text-xs font-medium text-destructive">{mathError}</p>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button type="button" variant="outline" onClick={onCancel}>
              {stayLabel}
            </Button>
            <Button
              type="submit"
              disabled={isTeenOnly ? !confirmed : !mathAnswer.trim()}
            >
              Verify &amp; Continue
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
