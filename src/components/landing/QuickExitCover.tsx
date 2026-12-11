"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";

interface QuickExitContextValue {
  hiddenMode: boolean;
  activateQuickExit: () => void;
  restoreFromQuickExit: () => void;
}

const QUICK_EXIT_FOOD_URL = "https://www.bbcgoodfood.com/recipes";

const QuickExitContext = createContext<QuickExitContextValue | null>(null);

function useLocalQuickExitState(): QuickExitContextValue {
  const escCountRef = useRef(0);
  const escTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activateQuickExit = useCallback(() => {
    if (typeof window !== "undefined") {
      window.location.replace(QUICK_EXIT_FOOD_URL);
    }
  }, []);

  const restoreFromQuickExit = useCallback(() => {
    // Redirects externally on Quick Exit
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
    () => ({ hiddenMode: false, activateQuickExit, restoreFromQuickExit }),
    [activateQuickExit, restoreFromQuickExit]
  );
}

/**
 * Provides global Quick Exit state (including double-Escape shortcut) that
 * immediately redirects away to a neutral recipes page.
 */
export function QuickExitProvider({ children }: { children: React.ReactNode }) {
  const state = useLocalQuickExitState();

  return (
    <QuickExitContext.Provider value={state}>
      {children}
    </QuickExitContext.Provider>
  );
}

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
