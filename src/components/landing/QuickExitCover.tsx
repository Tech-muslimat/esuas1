"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";

interface QuickExitContextValue {
  hiddenMode: boolean;
  activateQuickExit: () => void;
  restoreFromQuickExit: () => void;
}

const QuickExitContext = createContext<QuickExitContextValue | null>(null);

function useLocalQuickExitState(): QuickExitContextValue {
  const [hiddenMode, setHiddenMode] = useState(false);
  const escCountRef = useRef(0);
  const escTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevTitleRef = useRef<string>("እሷስ – Learn. Stay safe. Get help.");

  const activateQuickExit = useCallback(() => {
    if (typeof document !== "undefined") {
      prevTitleRef.current = document.title;
      document.title = "Recipes";
    }
    setHiddenMode(true);
  }, []);

  const restoreFromQuickExit = useCallback(() => {
    if (typeof document !== "undefined") {
      document.title = prevTitleRef.current || "እሷስ – Learn. Stay safe. Get help.";
    }
    setHiddenMode(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        escCountRef.current += 1;
        if (escTimerRef.current) clearTimeout(escTimerRef.current);
        escTimerRef.current = setTimeout(() => {
          escCountRef.current = 0;
        }, 800);
        if (escCountRef.current >= 2) {
          escCountRef.current = 0;
          activateQuickExit();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (escTimerRef.current) clearTimeout(escTimerRef.current);
    };
  }, [activateQuickExit]);

  return useMemo(
    () => ({ hiddenMode, activateQuickExit, restoreFromQuickExit }),
    [hiddenMode, activateQuickExit, restoreFromQuickExit]
  );
}

/**
 * Provides global Quick Exit state (including double-Escape shortcut) and renders
 * the decoy cover overlay across every page in the application.
 */
export function QuickExitProvider({ children }: { children: React.ReactNode }) {
  const state = useLocalQuickExitState();

  return (
    <QuickExitContext.Provider value={state}>
      {children}
      <QuickExitOverlay
        visible={state.hiddenMode}
        onRestore={state.restoreFromQuickExit}
      />
    </QuickExitContext.Provider>
  );
}

/**
 * Shared Quick Exit trigger + decoy cover ("Injera and Shiro: Weekend Recipes")
 * matching the landing page safety specification, including double-Escape shortcut.
 */
export function useQuickExit(): QuickExitContextValue {
  const ctx = useContext(QuickExitContext);
  if (!ctx) {
    throw new Error("useQuickExit must be used inside QuickExitProvider");
  }
  return ctx;
}

export function QuickExitButton({
  onClick,
  compact = false,
}: {
  onClick?: () => void;
  compact?: boolean;
}) {
  const t = useTranslations("common");
  const { activateQuickExit } = useQuickExit();
  const handleClick = onClick ?? activateQuickExit;

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={t("quickExit")}
      title={`${t("quickExit")} (Esc × 2)`}
      className={
        compact
          ? "inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#b3261e] bg-[#b3261e] text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300] shrink-0"
          : "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#b3261e] bg-[#b3261e] text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300] shrink-0"
      }
    >
      <X className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.5]" aria-hidden="true" />
    </button>
  );
}

export function QuickExitOverlay({
  visible,
  onRestore,
}: {
  visible: boolean;
  onRestore: () => void;
}) {
  const t = useTranslations("common");
  if (!visible) return null;

  return (
    <div
      id="cover"
      role="dialog"
      aria-label={t("quickExitTitle")}
      className="fixed inset-0 z-[999] overflow-auto bg-white p-6 font-serif text-[#222]"
    >
      <div className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-3xl font-bold">{t("quickExitTitle")}</h1>
        <p className="text-base leading-relaxed">{t("quickExitRecipe")}</p>
        <p className="text-sm">
          <button
            type="button"
            onClick={onRestore}
            className="text-[#7a2e7e] underline hover:opacity-80"
          >
            {t("quickExitReturn")}
          </button>
        </p>
      </div>
    </div>
  );
}
