import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  createEncryptedVault,
  createEmptyVaultPayload,
} from "../src/lib/adult-vault-crypto.ts";
import {
  ADULT_VAULT_DB_NAME,
  createMemoryVaultBackend,
} from "../src/lib/adult-vault-db.ts";
import {
  clearAllEsuasDeviceData,
  type EnumerableStorageLike,
} from "../src/lib/device-data-clear.ts";
import {
  createMemorySpaceBackend,
  createSpaceRecord,
  LEARNING_SPACES_DB_NAME,
} from "../src/lib/learning-spaces-db.ts";
import { applyStorybookProgressToMap } from "../src/lib/learning-spaces-runtime.ts";
import { createDefaultTutorConsentState } from "../src/lib/ai-tutor-privacy.ts";
import { resolveStorybookPlaybackPlan } from "../src/lib/storybook-narration.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = path.resolve(__dirname, "../src");

function readSource(relativePath: string): string {
  return fs.readFileSync(path.join(srcRoot, relativePath), "utf8");
}

function createEnumerableStorage(
  initial: Record<string, string> = {}
): EnumerableStorageLike & { dump: () => Record<string, string> } {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    get length() {
      return map.size;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    dump() {
      return Object.fromEntries(map.entries());
    },
  };
}

test("1. storybook progress saved in a learning space survives reload without timestamps or PII", async () => {
  const backend = createMemorySpaceBackend();
  const space = createSpaceRecord({
    ageGroup: "child",
    childPath: "girls",
    avatarId: "star",
  });
  await backend.putSpace(space);

  const afterOpen = applyStorybookProgressToMap(
    space.storybookProgressById,
    "book-girls-body",
    1,
    4
  );
  const afterComplete = applyStorybookProgressToMap(afterOpen, "book-girls-body", 3, 4);
  await backend.putSpace({
    ...space,
    storybookProgressById: afterComplete,
    updatedAt: new Date().toISOString(),
  });

  // Simulate reload by querying persisted space record again
  const reloaded = await backend.getSpace(space.id);
  assert.ok(reloaded);
  assert.deepEqual(reloaded.storybookProgressById?.["book-girls-body"], {
    lastPage: 3,
    completed: true,
  });
  assert.equal(Object.keys(reloaded.storybookProgressById?.["book-girls-body"] ?? {}).length, 2);
});

test("2. storybook progress for one saved space cannot appear in another space", async () => {
  const backend = createMemorySpaceBackend();
  const spaceA = createSpaceRecord({ ageGroup: "child", childPath: "girls" });
  const spaceB = createSpaceRecord({
    ageGroup: "child",
    childPath: "girls",
    existingSpaces: [spaceA],
  });

  const updatedA = {
    ...spaceA,
    storybookProgressById: applyStorybookProgressToMap({}, "book-girls-voice", 2, 5),
  };
  await backend.putSpace(updatedA);
  await backend.putSpace(spaceB);

  const loadedA = await backend.getSpace(spaceA.id);
  const loadedB = await backend.getSpace(spaceB.id);
  assert.equal(loadedA?.storybookProgressById?.["book-girls-voice"]?.lastPage, 2);
  assert.deepEqual(loadedB?.storybookProgressById, {});
});

test("3. guest storybook progress stays in temporary memory only and is cleared when session ends", () => {
  const storybookSource = readSource("components/dashboard/child/ChildStorybooksLibrary.tsx");
  assert.equal(storybookSource.includes("localStorage"), false);
  assert.equal(storybookSource.includes("eswas-child-storybooks-v1"), false);
  assert.ok(storybookSource.includes("updateChildStorybookProgress"));

  const storeSource = readSource("hooks/useSafeStepsStore.tsx");
  assert.ok(storeSource.includes("guestStorybookProgressByBucket"));
  // Guest storybook state is reset in session cleanup and fresh entry
  const cleanupMatch = storeSource.match(
    /performSessionCleanup[\s\S]*?setGuestStorybookProgressByBucket\(\{\}\);/
  );
  assert.ok(cleanupMatch);
  const entryMatch = storeSource.match(
    /enterLearningPath[\s\S]*?setGuestStorybookProgressByBucket\(\{\}\);/
  );
  assert.ok(entryMatch);
  // Guest progress key is only written to sessionStorage, never localStorage
  assert.equal(storeSource.includes("localStorage.setItem(GUEST_PROGRESS_SESSION_KEY"), false);
  assert.ok(storeSource.includes("sessionStorage.setItem(GUEST_PROGRESS_SESSION_KEY"));
});

test("4. deleting a learning space removes its lesson & storybook progress and clears active pointers", async () => {
  const backend = createMemorySpaceBackend();
  const space = createSpaceRecord({
    ageGroup: "child",
    childPath: "boys",
    completedLessonIds: ["child-1", "boy-1"],
    storybookProgressById: {
      "book-boys-respect": { lastPage: 2, completed: true },
    },
  });
  await backend.putSpace(space);
  assert.ok(await backend.getSpace(space.id));

  await backend.deleteSpace(space.id);
  assert.equal(await backend.getSpace(space.id), null);
  assert.equal((await backend.listSpaces()).length, 0);

  const storeSource = readSource("hooks/useSafeStepsStore.tsx");
  assert.ok(storeSource.includes("localStorage.removeItem(`eswas-child-storybooks-v1:${spaceId}`)"));
  assert.ok(storeSource.includes("if (activeSpaceId === spaceId)"));
  assert.ok(storeSource.includes("setActiveSpaceId(null)"));
});

test("5 & 9. Clear All Device Data removes all Esuas localStorage keys, sessionStorage keys, spaces DB, meta, and Adult Private Vault while preserving unrelated data", async () => {
  const localStorage = createEnumerableStorage({
    safesteps_parent_educator_v1: "{}",
    safesteps_accessibility_v1: "{}",
    eswas_isolated: "legacy",
    "eswas-child-storybooks-v1:spc_1": "{\"b\":{\"lastPage\":1}}",
    "eswas-pwa-install-dismissed-v1": "1",
    unrelated_site_setting: "keep-me",
  });
  const sessionStorage = createEnumerableStorage({
    eswas_active_session_v1: "{}",
    eswas_active_space_session_v1: "spc_1",
    eswas_guest_progress_v1: "{}",
    "eswas-admin-session-v1": "{}",
    unrelated_tab_state: "keep-tab",
  });

  const spacesBackend = createMemorySpaceBackend([
    createSpaceRecord({
      ageGroup: "child",
      childPath: "girls",
      storybookProgressById: { "book-1": { lastPage: 1, completed: false } },
    }),
  ]);
  await spacesBackend.putMeta({
    key: "legacy_migration_v1",
    status: "completed",
    migratedCount: 1,
    skippedReasons: [],
    migratedAt: "2026-12-12T00:00:00.000Z",
  });

  const { record: vaultRecord } = await createEncryptedVault(
    "StrongPassphrase#2026!",
    createEmptyVaultPayload()
  );
  const vaultBackend = createMemoryVaultBackend(vaultRecord);
  assert.ok(await vaultBackend.getPrimaryVault());

  const deletedDbs: string[] = [];
  const result = await clearAllEsuasDeviceData({
    localStorage,
    sessionStorage,
    spacesBackend,
    vaultBackend,
    listIndexedDBNames: async () => [
      LEARNING_SPACES_DB_NAME,
      ADULT_VAULT_DB_NAME,
      "eswas-extra-cache-db",
    ],
    deleteIndexedDBDatabase: async (dbName) => {
      deletedDbs.push(dbName);
    },
  });

  assert.equal(result.ok, true);
  assert.equal(result.errors.length, 0);
  assert.deepEqual(localStorage.dump(), { unrelated_site_setting: "keep-me" });
  assert.deepEqual(sessionStorage.dump(), { unrelated_tab_state: "keep-tab" });
  assert.equal((await spacesBackend.listSpaces()).length, 0);
  assert.equal(await spacesBackend.getMeta("legacy_migration_v1"), null);
  assert.equal(await vaultBackend.getPrimaryVault(), null);
  assert.ok(deletedDbs.includes(LEARNING_SPACES_DB_NAME));
  assert.ok(deletedDbs.includes(ADULT_VAULT_DB_NAME));
  assert.ok(deletedDbs.includes("eswas-extra-cache-db"));
});

test("6. missing databases and storage keys do not cause deletion failures", async () => {
  const localStorage = createEnumerableStorage({});
  const sessionStorage = createEnumerableStorage({});
  const spacesBackend = createMemorySpaceBackend([]);
  const vaultBackend = createMemoryVaultBackend(null);

  const result = await clearAllEsuasDeviceData({
    localStorage,
    sessionStorage,
    spacesBackend,
    vaultBackend,
    listIndexedDBNames: async () => [],
    deleteIndexedDBDatabase: async () => undefined,
  });

  assert.equal(result.ok, true);
  assert.equal(result.errors.length, 0);
  assert.equal(result.clearedStorageKeys, 0);
});

test("7. failed database deletion is reported accurately to the caller and UI", async () => {
  const localStorage = createEnumerableStorage({ safesteps_theme_v1: "light" });
  const spacesBackend = createMemorySpaceBackend();
  const vaultBackend = createMemoryVaultBackend();

  const result = await clearAllEsuasDeviceData({
    localStorage,
    spacesBackend,
    vaultBackend,
    listIndexedDBNames: async () => [],
    deleteIndexedDBDatabase: async (dbName) => {
      if (dbName === ADULT_VAULT_DB_NAME) {
        throw new Error(`Deletion of IndexedDB database "${dbName}" is blocked by an open tab.`);
      }
    },
  });

  assert.equal(result.ok, false);
  assert.equal(result.errors.length, 1);
  assert.match(result.errors[0], /blocked by an open tab/);
  // Local storage was still cleared for what succeeded
  assert.deepEqual(localStorage.dump(), {});

  const settingsPage = readSource("app/settings/page.tsx");
  assert.ok(settingsPage.includes("const result = await clearAllDeviceData()"));
  assert.ok(settingsPage.includes("if (result.ok)"));
  assert.ok(settingsPage.includes("setClearDataError("));

  const adminPage = readSource("app/admin/page.tsx");
  assert.ok(adminPage.includes("const result = await clearAllDeviceData()"));
  assert.ok(adminPage.includes("if (result.ok)"));
});

test("8. session expiration and Quick Exit preserve saved spaces and encrypted Adult Vault", () => {
  const storeSource = readSource("hooks/useSafeStepsStore.tsx");
  const cleanupMatch = storeSource.match(
    /const performSessionCleanup = useCallback\([\s\S]*?\n  \);/
  );
  assert.ok(cleanupMatch);
  // Session cleanup locks vault in memory and drops activeSpaceId, never wiping IndexedDB
  assert.ok(cleanupMatch[0].includes("clearVaultMemory()"));
  assert.ok(cleanupMatch[0].includes("setActiveSpaceId(null)"));
  assert.equal(cleanupMatch[0].includes("deleteSpace("), false);
  assert.equal(cleanupMatch[0].includes("clearAllVaults("), false);
  assert.equal(cleanupMatch[0].includes("clearAllEsuasDeviceData("), false);
});

test("10. Parent/Educator guardianConsentGranted stays non-authoritative for external AI consent", () => {
  // Even if default legacy field guardianConsentGranted is true, AI tutor and storybook TTS require explicit per-session opt-in
  const tutorConsent = createDefaultTutorConsentState();
  assert.equal(tutorConsent.textConsent, "undecided");
  assert.equal(tutorConsent.voiceConsent, "undecided");

  const ttsPlan = resolveStorybookPlaybackPlan({
    language: "Amharic",
    isOnline: true,
    isTranslating: false,
    hasTranslatedContent: true,
    consentChoice: "undecided",
  });
  assert.equal(ttsPlan.status, "needs-consent");
});
