"use client";

import React from "react";
import { Compass, Sparkles, Star, Sun, Trees, User } from "lucide-react";
import type { SpaceAvatarId } from "@/types/dashboard";
import { cn } from "@/lib/utils";

export const SPACE_AVATAR_OPTIONS: {
  id: Exclude<SpaceAvatarId, null>;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "sun", label: "Sun", Icon: Sun },
  { id: "star", label: "Star", Icon: Star },
  { id: "tree", label: "Tree", Icon: Trees },
  { id: "compass", label: "Compass", Icon: Compass },
  { id: "sparkles", label: "Spark", Icon: Sparkles },
];

export function SpaceAvatarBadge({
  avatarId,
  className,
}: {
  avatarId: SpaceAvatarId;
  className?: string;
}) {
  const matched = SPACE_AVATAR_OPTIONS.find((opt) => opt.id === avatarId);
  const Icon = matched?.Icon ?? User;
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-border bg-muted/50 text-primary",
        className
      )}
    >
      <Icon className="h-4 w-4" />
    </span>
  );
}

export function OptionalAvatarPicker({
  value,
  onChange,
}: {
  value: SpaceAvatarId;
  onChange: (next: SpaceAvatarId) => void;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium text-muted-foreground">
        Optional icon (not required, not a login)
      </p>
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => onChange(null)}
          className={cn(
            "rounded-xl border px-3 py-1.5 text-xs font-semibold transition",
            value === null
              ? "border-primary bg-primary/10 text-primary"
              : "border-border bg-background text-muted-foreground hover:text-foreground"
          )}
        >
          No icon
        </button>
        {SPACE_AVATAR_OPTIONS.map(({ id, label, Icon }) => {
          const selected = value === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition",
                selected
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-background text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
