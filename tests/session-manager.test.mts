import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  ACTIVE_SESSION_STORAGE_KEY,
  createInactiveSessionState,
  evaluateSessionTimeouts,
  getSessionTimeoutForAge,
  LEGACY_SESSION_LOCAL_KEYS,
  LEGACY_TUTOR_LOCAL_KEYS,
  restoreSessionFromStorage,
  saveSessionDescriptor,
  SESSION_TIMEOUT_MS,
  SessionManagerController,
  type SessionStorageLike,
  startManagedSession,
  VAULT_INACTIVITY_TIMEOUT_MS,
} from "../src/lib/session-manager.ts";
import { evaluateExperienceSwitch } from "../src/lib/age-access.ts";
import { createMemorySpaceBackend, createSpaceRecord } from "../src/lib/learning-spaces-db.ts";
import { createEncryptedVault } from "../src/lib/adult-vault-crypto.ts";
import { createMemoryVaultBackend } from "../src/lib/adult-vault-db.ts";

const ROOT = path.resolve(import.meta.dirname, "..");

function readSrc(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function createFakeClock(initialWall = 1_700_000_000_000, initialMono = 10_000) {
  let wall = initialWall;
  let mono = initialMono;
  return {
    now: () => wall,
    monotonicNow: () => mono,
    advance(ms: number) {
      wall += ms;
      mono += ms;
    },
    jumpWallOnly(deltaMs: number) {
      wall += deltaMs;
    },
    jumpMonoOnly(deltaMs: number) {
      mono += deltaMs;
    },
  };
}

function createMemorySessionStorage(): SessionStorageLike {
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

describe("Phase 4: Centralized Session Management", () => {
  it("1. enforces the approved inactivity timeouts for child, teen, adult, and unlocked vault", () => {
    assert.equal(getSessionTimeoutForAge("child"), 30 * 60 * 1000);
    assert.equal(getSessionTimeoutForAge("teen"), 15 * 60 * 1000);
    assert.equal(getSessionTimeoutForAge("adult"), 15 * 60 * 1000);
    assert.equal(SESSION_TIMEOUT_MS.child, 1_800_000);
    assert.equal(SESSION_TIMEOUT_MS.teen, 900_000);
    assert.equal(SESSION_TIMEOUT_MS.adult, 900_000);
    assert.equal(VAULT_INACTIVITY_TIMEOUT_MS, 5 * 60 * 1000);
  });

  it("2. resets inactivity time on meaningful user activity", () => {
    const clock = createFakeClock();
    let expiredCount = 0;
    let vaultLockCount = 0;

    const mgr = new SessionManagerController({
      clock,
      onExpire: () => {
        expiredCount += 1;
      },
      onVaultTimeout: () => {
        vaultLockCount += 1;
      },
    });

    mgr.startSession({ ageGroup: "teen" });
    clock.advance(10 * 60 * 1000); // 10 minutes
    mgr.recordActivity(); // resets 15m teen timer

    clock.advance(10 * 60 * 1000); // +10m (20m total, only 10m since last activity)
    const evalMid = mgr.evaluateNow();
    assert.equal(evalMid.sessionExpired, false);
    assert.equal(mgr.getState().active, true);
    assert.equal(expiredCount, 0);
    assert.equal(vaultLockCount, 0);

    clock.advance(5 * 60 * 1000); // +5m -> 15m since activity
    const evalEnd = mgr.evaluateNow();
    assert.equal(evalEnd.sessionExpired, true);
    assert.equal(mgr.getState().active, false);
    assert.equal(expiredCount, 1);
  });

  it("3. expires sessions cleanly after each approved inactivity period", () => {
    for (const [ageGroup, timeoutMs] of [
      ["child", 30 * 60 * 1000],
      ["teen", 15 * 60 * 1000],
      ["adult", 15 * 60 * 1000],
    ] as const) {
      const clock = createFakeClock();
      let expired = 0;
      const mgr = new SessionManagerController({
        clock,
        onExpire: () => {
          expired += 1;
        },
        onVaultTimeout: () => undefined,
      });
      mgr.startSession({ ageGroup });

      clock.advance(timeoutMs - 1000);
      assert.equal(mgr.evaluateNow().sessionExpired, false);
      assert.equal(expired, 0);

      clock.advance(1000);
      assert.equal(mgr.evaluateNow().sessionExpired, true);
      assert.equal(mgr.getState().active, false);
      assert.equal(expired, 1);
    }
  });

  it("4. handles delayed timer execution, tab sleep, and backward system clock skew", () => {
    const clock = createFakeClock();
    let expired = 0;
    const mgr = new SessionManagerController({
      clock,
      onExpire: () => {
        expired += 1;
      },
      onVaultTimeout: () => undefined,
    });

    mgr.startSession({ ageGroup: "teen" });
    // Simulate browser tab suspended / JS timer delayed for 40 minutes
    clock.advance(40 * 60 * 1000);

    // Even if user returns and triggers an interaction first, session expires instead of reviving
    const afterWake = mgr.recordActivity();
    assert.equal(afterWake.sessionExpired, true);
    assert.equal(mgr.getState().active, false);
    assert.equal(expired, 1);

    // Verify backward wall-clock jump cannot extend a session while monotonic time advances
    const clock2 = createFakeClock();
    let expired2 = 0;
    const mgr2 = new SessionManagerController({
      clock: clock2,
      onExpire: () => {
        expired2 += 1;
      },
      onVaultTimeout: () => undefined,
    });
    mgr2.startSession({ ageGroup: "teen" });
    clock2.jumpWallOnly(-120 * 60 * 1000); // system clock moved back 2 hours
    clock2.jumpMonoOnly(16 * 60 * 1000); // monotonic clock moved forward 16 minutes
    assert.equal(mgr2.evaluateNow().sessionExpired, true);
    assert.equal(expired2, 1);

    // Verify large backward clock jump without monotonic reference (across reload) expires conservatively
    const stateNoMono = startManagedSession({ ageGroup: "teen" }, 1_700_000_000_000, null);
    const evalBackwardReload = evaluateSessionTimeouts(
      stateNoMono,
      1_700_000_000_000 - 10 * 60 * 1000,
      null
    );
    assert.equal(evalBackwardReload.sessionExpired, true);
  });

  it("5. triggers immediate best-effort vault locking on backgrounding", () => {
    const clock = createFakeClock();
    let vaultLockCalls = 0;
    let sessionExpiredCalls = 0;
    const mgr = new SessionManagerController({
      clock,
      onExpire: () => {
        sessionExpiredCalls += 1;
      },
      onVaultTimeout: () => {
        vaultLockCalls += 1;
      },
    });

    mgr.startSession({ ageGroup: "adult", adultTrack: "campus-work" });
    mgr.markVaultUnlocked();
    assert.equal(mgr.getState().vaultUnlocked, true);

    const lockedNow = mgr.handleVisibilityHidden();
    assert.equal(lockedNow, true);
    assert.equal(vaultLockCalls, 1);
    assert.equal(mgr.getState().vaultUnlocked, false);
    assert.equal(mgr.getState().active, true);
    assert.equal(sessionExpiredCalls, 0);

    const storeSrc = readSrc("src/hooks/useSafeStepsStore.tsx");
    assert.match(storeSrc, /addEventListener\("visibilitychange",\s*handleVisibilityChange\)/);
    assert.match(storeSrc, /addEventListener\("pagehide",\s*handleBackgroundFreeze\)/);
    assert.match(storeSrc, /addEventListener\("freeze",\s*handleBackgroundFreeze\)/);
  });

  it("6. locks unlocked Adult Private Vault after 5 minutes of inactivity while keeping adult session until 15m", () => {
    const clock = createFakeClock();
    let vaultLockCalls = 0;
    let sessionExpiredCalls = 0;
    const mgr = new SessionManagerController({
      clock,
      onExpire: () => {
        sessionExpiredCalls += 1;
      },
      onVaultTimeout: () => {
        vaultLockCalls += 1;
      },
    });

    mgr.startSession({ ageGroup: "adult", adultTrack: "home-family" });
    mgr.markVaultUnlocked();

    clock.advance(4 * 60 * 1000);
    const eval4m = mgr.evaluateNow();
    assert.equal(eval4m.vaultExpired, false);
    assert.equal(mgr.getState().vaultUnlocked, true);

    clock.advance(60 * 1000); // 5m total inactivity
    const eval5m = mgr.evaluateNow();
    assert.equal(eval5m.vaultExpired, true);
    assert.equal(eval5m.sessionExpired, false);
    assert.equal(vaultLockCalls, 1);
    assert.equal(mgr.getState().vaultUnlocked, false);
    assert.equal(mgr.getState().active, true);

    clock.advance(10 * 60 * 1000); // 15m total inactivity
    const eval15m = mgr.evaluateNow();
    assert.equal(eval15m.sessionExpired, true);
    assert.equal(sessionExpiredCalls, 1);
    assert.equal(mgr.getState().active, false);
  });

  it("7 & 8. enforces experience-switching confirmations, 18+ teen-to-adult declaration, and ends previous session", () => {
    // Girls <-> Boys
    assert.equal(
      evaluateExperienceSwitch({
        sessionActive: true,
        currentAgeGroup: "child",
        currentChildPath: "girls",
        currentAdultTrack: null,
        targetAgeGroup: "child",
        targetChildPath: "boys",
      }),
      "confirm-switch"
    );

    // Child -> Teen
    assert.equal(
      evaluateExperienceSwitch({
        sessionActive: true,
        currentAgeGroup: "child",
        currentChildPath: "girls",
        currentAdultTrack: null,
        targetAgeGroup: "teen",
      }),
      "confirm-switch"
    );

    // Child -> Adult
    assert.equal(
      evaluateExperienceSwitch({
        sessionActive: true,
        currentAgeGroup: "child",
        currentChildPath: "boys",
        currentAdultTrack: null,
        targetAgeGroup: "adult",
        targetAdultTrack: "campus-work",
      }),
      "confirm-switch"
    );

    // Teen -> Adult requires explicit 18+ declaration
    assert.equal(
      evaluateExperienceSwitch({
        sessionActive: true,
        currentAgeGroup: "teen",
        currentChildPath: null,
        currentAdultTrack: null,
        teenSessionLocked: true,
        targetAgeGroup: "adult",
        targetAdultTrack: "campus-work",
      }),
      "adult-18-declaration"
    );

    // Adult -> Teen
    assert.equal(
      evaluateExperienceSwitch({
        sessionActive: true,
        currentAgeGroup: "adult",
        currentChildPath: null,
        currentAdultTrack: "campus-work",
        targetAgeGroup: "teen",
      }),
      "confirm-switch"
    );

    // Campus & Work <-> Home & Family
    assert.equal(
      evaluateExperienceSwitch({
        sessionActive: true,
        currentAgeGroup: "adult",
        currentChildPath: null,
        currentAdultTrack: "campus-work",
        targetAgeGroup: "adult",
        targetAdultTrack: "home-family",
      }),
      "confirm-switch"
    );

    // Same choice requires no confirmation; fresh entry (no active session) requires no confirmation
    assert.equal(
      evaluateExperienceSwitch({
        sessionActive: false,
        currentAgeGroup: "child",
        currentChildPath: null,
        currentAdultTrack: null,
        targetAgeGroup: "adult",
        targetAdultTrack: "campus-work",
      }),
      "none"
    );

    // Confirming endSession locks vault and ends active session
    const clock = createFakeClock();
    let vaultLocked = 0;
    const mgr = new SessionManagerController({
      clock,
      onExpire: () => undefined,
      onVaultTimeout: () => {
        vaultLocked += 1;
      },
    });
    mgr.startSession({ ageGroup: "adult", adultTrack: "campus-work" });
    mgr.markVaultUnlocked();
    mgr.endSession();
    assert.equal(mgr.getState().active, false);
    assert.equal(mgr.getState().vaultUnlocked, false);
    assert.equal(vaultLocked, 1);
  });

  it("9 & 12. session expiration clears temporary AI Tutor state and decrypted vault memory", () => {
    const storeSrc = readSrc("src/hooks/useSafeStepsStore.tsx");
    assert.doesNotMatch(storeSrc, /localStorage\.setItem\(getTutorStorageKey/);
    assert.match(storeSrc, /LEGACY_TUTOR_LOCAL_KEYS\.forEach/);
    assert.match(storeSrc, /clearVaultMemory/);
    assert.match(storeSrc, /vaultKeyRef\.current = null/);
    assert.match(storeSrc, /vaultRecordRef\.current = null/);
    assert.match(storeSrc, /setVaultPayload\(null\)/);
    assert.match(storeSrc, /setAdultTrackOverlays\(\{\}\)/);
    assert.ok(LEGACY_TUTOR_LOCAL_KEYS.includes("safesteps_isolated_tutor_v2_child"));
    assert.ok(LEGACY_TUTOR_LOCAL_KEYS.includes("safesteps_isolated_tutor_v2_teen"));
    assert.ok(LEGACY_TUTOR_LOCAL_KEYS.includes("safesteps_isolated_tutor_v2_adult"));
  });

  it("10 & 11. session expiration preserves saved child/teen IndexedDB spaces and encrypted adult vault records", async () => {
    const spacesBackend = createMemorySpaceBackend();
    const childSpace = createSpaceRecord({
      ageGroup: "child",
      childPath: "girls",
      existingSpaces: [],
      completedLessonIds: ["child-1", "girl-1"],
      lessonProgressById: { "child-1": 100, "girl-1": 100 },
      unlockedLessonIds: ["child-2"],
      xpTotal: 250,
      earnedBadgeIds: ["cb-1"],
      awardedCandyModuleIds: [],
      unlockedMissionIds: ["mission-1"],
    });
    await spacesBackend.putSpace(childSpace);

    const vaultBackend = createMemoryVaultBackend();
    const { record } = await createEncryptedVault("Vault-Passphrase-2026!");
    await vaultBackend.putVault(record);

    const clock = createFakeClock();
    const mgr = new SessionManagerController({
      clock,
      onExpire: () => undefined,
      onVaultTimeout: () => undefined,
    });
    mgr.startSession({ ageGroup: "adult", adultTrack: "campus-work" });
    mgr.markVaultUnlocked();

    clock.advance(20 * 60 * 1000);
    assert.equal(mgr.evaluateNow().sessionExpired, true);

    // Neither learning spaces nor encrypted vault records are deleted on expiration
    const savedSpaces = await spacesBackend.listSpaces();
    assert.equal(savedSpaces.length, 1);
    assert.equal(savedSpaces[0].id, childSpace.id);

    const savedVault = await vaultBackend.getPrimaryVault();
    assert.ok(savedVault);
    assert.equal(savedVault.id, record.id);
  });

  it("13. fresh entry does not automatically reopen a previous experience or persist sensitive secrets", () => {
    const emptyStorage = createMemorySessionStorage();
    const freshRestore = restoreSessionFromStorage(emptyStorage, Date.now(), null);
    assert.equal(freshRestore.status, "none");
    assert.equal(freshRestore.state.active, false);

    // Reload within timeout restores minimal descriptor WITHOUT vaultUnlocked
    const clock = createFakeClock();
    const active = startManagedSession(
      { ageGroup: "adult", adultTrack: "home-family" },
      clock.now(),
      clock.monotonicNow()
    );
    active.vaultUnlocked = true;
    saveSessionDescriptor(emptyStorage, active);

    const rawPersisted = emptyStorage.getItem(ACTIVE_SESSION_STORAGE_KEY);
    assert.ok(rawPersisted);
    assert.doesNotMatch(rawPersisted, /vaultUnlocked|passphrase|key|notes|safetyPlans|tutor/i);

    const reloaded = restoreSessionFromStorage(emptyStorage, clock.now() + 60_000, null);
    assert.equal(reloaded.status, "restored");
    assert.equal(reloaded.state.ageGroup, "adult");
    assert.equal(reloaded.state.vaultUnlocked, false);

    // Reload AFTER timeout returns expired instead of restoring
    const reloadedLate = restoreSessionFromStorage(
      emptyStorage,
      clock.now() + 16 * 60 * 1000,
      null
    );
    assert.equal(reloadedLate.status, "expired");
    assert.equal(reloadedLate.state.active, false);
    assert.equal(emptyStorage.getItem(ACTIVE_SESSION_STORAGE_KEY), null);

    // Store never reads or writes legacy localStorage session flags
    const storeSrc = readSrc("src/hooks/useSafeStepsStore.tsx");
    for (const legacyKey of LEGACY_SESSION_LOCAL_KEYS) {
      assert.doesNotMatch(storeSrc, new RegExp(legacyKey));
    }

    // Cleanup of inactive descriptor removes key
    saveSessionDescriptor(emptyStorage, createInactiveSessionState());
    assert.equal(emptyStorage.getItem(ACTIVE_SESSION_STORAGE_KEY), null);
  });

  it("14. general safety resources remain accessible without an active session", () => {
    const shellSrc = readSrc("src/components/layout/DashboardShell.tsx");
    assert.match(shellSrc, /GENERAL_SAFETY_PREFIXES/);
    assert.match(shellSrc, /"\/help-support"/);
    assert.match(shellSrc, /"\/rights-laws"/);
    assert.match(shellSrc, /"\/accessibility"/);
    assert.match(shellSrc, /isGeneralSafetyRoute && !sessionActive/);
  });
});
