"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import logoImg from "@assets/logo.png";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { Sidebar } from "./Sidebar";
import { TopNav } from "./TopNav";
import { LanguageSelector } from "./LanguageSelector";
import { QuickExitButton, QuickExitProvider } from "@/components/landing/QuickExitCover";
import { PwaInstallBanner } from "@/components/layout/PwaInstallBanner";
import { isRouteAllowedForAge } from "@/lib/age-access";
import { NEUTRAL_EXIT_PATH } from "@/lib/quick-exit";
import { ACTIVE_SESSION_STORAGE_KEY } from "@/lib/session-manager";

const GENERAL_SAFETY_PREFIXES = ["/help-support", "/rights-laws", "/accessibility"];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    hasHydrated,
    sessionActive,
    ageGroup,
    childSessionLocked,
    teenSessionLocked,
    vaultUnlocked,
    lockVault,
  } = useSafeSteps();

  const normalizedPath =
    pathname === "/" ? "/" : pathname?.replace(/\/+$/, "") ?? "";
  const isNeutralExitRoute = normalizedPath === "/recipes";
  const isPublicRoute =
    normalizedPath === "/" ||
    normalizedPath === "/login" ||
    normalizedPath === "/yourspace" ||
    normalizedPath === "/register";
  const isGeneralSafetyRoute = GENERAL_SAFETY_PREFIXES.some(
    (prefix) => normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`)
  );
  const isAdminRoute =
    normalizedPath === "/admin" || normalizedPath.startsWith("/admin/");
  const needsActiveSessionRedirect =
    hasHydrated &&
    !sessionActive &&
    !isNeutralExitRoute &&
    !isPublicRoute &&
    !isGeneralSafetyRoute &&
    !isAdminRoute;
  const isAdminRestricted =
    hasHydrated && sessionActive && isAdminRoute && (childSessionLocked || teenSessionLocked);
  const isAgeRestricted =
    (hasHydrated &&
      sessionActive &&
      !isNeutralExitRoute &&
      !isPublicRoute &&
      !isAdminRoute &&
      !isRouteAllowedForAge(ageGroup, normalizedPath)) ||
    isAdminRestricted;

  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    // Prevent stale service-worker caches from serving old routes during local dev.
    if (process.env.NODE_ENV !== "production") {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister())))
        .catch(() => undefined);
      if ("caches" in window) {
        caches
          .keys()
          .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
          .catch(() => undefined);
      }
      return;
    }

    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!hasHydrated) return;
    if (needsActiveSessionRedirect) {
      router.replace("/");
      return;
    }
    if (isAgeRestricted) {
      router.replace("/dashboard");
      return;
    }
    if (vaultUnlocked && normalizedPath !== "/learning-path" && normalizedPath !== "/dashboard") {
      lockVault();
    }
  }, [
    hasHydrated,
    isAdminRoute,
    isAgeRestricted,
    isNeutralExitRoute,
    isPublicRoute,
    lockVault,
    needsActiveSessionRedirect,
    normalizedPath,
    router,
    vaultUnlocked,
  ]);

  // Prevent browser back/forward cache (bfcache) from showing an exited session page
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (isNeutralExitRoute || isPublicRoute || isGeneralSafetyRoute || isAdminRoute) return;

    const handlePageShow = (event: PageTransitionEvent) => {
      const hasSession = Boolean(window.sessionStorage.getItem(ACTIVE_SESSION_STORAGE_KEY));
      if (event.persisted || !hasSession) {
        if (!hasSession) {
          window.location.replace(NEUTRAL_EXIT_PATH);
        }
      }
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, [isAdminRoute, isGeneralSafetyRoute, isNeutralExitRoute, isPublicRoute]);

  if (isNeutralExitRoute) {
    return <>{children}</>;
  }

  if ((!isPublicRoute && !hasHydrated) || needsActiveSessionRedirect || isAgeRestricted) {
    return (
      <QuickExitProvider>
        <div className="min-h-screen bg-background flex items-center justify-center p-4 text-sm text-muted-foreground">
          Opening learning guide...
        </div>
      </QuickExitProvider>
    );
  }

  if (isPublicRoute || isAdminRoute) {
    return (
      <QuickExitProvider>
        {children}
        <PwaInstallBanner />
      </QuickExitProvider>
    );
  }

  if (isGeneralSafetyRoute && !sessionActive) {
    return (
      <QuickExitProvider>
        <div className="min-h-screen flex flex-col bg-background text-foreground">
          <header className="sticky top-0 z-20 border-b border-border bg-background/95 backdrop-blur-md">
            <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
              <Link href="/" className="flex items-center gap-2.5 text-base font-bold text-primary no-underline">
                <Image
                  src={logoImg}
                  alt="እሷስ logo"
                  className="h-8 w-8 rounded-lg object-cover shadow-sm"
                />
                <span>እሷስ</span>
              </Link>
              <div className="flex flex-wrap items-center gap-2">
                <LanguageSelector variant="select" showIcon={false} />
                <Link
                  href="/#paths"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground no-underline hover:bg-muted"
                >
                  <span>Choose Experience</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <QuickExitButton compact />
              </div>
            </div>
          </header>
          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-[1200px] w-full mx-auto overflow-x-hidden">
            {children}
          </main>
          <PwaInstallBanner />
        </div>
      </QuickExitProvider>
    );
  }

  return (
    <QuickExitProvider>
      <div className="min-h-screen flex bg-background text-foreground">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopNav />
          <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8 max-w-[1200px] w-full mx-auto overflow-x-hidden">
            {children}
          </main>
        </div>
        <PwaInstallBanner />
      </div>
    </QuickExitProvider>
  );
}
