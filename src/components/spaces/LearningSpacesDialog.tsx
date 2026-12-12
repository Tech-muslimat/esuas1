"use client";

import React, { useMemo, useState } from "react";
import { Bookmark, Info, Plus, Trash2, UserCheck } from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { filterSpacesForCurrentPath } from "@/lib/learning-spaces-runtime";
import type { ChildLearningPath, SpaceAvatarId } from "@/types/dashboard";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { OptionalAvatarPicker, SpaceAvatarBadge } from "./SpaceAvatarBadge";

export function LearningSpacesControl({
  scopedChildPath,
}: {
  scopedChildPath?: ChildLearningPath | null;
}) {
  const {
    ageGroup,
    childPath,
    learningSpaces,
    activeSpace,
    createLearningSpace,
    selectLearningSpace,
    selectChildPath,
    continueAsGuest,
    deleteLearningSpace,
  } = useSafeSteps();

  const [open, setOpen] = useState(false);
  const [newAvatarId, setNewAvatarId] = useState<SpaceAvatarId>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const effectiveChildPath = scopedChildPath ?? childPath;
  const requiresExplicitChildPath =
    ageGroup === "child" && effectiveChildPath !== "girls" && effectiveChildPath !== "boys";

  const scopedSpaces = useMemo(
    () =>
      filterSpacesForCurrentPath(learningSpaces, {
        ageGroup,
        childPath: effectiveChildPath,
      }),
    [ageGroup, effectiveChildPath, learningSpaces]
  );

  if (ageGroup !== "child" && ageGroup !== "teen") return null;

  const handleCreate = async () => {
    setBusy(true);
    try {
      await createLearningSpace({
        avatarId: newAvatarId,
        captureGuestProgress: !activeSpace,
      });
      setNewAvatarId(null);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    setBusy(true);
    try {
      await deleteLearningSpace(id);
      setConfirmDeleteId(null);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-card px-4 py-2.5 text-xs shadow-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          {activeSpace ? (
            <SpaceAvatarBadge avatarId={activeSpace.avatarId} className="h-7 w-7" />
          ) : (
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
              <Bookmark className="h-3.5 w-3.5" />
            </span>
          )}
          <div className="min-w-0">
            <p className="font-semibold text-foreground truncate">
              {ageGroup === "child"
                ? activeSpace
                  ? `My Star Folder: ${activeSpace.label}`
                  : "Free Play Mode ⭐"
                : activeSpace
                  ? `Local Space: ${activeSpace.label}`
                  : "Guest Mode (progress not saved after this visit)"}
            </p>
            <p className="text-[11px] text-muted-foreground truncate">
              {ageGroup === "child"
                ? activeSpace
                  ? "Your stars and storybooks stay saved here!"
                  : "Save your stars in a folder anytime."
                : activeSpace
                  ? "Saved on this device only — not an online account."
                  : "Learning anonymously without an account or profile."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {activeSpace && (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="h-8 text-xs"
              onClick={continueAsGuest}
            >
              {ageGroup === "child" ? "Free Play" : "Continue as guest"}
            </Button>
          )}
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-8 text-xs"
            onClick={() => {
              setConfirmDeleteId(null);
              setOpen(true);
            }}
          >
            {ageGroup === "child"
              ? `My Star Folders (${scopedSpaces.length})`
              : `Local Learning Spaces (${scopedSpaces.length})`}
          </Button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Optional Local Learning Spaces</DialogTitle>
            <DialogDescription>
              Save and resume lesson progress on this device without creating an account, nickname,
              or password.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 text-xs sm:text-sm">
            {/* Transparency Banner */}
            <div className="rounded-xl border border-border bg-muted/40 p-3 text-xs text-muted-foreground space-y-1">
              <p className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                <Info className="h-3.5 w-3.5 text-secondary shrink-0" />
                How local spaces work
              </p>
              <ul className="list-disc pl-4 space-y-0.5">
                <li>Stored only in this browser on this device — this is not an online account.</li>
                <li>Not encrypted: other people using this same browser or device may see it.</li>
                <li>May be lost if browser data is cleared or the device is lost.</li>
              </ul>
            </div>

            {/* Existing Spaces */}
            {requiresExplicitChildPath ? (
              <div className="rounded-xl border border-primary/25 bg-primary/5 p-4 space-y-3">
                <p className="font-bold text-foreground">
                  Choose Girls&apos; or Boys&apos; Learning Path First
                </p>
                <p className="text-xs text-muted-foreground">
                  Girls&apos; and Boys&apos; saved spaces are kept strictly separated on this device.
                  Select your learning path below to view, resume, or create spaces for that path.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => selectChildPath("girls")}
                  >
                    Girls&apos; Learning Path
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={() => selectChildPath("boys")}
                  >
                    Boys&apos; Learning Path
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Saved Spaces for This Path ({scopedSpaces.length})
                    </p>
                    <Button
                      type="button"
                      size="sm"
                      variant={activeSpace === null ? "secondary" : "outline"}
                      onClick={() => {
                        continueAsGuest();
                        setOpen(false);
                      }}
                    >
                      Continue as guest
                    </Button>
                  </div>

                  {scopedSpaces.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
                      No local spaces saved for this learning path yet. You can continue as a guest or
                      create an optional space below.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {scopedSpaces.map((space) => {
                        const isActive = activeSpace?.id === space.id;
                        const confirming = confirmDeleteId === space.id;
                        return (
                          <div
                            key={space.id}
                            className={`rounded-xl border p-3 space-y-2 ${
                              isActive ? "border-primary bg-primary/5" : "border-border bg-card"
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <SpaceAvatarBadge avatarId={space.avatarId} />
                                <div className="min-w-0">
                                  <p className="text-sm font-bold text-foreground truncate">
                                    {space.label}
                                  </p>
                                  <p className="text-[11px] text-muted-foreground">
                                    {space.completedLessonIds.length} completed · {space.xpTotal} XP ·
                                    Updated {new Date(space.updatedAt).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5">
                                {isActive ? (
                                  <span className="inline-flex items-center gap-1 rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                                    <UserCheck className="h-3.5 w-3.5" /> Active
                                  </span>
                                ) : (
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() => {
                                      if (selectLearningSpace(space.id)) {
                                        setOpen(false);
                                      }
                                    }}
                                  >
                                    Resume
                                  </Button>
                                )}
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="ghost"
                                  aria-label={`Delete ${space.label}`}
                                  onClick={() => setConfirmDeleteId(space.id)}
                                  className="text-destructive hover:bg-destructive/10"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>

                            {confirming && (
                              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs">
                                <span className="font-medium text-destructive">
                                  Delete {space.label} and all its saved progress?
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setConfirmDeleteId(null)}
                                  >
                                    Cancel
                                  </Button>
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="destructive"
                                    disabled={busy}
                                    onClick={() => void handleDelete(space.id)}
                                  >
                                    Delete space
                                  </Button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Create New Anonymous Space */}
                <div className="rounded-xl border border-border bg-card p-3.5 space-y-3">
                  <p className="text-xs font-bold text-foreground">Create a New Local Space</p>
                  <OptionalAvatarPicker value={newAvatarId} onChange={setNewAvatarId} />
                  <Button
                    type="button"
                    size="sm"
                    disabled={busy}
                    onClick={() => void handleCreate()}
                  >
                    <Plus className="h-4 w-4" />
                    {busy ? "Creating..." : "Create Optional Local Space"}
                  </Button>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
