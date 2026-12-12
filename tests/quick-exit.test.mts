import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  executeOrderedQuickExit,
  NEUTRAL_EXIT_PATH,
  NEUTRAL_EXIT_TITLE,
  RequestGenerationTracker,
} from "../src/lib/quick-exit.ts";
import {
  ACTIVE_SESSION_STORAGE_KEY,
  restoreSessionFromStorage,
  saveSessionDescriptor,
  SessionManagerController,
  type SessionStorageLike,
} from "../src/lib/session-manager.ts";
import { createMemorySpaceBackend, createSpaceRecord } from "../src/lib/learning-spaces-db.ts";
import { createEncryptedVault } from "../src/lib/adult-vault-crypto.ts";
import { createMemoryVaultBackend } from "../src/lib/adult-vault-db.ts";

const ROOT = path.resolve(import.meta.dirname, "..");

function readSrc(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function createMemoryStorage(): SessionStorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => {
      map.set(k, v);
    },
    removeItem: (k) => {
      map.delete(k);
    },
  };
}

describe("Phase 5: Quick Exit and Emergency Privacy Behavior", () => {
  it("1, 2, 7 & 8. invokes vault lock and session termination synchronously before immediate neutral navigation with no confirmation", () => {
    const events: string[] = [];
    let vaultLocked = false;
    let sessionEnded = false;

    const mgr = new SessionManagerController({
      onExpire: () => undefined,
      onVaultTimeout: () => {
        vaultLocked = true;
      },
    });
    mgr.startSession({ ageGroup: "adult", adultTrack: "campus-work" });
    mgr.markVaultUnlocked();
    assert.equal(mgr.getState().active, true);
    assert.equal(mgr.getState().vaultUnlocked, true);

    executeOrderedQuickExit({
      cancelPendingRequests: () => {
        events.push("cancelRequests");
      },
      stopAudio: () => {
        events.push("stopAudio");
      },
      lockVault: () => {
        mgr.markVaultLocked();
        vaultLocked = true;
        events.push("lockVault");
      },
      endSession: () => {
        mgr.endSession();
        sessionEnded = true;
        events.push("endSession");
      },
      navigateNeutral: (targetPath) => {
        assert.equal(vaultLocked, true);
        assert.equal(sessionEnded, true);
        assert.equal(mgr.getState().active, false);
        assert.equal(mgr.getState().vaultUnlocked, false);
        events.push(`navigate:${targetPath}`);
      },
    });

    assert.deepEqual(events, [
      "cancelRequests",
      "stopAudio",
      "lockVault",
      "endSession",
      `navigate:${NEUTRAL_EXIT_PATH}`,
    ]);

    const coverSrc = readSrc("src/components/landing/QuickExitCover.tsx");
    assert.doesNotMatch(coverSrc, /confirm\(/);
    assert.doesNotMatch(coverSrc, /Dialog/);
    assert.match(coverSrc, /triggerQuickExit\(\)/);

    const storeSrc = readSrc("src/hooks/useSafeStepsStore.tsx");
    assert.match(storeSrc, /window\.location\.replace\(targetPath\)/);
  });

  it("3 & 4. clears temporary AI Tutor state and decrypted vault payloads during Quick Exit", () => {
    const storeSrc = readSrc("src/hooks/useSafeStepsStore.tsx");
    assert.match(storeSrc, /const triggerQuickExit = useCallback\(/);
    assert.match(storeSrc, /executeOrderedQuickExit\(/);
    assert.match(storeSrc, /performSessionCleanup\("switched"\)/);
    assert.match(storeSrc, /clearVaultMemory\(\)/);
    assert.match(storeSrc, /setTutorByAge\(\{/);
    assert.match(storeSrc, /setVaultPayload\(null\)/);
    assert.match(storeSrc, /vaultKeyRef\.current = null/);
  });

  it("5 & 6. preserves saved child/teen IndexedDB spaces and encrypted adult vault records", async () => {
    const spacesBackend = createMemorySpaceBackend();
    const space = createSpaceRecord({
      ageGroup: "teen",
      childPath: null,
      existingSpaces: [],
      completedLessonIds: ["teen-1"],
      lessonProgressById: { "teen-1": 100 },
      unlockedLessonIds: ["teen-2"],
      xpTotal: 120,
      earnedBadgeIds: ["tb-1"],
      awardedCandyModuleIds: [],
      unlockedMissionIds: [],
    });
    await spacesBackend.putSpace(space);

    const vaultBackend = createMemoryVaultBackend();
    const { record } = await createEncryptedVault("Safe-QuickExit-Pass-2026!");
    await vaultBackend.putVault(record);

    const storage = createMemoryStorage();
    const mgr = new SessionManagerController({
      onExpire: () => undefined,
      onVaultTimeout: () => undefined,
    });
    const active = mgr.startSession({ ageGroup: "adult", adultTrack: "home-family" });
    saveSessionDescriptor(storage, active);
    mgr.markVaultUnlocked();

    executeOrderedQuickExit({
      cancelPendingRequests: () => undefined,
      lockVault: () => mgr.markVaultLocked(),
      endSession: () => {
        mgr.endSession();
        storage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
      },
      navigateNeutral: () => undefined,
    });

    assert.equal(storage.getItem(ACTIVE_SESSION_STORAGE_KEY), null);
    assert.equal((await spacesBackend.listSpaces()).length, 1);
    assert.equal((await vaultBackend.getPrimaryVault())?.id, record.id);
  });

  it("9 & 15. neutral destination (/recipes) works without an active session and reveals no Esuas branding or activity", () => {
    const recipesSrc = readSrc("src/app/recipes/page.tsx");
    assert.match(recipesSrc, new RegExp(NEUTRAL_EXIT_TITLE));
    assert.doesNotMatch(recipesSrc, /useSafeSteps/);
    assert.doesNotMatch(
      recipesSrc,
      /\b(እሷስ|Esuas|SafeSteps|Quick Exit|vault|lesson|avatar|learning space)\b/i
    );
    assert.doesNotMatch(recipesSrc, /Return to|href="\//i);

    const shellSrc = readSrc("src/components/layout/DashboardShell.tsx");
    assert.match(shellSrc, /isNeutralExitRoute = normalizedPath === "\/recipes"/);
    assert.match(shellSrc, /if \(isNeutralExitRoute\) \{\s*return <>\{children\}<\/>;\s*\}/);

    const swSrc = readSrc("public/sw.js");
    assert.match(swSrc, /"\/recipes"/);

    const portalSrc = readSrc("src/components/recipes/RecipesPortal.tsx");
    assert.doesNotMatch(portalSrc, /useSafeSteps/);
    assert.doesNotMatch(
      portalSrc,
      /\b(እሷስ|Esuas|SafeSteps|Quick Exit|vault|lesson|avatar|learning space)\b/i
    );
    assert.doesNotMatch(portalSrc, /Return to|href="\//i);
    assert.doesNotMatch(portalSrc, /bg-gradient-/);
    assert.match(portalSrc, /addEventListener\("popstate"/);
    assert.match(portalSrc, /history\.pushState/);
  });

  it("10 & 11. browser back navigation and direct experience route visits cannot restore an exited session", () => {
    const storage = createMemoryStorage();
    const mgr = new SessionManagerController({
      onExpire: () => undefined,
      onVaultTimeout: () => undefined,
    });
    const active = mgr.startSession({ ageGroup: "child", childPath: "girls" });
    saveSessionDescriptor(storage, active);

    executeOrderedQuickExit({
      cancelPendingRequests: () => undefined,
      lockVault: () => mgr.markVaultLocked(),
      endSession: () => {
        mgr.endSession();
        storage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
      },
      navigateNeutral: () => undefined,
    });

    // Re-mounting / going Back to an experience route reads cleared sessionStorage
    const restoredAfterBack = restoreSessionFromStorage(storage, Date.now(), null);
    assert.equal(restoredAfterBack.status, "none");
    assert.equal(restoredAfterBack.state.active, false);

    // DashboardShell blocks and redirects unstarted/exited experience routes to /
    const shellSrc = readSrc("src/components/layout/DashboardShell.tsx");
    assert.match(shellSrc, /needsActiveSessionRedirect/);
    assert.match(shellSrc, /if \(needsActiveSessionRedirect\) \{\s*router\.replace\("\/"\);/);
    assert.match(shellSrc, /addEventListener\("pageshow"/);
    assert.match(shellSrc, /NEUTRAL_EXIT_PATH/);
  });

  it("12 & 13. aborts pending AI requests and rejects late responses after Quick Exit", async () => {
    const tracker = new RequestGenerationTracker();
    const handle1 = tracker.beginRequest();
    const handle2 = tracker.beginRequest();

    assert.equal(tracker.getActiveCount(), 2);
    assert.equal(handle1.isCurrent(), true);
    assert.equal(handle1.signal.aborted, false);

    // Simulate Quick Exit firing while requests are in flight
    const abortedCount = tracker.cancelAll();
    assert.equal(abortedCount, 2);
    assert.equal(tracker.getActiveCount(), 0);
    assert.equal(handle1.signal.aborted, true);
    assert.equal(handle2.signal.aborted, true);
    assert.equal(handle1.isCurrent(), false);
    assert.equal(handle2.isCurrent(), false);

    // Simulated late response handler must reject repopulating state
    const messages: string[] = [];
    const lateResponsePromise = new Promise<string>((resolve) => {
      setTimeout(() => resolve("Late AI reply"), 10);
    });
    const reply = await lateResponsePromise;
    if (handle1.isCurrent()) {
      messages.push(reply);
    }
    assert.deepEqual(messages, []);

    // Verify store sendTutorMessage checks reqHandle.isCurrent() before updating tutorByAge
    const storeSrc = readSrc("src/hooks/useSafeStepsStore.tsx");
    assert.match(storeSrc, /signal:\s*reqHandle\.signal/);
    assert.match(storeSrc, /if \(!reqHandle\.isCurrent\(\)\) return prev;/);
    assert.match(storeSrc, /stopSpeaking\(\)/);
  });

  it("14. preserves accessible keyboard (Esc x 2) and touch activation without accidental typing triggers", () => {
    const coverSrc = readSrc("src/components/landing/QuickExitCover.tsx");
    assert.match(coverSrc, /e\.key === "Escape"/);
    assert.match(coverSrc, /!e\.repeat/);
    assert.match(coverSrc, /!e\.isComposing/);
    assert.match(coverSrc, /!e\.ctrlKey/);
    assert.match(coverSrc, /if \(escCountRef\.current >= 2\)/);
    assert.match(coverSrc, /type="button"/);
    assert.match(coverSrc, /aria-label=\{t\("quickExit"\)\}/);
    assert.match(coverSrc, /touch-manipulation/);
    assert.doesNotMatch(coverSrc, /QuickExitOverlay|quickExitReturn|Return to SafeSteps/);
  });
});
