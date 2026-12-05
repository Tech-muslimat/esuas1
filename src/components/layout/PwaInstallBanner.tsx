"use client";

import React, { useEffect, useState } from "react";
import { Download, Share, Smartphone, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "eswas_pwa_install_dismissed_v1";

let deferredPromptGlobal: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

export function usePwaInstall() {
  const [canInstall, setCanInstall] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIosSafari, setIsIosSafari] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((window.navigator as unknown as { standalone?: boolean }).standalone);
    setIsInstalled(standalone);

    const ua = window.navigator.userAgent;
    const ios =
      /iPad|iPhone|iPod/.test(ua) &&
      !(window as unknown as { MSStream?: unknown }).MSStream;
    const safari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    setIsIosSafari(ios && safari && !standalone);

    const syncPrompt = () => {
      setCanInstall(Boolean(deferredPromptGlobal));
    };
    syncPrompt();
    listeners.add(syncPrompt);

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      deferredPromptGlobal = e as BeforeInstallPromptEvent;
      notifyListeners();
    };

    const onAppInstalled = () => {
      deferredPromptGlobal = null;
      setIsInstalled(true);
      notifyListeners();
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);

    return () => {
      listeners.delete(syncPrompt);
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  const triggerInstall = async (): Promise<boolean> => {
    if (!deferredPromptGlobal) return false;
    await deferredPromptGlobal.prompt();
    const choice = await deferredPromptGlobal.userChoice;
    if (choice.outcome === "accepted") {
      deferredPromptGlobal = null;
      notifyListeners();
      return true;
    }
    return false;
  };

  return { canInstall, isInstalled, isIosSafari, triggerInstall };
}

export function PwaInstallBanner() {
  const { canInstall, isInstalled, isIosSafari, triggerInstall } = usePwaInstall();
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      setDismissed(localStorage.getItem(DISMISS_KEY) === "1");
    } catch {
      setDismissed(false);
    }
  }, []);

  if (dismissed || isInstalled || (!canInstall && !isIosSafari)) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div
      role="region"
      aria-label="Install app"
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:bottom-4 sm:w-[360px] z-30 rounded-2xl border border-border bg-card/95 backdrop-blur-md p-3.5 shadow-xl"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Smartphone className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1 space-y-1.5">
          <p className="text-xs font-bold text-foreground">
            Install እሷስ for Offline Use
          </p>
          {canInstall ? (
            <>
              <p className="text-[11px] text-muted-foreground leading-snug">
                Add እሷስ to your home screen for fast, offline-ready access to lessons and help centers.
              </p>
              <div className="flex items-center gap-2 pt-0.5">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => void triggerInstall()}
                  className="h-7 px-3 text-xs"
                >
                  <Download className="h-3 w-3" /> Install App
                </Button>
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="text-[11px] text-muted-foreground hover:text-foreground"
                >
                  Not now
                </button>
              </div>
            </>
          ) : (
            <p className="text-[11px] text-muted-foreground leading-snug">
              Tap <Share className="inline h-3 w-3 mx-0.5 text-primary" />{" "}
              <strong>Share</strong> then <strong>Add to Home Screen</strong> for offline access.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss install prompt"
          className="rounded-lg p-1 text-muted-foreground hover:bg-muted"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
