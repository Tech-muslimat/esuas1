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
import { useSafeSteps } from "@/hooks/useSafeStepsStore";

interface QuickExitContextValue {
  hiddenMode: boolean;
  activateQuickExit: () => void;
  restoreFromQuickExit: () => void;
}

const QUICK_EXIT_FOOD_URL = "https://www.bbcgoodfood.com/recipes";

const QuickExitContext = createContext<QuickExitContextValue | null>(null);

function useLocalQuickExitState(): QuickExitContextValue {
  const { triggerQuickExit } = useSafeSteps();
  const [hiddenMode] = useState(false);
  const escCountRef = useRef(0);
  const escTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activateQuickExit = useCallback(() => {
    escCountRef.current = 0;
    if (escTimerRef.current) {
      clearTimeout(escTimerRef.current);
      escTimerRef.current = null;
    }
    triggerQuickExit();
  }, [triggerQuickExit]);

  const restoreFromQuickExit = useCallback(() => {
    // Quick Exit navigates immediately to the neutral destination without an in-place overlay.
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" &&
        !e.repeat &&
        !e.isComposing &&
        !e.ctrlKey &&
        !e.altKey &&
        !e.metaKey &&
        !e.shiftKey
      ) {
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
 * Provides global Quick Exit state (including the double-Escape shortcut) that
 * locks any unlocked vault, ends the active session, cancels pending requests,
 * clears temporary state, and immediately navigates to a neutral destination.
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
          ? "inline-flex h-9 w-9 min-h-[36px] min-w-[36px] touch-manipulation items-center justify-center rounded-xl border border-[#b3261e] bg-[#b3261e] text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300] shrink-0"
          : "inline-flex h-10 w-10 min-h-[40px] min-w-[40px] touch-manipulation items-center justify-center rounded-xl border border-[#b3261e] bg-[#b3261e] text-white transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f5a300] shrink-0"
      }
    >
      <X className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.5]" aria-hidden="true" />
    </button>
  );
}
