import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  createMemorySpaceBackend,
  LEGACY_IDENTITY_CLEANUP_META_KEY,
  LEGACY_MIGRATION_META_KEY,
  migrateLegacyLocalStorageToSpaces,
  sanitizeParentEducatorRecord,
  type LearningSpaceBackend,
  type StorageLike,
} from "../src/lib/learning-spaces-db.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = path.resolve(__dirname, "../src");

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const data = new Map(Object.entries(initial));
  return {
    getItem(key) {
      return data.get(key) ?? null;
    },
    setItem(key, value) {
      data.set(key, value);
    },
    removeItem(key) {
      data.delete(key);
    },
  };
}

function readSource(relativePath: string): string {
  return fs.readFileSync(path.join(srcRoot, relativePath), "utf8");
}

test("sanitizeParentEducatorRecord strips plaintext PINs and familyNickname while keeping educational settings", () => {
  const sanitized = sanitizeParentEducatorRecord({
    pinConfigured: true,
    guardianPasscode: "4829",
    agePasscodes: { child: "4829", teen: "9102", adult: "3344" },
    familyNickname: "Abebe",
    childAccessEnabled: true,
    guardianConsentGranted: true,
    consentUpdatedDate: "2026-11-28",
    childAvatarId: "star",
    childAgeBand: "8-10",
    familyStreakWeeks: 4,
    allowedModules: {
      bodyAutonomy: true,
      safeSecrets: true,
      trustedHelpers: true,
      kindPlay: false,
    },
    dailyScreenLimitMinutes: 25,
  });

  assert.equal("guardianPasscode" in sanitized, false);
  assert.equal("agePasscodes" in sanitized, false);
  assert.equal("pinConfigured" in sanitized, false);
  assert.equal("familyNickname" in sanitized, false);
  assert.equal(sanitized.childAccessEnabled, true);
  assert.equal(sanitized.childAvatarId, "star");
  assert.equal(sanitized.childAgeBand, "8-10");
  assert.equal(sanitized.familyStreakWeeks, 4);
  assert.equal(sanitized.dailyScreenLimitMinutes, 25);
});

test("verified migration removes all 4 obsolete child identity keys and plaintext PINs without keeping nicknames", async () => {
  const backend = createMemorySpaceBackend();
  const storage = createMemoryStorage({
    safesteps_managed_children_v1: JSON.stringify([
      {
        id: "child-secret-id",
        nickname: "Hana",
        age: 8,
        learningPath: "girls",
        gender: "girl",
        avatarId: "star",
      },
    ]),
    safesteps_child_progress_by_id_v1: JSON.stringify({
      "child-secret-id": {
        lessonStatusById: { "child-1": "completed", "girl-1": "completed", "girl-2": "current" },
        lessonPercentById: { "child-1": 100, "girl-1": 100, "girl-2": 40 },
        xpTotal: 420,
        earnedBadgeIds: ["cb-1", "mod-badge-m2"],
        awardedCandyLessonIds: ["mod:m2"],
      },
    }),
    safesteps_active_child_id_v1: "child-secret-id",
    safesteps_registered_accounts_v1: JSON.stringify([
      { id: "reg-1", ageGroup: "child", displayName: "Hana Parent", guardianName: "Selam" },
    ]),
    safesteps_parent_educator_v1: JSON.stringify({
      pinConfigured: true,
      guardianPasscode: "1234",
      agePasscodes: { child: "1234", teen: "5678", adult: "9999" },
      familyNickname: "Hana",
      childAvatarId: "star",
      childAgeBand: "8-10",
      familyStreakWeeks: 3,
      childAccessEnabled: true,
      guardianConsentGranted: true,
      consentUpdatedDate: "2026-11-28",
      allowedModules: {
        bodyAutonomy: true,
        safeSecrets: true,
        trustedHelpers: true,
        kindPlay: true,
      },
      dailyScreenLimitMinutes: 20,
    }),
  });

  const result = await migrateLegacyLocalStorageToSpaces(backend, storage);
  assert.equal(result.alreadyMigrated, false);
  assert.equal(result.migratedCount, 1);

  const spaces = await backend.listSpaces();
  assert.equal(spaces.length, 1);
  assert.equal(spaces[0].ageGroup, "child");
  assert.equal(spaces[0].childPath, "girls");
  assert.equal(spaces[0].label, "Girls' Space #1 (Resumed)");
  assert.equal(spaces[0].xpTotal, 420);
  assert.ok(spaces[0].completedLessonIds.includes("girl-1"));
  assert.equal(JSON.stringify(spaces[0]).includes("Hana"), false);
  assert.equal(JSON.stringify(spaces[0]).includes("child-secret-id"), false);

  assert.equal(storage.getItem("safesteps_managed_children_v1"), null);
  assert.equal(storage.getItem("safesteps_child_progress_by_id_v1"), null);
  assert.equal(storage.getItem("safesteps_active_child_id_v1"), null);
  assert.equal(storage.getItem("safesteps_registered_accounts_v1"), null);

  const sanitizedParentRaw = storage.getItem("safesteps_parent_educator_v1");
  assert.ok(sanitizedParentRaw);
  const sanitizedParent = JSON.parse(sanitizedParentRaw) as Record<string, unknown>;
  assert.equal("guardianPasscode" in sanitizedParent, false);
  assert.equal("agePasscodes" in sanitizedParent, false);
  assert.equal("pinConfigured" in sanitizedParent, false);
  assert.equal("familyNickname" in sanitizedParent, false);
  assert.equal(sanitizedParent.familyStreakWeeks, 3);
});

test("migration keeps legacy progress keys intact if IndexedDB verification fails", async () => {
  const inner = createMemorySpaceBackend();
  const unverifiedBackend: LearningSpaceBackend = {
    listSpaces: () => inner.listSpaces(),
    getSpace: async () => undefined,
    putSpace: (s) => inner.putSpace(s),
    deleteSpace: (id) => inner.deleteSpace(id),
    getMeta: (k) => inner.getMeta(k),
    putMeta: (m) => inner.putMeta(m),
  };

  const storage = createMemoryStorage({
    safesteps_managed_children_v1: JSON.stringify([
      { id: "c-unverified", nickname: "Beka", age: 7, learningPath: "boys" },
    ]),
    safesteps_child_progress_by_id_v1: JSON.stringify({
      "c-unverified": {
        lessonStatusById: { "boy-1": "completed" },
        lessonPercentById: { "boy-1": 100 },
        xpTotal: 350,
        earnedBadgeIds: ["cb-1"],
      },
    }),
    safesteps_active_child_id_v1: "c-unverified",
  });

  await assert.rejects(
    () => migrateLegacyLocalStorageToSpaces(unverifiedBackend, storage),
    /Migration verification failed/
  );

  // Keys must remain intact so user never loses progress on a failed/interrupted migration
  assert.ok(storage.getItem("safesteps_managed_children_v1"));
  assert.ok(storage.getItem("safesteps_child_progress_by_id_v1"));
  assert.ok(storage.getItem("safesteps_active_child_id_v1"));
  assert.equal(await inner.getMeta(LEGACY_MIGRATION_META_KEY), null);
});

test("upgrade cleanup runs idempotently even when legacy_migration_v1 already ran earlier", async () => {
  const backend = createMemorySpaceBackend();
  await backend.putMeta({
    key: LEGACY_MIGRATION_META_KEY,
    status: "completed",
    migratedCount: 1,
    skippedReasons: [],
    migratedAt: "2026-12-01T00:00:00.000Z",
  });

  const storage = createMemoryStorage({
    safesteps_managed_children_v1: JSON.stringify([
      { id: "c-old", nickname: "Lensa", age: 6, learningPath: "girls" },
    ]),
    safesteps_active_child_id_v1: "c-old",
    safesteps_registered_accounts_v1: JSON.stringify([{ id: "reg-old", ageGroup: "child" }]),
    safesteps_parent_educator_v1: JSON.stringify({
      pinConfigured: true,
      guardianPasscode: "4321",
      agePasscodes: { child: "4321", teen: "4321", adult: "4321" },
      familyNickname: "Lensa",
      childAgeBand: "5-7",
    }),
  });

  const firstPass = await migrateLegacyLocalStorageToSpaces(backend, storage);
  assert.equal(firstPass.alreadyMigrated, true);
  assert.equal(storage.getItem("safesteps_managed_children_v1"), null);
  assert.equal(storage.getItem("safesteps_active_child_id_v1"), null);
  assert.equal(storage.getItem("safesteps_registered_accounts_v1"), null);

  const cleanupMeta = await backend.getMeta(LEGACY_IDENTITY_CLEANUP_META_KEY);
  assert.equal(cleanupMeta?.status, "completed");

  const sanitizedParent = JSON.parse(storage.getItem("safesteps_parent_educator_v1")!) as Record<
    string,
    unknown
  >;
  assert.equal("guardianPasscode" in sanitizedParent, false);
  assert.equal("agePasscodes" in sanitizedParent, false);
  assert.equal("pinConfigured" in sanitizedParent, false);
  assert.equal("familyNickname" in sanitizedParent, false);

  // Repeat call must stay idempotent and never recreate spaces or fail
  const secondPass = await migrateLegacyLocalStorageToSpaces(backend, storage);
  assert.equal(secondPass.alreadyMigrated, true);
  assert.equal((await backend.listSpaces()).length, 0);
});

test("store and UI sources contain zero writes to legacy child identity keys or plaintext PIN UI", () => {
  const storeSource = readSource("hooks/useSafeStepsStore.tsx");
  assert.equal(storeSource.includes("safesteps_managed_children_v1"), false);
  assert.equal(storeSource.includes("safesteps_child_progress_by_id_v1"), false);
  assert.equal(storeSource.includes("safesteps_active_child_id_v1"), false);
  assert.equal(storeSource.includes("safesteps_registered_accounts_v1"), false);
  // Private reflections, support requests, quiz choices, and AI tutor chats remain in-memory only
  // and are never persisted by learning-spaces-db or written to localStorage in useSafeStepsStore.tsx
  const spacesDbSource = readSource("lib/learning-spaces-db.ts");
  assert.equal(spacesDbSource.includes("privateReflections"), false);
  assert.equal(spacesDbSource.includes("supportRequests"), false);
  assert.equal(spacesDbSource.includes("quizAttempts"), false);
  assert.equal(spacesDbSource.includes("tutorByAge"), false);
  assert.equal(storeSource.includes("localStorage.setItem(CHILD_PROGRESS_BY_ID_KEY"), false);
  assert.equal(storeSource.includes("localStorage.setItem(MANAGED_CHILDREN_KEY"), false);
  assert.equal(storeSource.includes("localStorage.setItem(ACTIVE_CHILD_ID_KEY"), false);
  assert.equal(storeSource.includes("localStorage.setItem(REGISTERED_ACCOUNTS_KEY"), false);

  const parentPage = readSource("app/parent-educator/page.tsx");
  assert.equal(parentPage.includes("Add Child Profile"), false);
  assert.equal(parentPage.includes("addManagedChild"), false);
  assert.equal(parentPage.includes("nicknameLabel"), false);
  assert.ok(parentPage.includes("Open Anonymous Path"));

  const passcodeModal = readSource("components/interactive/PasscodeGateModal.tsx");
  assert.equal(passcodeModal.includes("confirmAgeSwitchWithPasscode"), false);
  assert.equal(passcodeModal.includes("guardianPasscode"), false);

  const storybookSource = readSource("components/dashboard/child/ChildStorybooksLibrary.tsx");
  assert.equal(/\bactiveChild\b/.test(storybookSource), false);
  assert.equal(storybookSource.includes("learnerFirstName"), false);

  const ageExperiences = readSource("components/dashboard/AgeExperiences.tsx");
  assert.equal(ageExperiences.includes("managedChildren"), false);
  assert.equal(ageExperiences.includes("activeChild"), false);

  const learningPathPage = readSource("app/learning-path/page.tsx");
  assert.equal(learningPathPage.includes("managedChildren"), false);
  assert.equal(learningPathPage.includes("activeChild"), false);
});
