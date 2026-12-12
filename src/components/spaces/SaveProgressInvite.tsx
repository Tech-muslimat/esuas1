"use client";

import React, { useState } from "react";
import { BookmarkCheck, CheckCircle2, Info } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import type { SpaceAvatarId } from "@/types/dashboard";
import { Button } from "@/components/ui/button";
import { OptionalAvatarPicker } from "./SpaceAvatarBadge";

export function SaveProgressInvite() {
  const {
    ageGroup,
    childPath,
    activeSpace,
    hasCompletedLessonInSession,
    saveInviteDismissed,
    dismissSaveInvite,
    selectChildPath,
    createLearningSpace,
  } = useSafeSteps();

  const [avatarId, setAvatarId] = useState<SpaceAvatarId>(null);
  const [saving, setSaving] = useState(false);
  const [savedLabel, setSavedLabel] = useState<string | null>(null);

  if (ageGroup !== "child" && ageGroup !== "teen") return null;

  if (savedLabel) {
    return (
      <div className="rounded-2xl border border-secondary/35 bg-eswas-tealTint/40 p-4 text-left space-y-1.5">
        <p className="inline-flex items-center gap-2 text-sm font-bold text-secondary">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Progress saved locally in {savedLabel}
        </p>
        <p className="text-xs text-muted-foreground">
          Stored only on this browser and device. You can switch back to Guest Mode or delete this
          space anytime.
        </p>
      </div>
    );
  }

  if (activeSpace || !hasCompletedLessonInSession || saveInviteDismissed) {
    return null;
  }

  const needsChildPath =
    ageGroup === "child" && childPath !== "girls" && childPath !== "boys";

  const handleSave = async () => {
    setSaving(true);
    try {
      const created = await createLearningSpace({
        avatarId,
        captureGuestProgress: true,
      });
      if (created) {
        setSavedLabel(created.label);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-primary/25 bg-card p-4 sm:p-5 text-left space-y-3.5 shadow-soft">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <BookmarkCheck className="h-4.5 w-4.5" />
        </span>
        <div className="space-y-1">
          <p className="text-sm font-bold text-foreground">
            Want to save your progress on this device? (Optional)
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {ageGroup === "child"
              ? "You finished a story! Saving is optional — you can keep learning as a guest, or save your stars and completed stories in a local space on this device."
              : "You completed a lesson! Creating a local learning space is completely optional. You can continue as a guest anytime with no account or personal details."}
          </p>
        </div>
      </div>

      {needsChildPath ? (
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 space-y-2.5">
          <p className="text-xs font-semibold text-foreground">
            First choose whether to save under Girls&apos; or Boys&apos; Learning Path:
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => selectChildPath("girls")}
            >
              Girls&apos; Learning Path
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => selectChildPath("boys")}
            >
              Boys&apos; Learning Path
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={dismissSaveInvite}>
              Continue as guest
            </Button>
          </div>
        </div>
      ) : (
        <>
          <OptionalAvatarPicker value={avatarId} onChange={setAvatarId} />

          <div className="rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-[11px] text-muted-foreground space-y-1">
            <p className="inline-flex items-center gap-1.5 font-semibold text-foreground">
              <Info className="h-3.5 w-3.5 text-secondary shrink-0" />
              Device-only storage notice
            </p>
            <p>
              Saved spaces stay only in this browser on this device (not an online account and not
              encrypted). Anyone using this same browser/device may see them, and clearing browser data
              removes them. Reflections and chat messages are never saved in spaces.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <Button type="button" variant="outline" size="sm" onClick={dismissSaveInvite}>
              Continue as guest
            </Button>
            <Button type="button" size="sm" disabled={saving} onClick={() => void handleSave()}>
              {saving ? "Saving..." : "Save progress on this device"}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
