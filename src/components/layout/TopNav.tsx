"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Accessibility,
  Menu,
  ChevronDown,
  Settings,
  ArrowLeftRight,
  UserCheck,
  Home,
  BarChart3,
  ShieldAlert,
  LifeBuoy,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { AgeGroup } from "@/types/dashboard";
import { cn } from "@/lib/utils";
import { LanguageSelector } from "./LanguageSelector";
import { QuickExitButton } from "@/components/landing/QuickExitCover";
import { ExperienceSwitchDialog } from "@/components/interactive/ExperienceSwitchDialog";

export function TopNav() {
  const router = useRouter();
  const t = useTranslations("topnav");
  const tSidebar = useTranslations("sidebar");
  const tNav = useTranslations("nav");
  const {
    profile,
    ageGroup,
    setMobileMenuOpen,
    endSession,
  } = useSafeSteps();

  const [profileOpen, setProfileOpen] = useState(false);
  const [switchDialogTarget, setSwitchDialogTarget] = useState<string | null>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-[140px] flex-1">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex lg:hidden h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card"
            aria-label={t("openMenu")}
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="font-display text-base sm:text-xl font-bold tracking-tight truncate">
            {t("greetingPrefix")}, {profile.learnerFirstName}
          </h1>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">
          <LanguageSelector variant="select" showIcon={false} />

          <Link
            href="/accessibility"
            aria-label={t("accessibilityCenter")}
            title={t("accessibilityCenter")}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card hover:bg-muted"
          >
            <Accessibility className="h-4 w-4 text-primary" />
          </Link>

          <QuickExitButton compact />

          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-2.5 py-1.5 hover:bg-muted"
              aria-label={t("openProfile")}
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                {profile.avatarInitials}
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-11 z-40 w-64 rounded-2xl border border-border bg-card p-3 shadow-xl space-y-2.5">
                <div className="border-b border-border/70 pb-2">
                  <p className="text-sm font-semibold">{profile.displayName}</p>
                  <p className="text-xs text-muted-foreground">
                    {AGE_CONFIGS[ageGroup].label} ({AGE_CONFIGS[ageGroup].ageRange})
                  </p>
                </div>

                {ageGroup === "adult" && (
                  <div className="grid grid-cols-3 gap-1">
                    {(["child", "teen", "adult"] as AgeGroup[]).map((group) => (
                      <button
                        key={group}
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          if (group !== ageGroup) {
                            setSwitchDialogTarget(`${AGE_CONFIGS[group].label} (${AGE_CONFIGS[group].ageRange})`);
                          }
                        }}
                        className={cn(
                          "rounded-lg border py-1.5 text-xs font-medium",
                          ageGroup === group
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border text-muted-foreground hover:bg-muted"
                        )}
                      >
                        {AGE_CONFIGS[group].label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="space-y-1 border-t border-border/70 pt-2">
                  {ageGroup === "adult" && (
                    <>
                      <Link
                        href="/parent-educator"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs hover:bg-muted"
                      >
                        <UserCheck className="h-3.5 w-3.5 text-primary" /> {tNav("parentView")}
                      </Link>
                      <Link
                        href="/admin"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs hover:bg-muted"
                      >
                        <BarChart3 className="h-3.5 w-3.5 text-primary" /> {tSidebar("admin")}
                      </Link>
                      <Link
                        href="/moderator"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs hover:bg-muted"
                      >
                        <ShieldAlert className="h-3.5 w-3.5 text-secondary" /> {tSidebar("moderator")}
                      </Link>
                    </>
                  )}
                  <Link
                    href="/help-support"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs hover:bg-muted"
                  >
                    <LifeBuoy className="h-3.5 w-3.5 text-secondary" /> {tSidebar("helpSupport")}
                  </Link>
                  <Link
                    href="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs hover:bg-muted"
                  >
                    <Settings className="h-3.5 w-3.5" /> {tSidebar("settings")}
                  </Link>
                  <Link
                    href="/"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs hover:bg-muted"
                  >
                    <Home className="h-3.5 w-3.5" /> Home Page
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      if (ageGroup === "child") {
                        setGrownUpCheckOpen(true);
                        return;
                      }
                      logout();
                      router.push("/yourspace");
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5" /> {t("switchProfile")}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <GrownUpCheckModal
        open={grownUpCheckOpen}
        targetLabel="switch learning profiles"
        onCancel={() => setGrownUpCheckOpen(false)}
        onVerified={() => {
          setGrownUpCheckOpen(false);
          unlockChildSession();
          logout();
          router.push("/yourspace");
        }}
      />
    </header>
  );
}
