"use client";

import React from "react";
import Link from "next/link";
import { Moon, Sun, Wifi, WifiOff, RotateCcw, Accessibility, ArrowRight, Download, CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { AGE_CONFIGS } from "@/lib/age-config";
import { AgeGroup } from "@/types/dashboard";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { usePwaInstall } from "@/components/layout/PwaInstallBanner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const tSupport = useTranslations("support");
  const tCommon = useTranslations("common");
  const {
    ageGroup,
    setAgeGroup,
    profile,
    isDark,
    toggleTheme,
    isOnline,
    toggleOnlineMode,
    resetCurrentAgeDemoData,
  } = useSafeSteps();
  const { canInstall, isInstalled, isIosSafari, triggerInstall } = usePwaInstall();

  return (
    <div className="max-w-3xl space-y-6 pb-8">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight">{tSupport("settingsTitle")}</h2>
        <p className="text-sm text-muted-foreground mt-0.5">
          {tSupport("settingsSubtitle")}
        </p>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{tCommon("languageLabel")}</CardTitle>
        </CardHeader>
        <CardContent>
          <LanguageSelector variant="cards" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Active Age Profile ({profile.displayName})</CardTitle>
          <CardDescription>
            Progress, tutor chats, and reflections stay strictly isolated per age group.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          {(["child", "teen", "adult"] as AgeGroup[]).map((group) => {
            const cfg = AGE_CONFIGS[group];
            const active = ageGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setAgeGroup(group)}
                className={`rounded-xl border p-3.5 text-left transition-all ${
                  active
                    ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                    : "border-border hover:bg-muted"
                }`}
              >
                <p className="font-display font-semibold text-sm">{cfg.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{cfg.ageRange}</p>
              </button>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="divide-y divide-border/70 p-0">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              {isDark ? (
                <Moon className="h-4 w-4 text-primary" />
              ) : (
                <Sun className="h-4 w-4 text-eswas-coral" />
              )}
              <div>
                <p className="text-sm font-semibold">Dark Mode</p>
                <p className="text-xs text-muted-foreground">Deep plum evening theme</p>
              </div>
            </div>
            <Switch checked={isDark} onCheckedChange={toggleTheme} />
          </div>

          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              {isOnline ? (
                <Wifi className="h-4 w-4 text-secondary" />
              ) : (
                <WifiOff className="h-4 w-4 text-eswas-coral" />
              )}
              <div>
                <p className="text-sm font-semibold">Offline-First Simulation</p>
                <p className="text-xs text-muted-foreground">
                  Preview cached lessons &amp; local RAG knowledge
                </p>
              </div>
            </div>
            <Switch checked={!isOnline} onCheckedChange={toggleOnlineMode} />
          </div>

          <Link
            href="/accessibility"
            className="flex items-center justify-between gap-3 p-4 hover:bg-muted/40 transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Accessibility className="h-4 w-4 text-primary shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold">Accessibility &amp; Languages</p>
                <p className="text-xs text-muted-foreground">
                  Font size, high contrast, read-aloud &amp; 5 languages
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
          </Link>

          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="flex items-center gap-3 min-w-0">
              {isInstalled ? (
                <CheckCircle2 className="h-4 w-4 text-secondary shrink-0" />
              ) : (
                <Download className="h-4 w-4 text-primary shrink-0" />
              )}
              <div className="min-w-0">
                <p className="text-sm font-semibold">Offline App (PWA)</p>
                <p className="text-xs text-muted-foreground">
                  {isInstalled
                    ? "Installed on your device for offline access"
                    : isIosSafari
                    ? "In Safari, tap Share → Add to Home Screen"
                    : canInstall
                    ? "Install on your phone or desktop for fast offline access"
                    : "Cached automatically for offline story reading after first visit"}
                </p>
              </div>
            </div>
            {canInstall && !isInstalled && (
              <Button size="sm" variant="secondary" onClick={() => void triggerInstall()}>
                <Download className="h-3.5 w-3.5" /> Install
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button variant="outline" size="sm" onClick={resetCurrentAgeDemoData}>
          <RotateCcw className="h-3.5 w-3.5" />
          Reset {AGE_CONFIGS[ageGroup].label} Demo Data
        </Button>
      </div>
    </div>
  );
}
