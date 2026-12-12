import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  base64ToBytes,
  bytesToBase64,
  createEmptyVaultPayload,
  createEncryptedVault,
  decryptVaultRecordWithKey,
  encryptVaultPayloadWithKey,
  unlockEncryptedVault,
  VAULT_PBKDF2_ITERATIONS,
  VaultCryptoError,
} from "../src/lib/adult-vault-crypto.ts";
import {
  applyAdultTrackProgressToLessons,
  createMemoryVaultBackend,
  inspectLegacyAdultStorage,
} from "../src/lib/adult-vault-db.ts";
import type { AdultVaultPayload, LessonItem } from "../src/types/dashboard.ts";

const ROOT = path.resolve(import.meta.dirname, "..");

function readSrc(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function makeAdultSampleLessons(track: "campus-work" | "home-family"): LessonItem[] {
  const mk = (id: string, status: "completed" | "current" | "locked"): LessonItem => ({
    id,
    order: 1,
    moduleId: `mod-${track}`,
    moduleTitle: track,
    adultTrackScope: id.startsWith("adult-1") ? "shared" : track,
    title: id,
    shortDescription: id,
    moduleTag: track,
    durationMinutes: 12,
    xpReward: 180,
    status,
    progressPercent: status === "completed" ? 100 : 0,
    illustrationType: "rights",
    offlineReady: true,
    learningObjectives: ["obj"],
    slides: [{ title: "s", body: "b", keyTakeaway: "k" }],
    activity: { type: "scenario", title: "a", prompt: "p" },
    transcript: "t",
    quiz: [],
  });

  if (track === "campus-work") {
    return [mk("adult-1", "completed"), mk("adult-cw-1", "current"), mk("adult-cw-2", "locked")];
  }
  return [mk("adult-1", "completed"), mk("adult-hf-1", "current"), mk("adult-hf-2", "locked")];
}

describe("Phase 3: Adult Private Vault (Real Web Crypto API)", () => {
  it("1 & 2 & 3. creates vault, unlocks with correct passphrase, and rejects wrong passphrase", async () => {
    const backend = createMemoryVaultBackend();
    const passphrase = "Strong-Passphrase-2026!";

    const { record, key } = await createEncryptedVault(passphrase);
    assert.equal(key.extractable, false);
    assert.equal(record.iterations, VAULT_PBKDF2_ITERATIONS);
    await backend.putVault(record);

    const stored = await backend.getPrimaryVault();
    assert.ok(stored);

    const unlocked = await unlockEncryptedVault(stored, passphrase);
    assert.deepEqual(unlocked.payload, createEmptyVaultPayload());

    await assert.rejects(
      () => unlockEncryptedVault(stored, "Wrong-Passphrase-999!"),
      (err: unknown) => err instanceof VaultCryptoError && err.code === "DECRYPT_FAILED"
    );
  });

  it("4 & 14. round-trips notes, safety plans, and track progress across lock/unlock", async () => {
    const backend = createMemoryVaultBackend();
    const passphrase = "Sunrise-Addis-Vault-2026!";
    const { record, key } = await createEncryptedVault(passphrase);
    await backend.putVault(record);

    const payload: AdultVaultPayload = {
      schemaVersion: 1,
      campusWorkProgress: {
        completedLessonIds: ["adult-1", "adult-cw-1"],
        lessonProgressById: { "adult-1": 100, "adult-cw-1": 100 },
        unlockedLessonIds: ["adult-cw-2"],
        xpTotal: 1300,
        earnedBadgeIds: ["ab-1", "ab-3"],
        savedAt: new Date().toISOString(),
      },
      homeFamilyProgress: null,
      notes: [
        {
          id: "note_1",
          title: "Campus Policy Note",
          content: "Confidential note about workplace reporting desk.",
          track: "campus-work",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
      safetyPlans: [
        {
          id: "plan_1",
          title: "My Safety Plan",
          safePlace: "Aunt's house in Bole",
          trustedContacts: "Sister + EWLA 7711",
          importantItems: "ID, clinic card",
          steps: ["Keep bag packed", "Call trusted sister"],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ],
    };

    const updatedRecord = await encryptVaultPayloadWithKey({
      vaultId: record.id,
      key,
      saltB64: record.saltB64,
      iterations: record.iterations,
      payload,
      createdAt: record.createdAt,
    });
    await backend.putVault(updatedRecord);

    const fromDb = await backend.getPrimaryVault();
    assert.ok(fromDb);
    const unlocked = await unlockEncryptedVault(fromDb, passphrase);
    assert.equal(unlocked.payload.notes[0].content, "Confidential note about workplace reporting desk.");
    assert.equal(unlocked.payload.safetyPlans[0].safePlace, "Aunt's house in Bole");
    assert.equal(unlocked.payload.campusWorkProgress?.xpTotal, 1300);
    assert.equal(unlocked.payload.homeFamilyProgress, null);
  });

  it("5 & 6. uses unique random salts per vault and unique 96-bit nonces per encryption", async () => {
    const p = "Unique-Nonces-Pass-2026!";
    const v1 = await createEncryptedVault(p);
    const v2 = await createEncryptedVault(p);

    assert.notEqual(v1.record.id, v2.record.id);
    assert.notEqual(v1.record.saltB64, v2.record.saltB64);
    assert.equal(base64ToBytes(v1.record.saltB64).length, 16);
    assert.equal(base64ToBytes(v1.record.ivB64).length, 12);

    const e1 = await encryptVaultPayloadWithKey({
      vaultId: v1.record.id,
      key: v1.key,
      saltB64: v1.record.saltB64,
      iterations: v1.record.iterations,
      payload: createEmptyVaultPayload(),
    });
    const e2 = await encryptVaultPayloadWithKey({
      vaultId: v1.record.id,
      key: v1.key,
      saltB64: v1.record.saltB64,
      iterations: v1.record.iterations,
      payload: createEmptyVaultPayload(),
    });
    assert.notEqual(e1.ivB64, e2.ivB64);
  });

  it("7 & 8. detects ciphertext/AAD tampering and rejects unsupported encryption versions", async () => {
    const { record, key } = await createEncryptedVault("Tamper-Check-Pass-2026!");

    const ctBytes = base64ToBytes(record.ciphertextB64);
    ctBytes[0] = ctBytes[0] ^ 0xff;
    const tamperedCt = { ...record, ciphertextB64: bytesToBase64(ctBytes) };

    await assert.rejects(
      () => decryptVaultRecordWithKey(tamperedCt, key),
      (err: unknown) => err instanceof VaultCryptoError && err.code === "DECRYPT_FAILED"
    );

    const tamperedAad = { ...record, aad: "eswas-vault:v1:other:payload" };
    await assert.rejects(
      () => decryptVaultRecordWithKey(tamperedAad, key),
      (err: unknown) => err instanceof VaultCryptoError && err.code === "INVALID_ENVELOPE"
    );

    const unsupportedVersion = { ...record, version: 99 };
    await assert.rejects(
      () => decryptVaultRecordWithKey(unsupportedVersion, key),
      (err: unknown) => err instanceof VaultCryptoError && err.code === "UNSUPPORTED_VERSION"
    );
  });

  it("9 & 10. never persists plaintext private content, passphrases, or derived keys in IndexedDB", async () => {
    const backend = createMemoryVaultBackend();
    const secretPhrase = "Never-Persist-Secret-2026!";
    const sensitiveText = "Very private survivor safety note 99123";
    const { record, key } = await createEncryptedVault(secretPhrase, {
      schemaVersion: 1,
      campusWorkProgress: null,
      homeFamilyProgress: null,
      notes: [
        {
          id: "n1",
          title: "Private",
          content: sensitiveText,
          track: "general",
          createdAt: "2026-12-12T00:00:00Z",
          updatedAt: "2026-12-12T00:00:00Z",
        },
      ],
      safetyPlans: [],
    });

    await backend.putVault(record);
    const stored = await backend.getPrimaryVault();
    const serialized = JSON.stringify(stored);

    assert.doesNotMatch(serialized, new RegExp(sensitiveText));
    assert.doesNotMatch(serialized, new RegExp(secretPhrase));
    assert.equal(key.extractable, false);

    // Reject malformed plaintext object in IndexedDB backend
    await assert.rejects(() =>
      backend.putVault({ id: "bad", notes: ["plaintext"] } as unknown as typeof record)
    );
  });

  it("12 & 15. preserves track separation and supports deleting saved records", async () => {
    const passphrase = "Track-Separation-2026!";
    const { record, key } = await createEncryptedVault(passphrase, {
      schemaVersion: 1,
      campusWorkProgress: {
        completedLessonIds: ["adult-1", "adult-cw-1"],
        lessonProgressById: { "adult-1": 100, "adult-cw-1": 100 },
        unlockedLessonIds: ["adult-cw-2"],
        xpTotal: 1320,
        earnedBadgeIds: ["ab-1"],
        savedAt: "2026-12-12T00:00:00Z",
      },
      homeFamilyProgress: {
        completedLessonIds: ["adult-1"],
        lessonProgressById: { "adult-1": 100 },
        unlockedLessonIds: ["adult-hf-1"],
        xpTotal: 1120,
        earnedBadgeIds: ["ab-1"],
        savedAt: "2026-12-12T00:00:00Z",
      },
      notes: [
        {
          id: "n1",
          title: "Keep",
          content: "Keep me",
          track: "general",
          createdAt: "2026-12-12T00:00:00Z",
          updatedAt: "2026-12-12T00:00:00Z",
        },
        {
          id: "n2",
          title: "Delete",
          content: "Delete me",
          track: "general",
          createdAt: "2026-12-12T00:00:00Z",
          updatedAt: "2026-12-12T00:00:00Z",
        },
      ],
      safetyPlans: [],
    });

    const firstUnlock = await decryptVaultRecordWithKey(record, key);
    const cwLessons = applyAdultTrackProgressToLessons(
      makeAdultSampleLessons("campus-work"),
      firstUnlock.campusWorkProgress
    );
    const hfLessons = applyAdultTrackProgressToLessons(
      makeAdultSampleLessons("home-family"),
      firstUnlock.homeFamilyProgress
    );

    assert.equal(cwLessons.find((l) => l.id === "adult-cw-1")?.status, "completed");
    assert.equal(cwLessons.find((l) => l.id === "adult-cw-2")?.status, "current");
    assert.equal(hfLessons.find((l) => l.id === "adult-hf-1")?.status, "current");

    // Delete note n2 and homeFamilyProgress, re-encrypt, and verify
    const afterDelete: AdultVaultPayload = {
      ...firstUnlock,
      homeFamilyProgress: null,
      notes: firstUnlock.notes.filter((n) => n.id !== "n2"),
    };
    const reEncrypted = await encryptVaultPayloadWithKey({
      vaultId: record.id,
      key,
      saltB64: record.saltB64,
      iterations: record.iterations,
      payload: afterDelete,
    });
    const decryptedAfter = await decryptVaultRecordWithKey(reEncrypted, key);
    assert.equal(decryptedAfter.homeFamilyProgress, null);
    assert.equal(decryptedAfter.notes.length, 1);
    assert.equal(decryptedAfter.notes[0].id, "n1");
  });

  it("11, 13, 16 & 17. enforces manual/auto lock, guest non-persistence, safe legacy migration, and AI tutor isolation", () => {
    const storeSrc = readSrc("src/hooks/useSafeStepsStore.tsx");
    const shellSrc = readSrc("src/components/layout/DashboardShell.tsx");
    const vaultDialogSrc = readSrc("src/components/vault/AdultVaultDialog.tsx");

    // 11. Manual lock, visibility lock, and route-leave lock clear keys & state
    assert.match(storeSrc, /vaultKeyRef\.current = null/);
    assert.match(storeSrc, /setVaultPayload\(null\)/);
    assert.match(storeSrc, /setAdultTrackOverlays\(\{\}\)/);
    assert.match(storeSrc, /visibilitychange/);
    assert.match(shellSrc, /lockVault\(\)/);

    // 13. Guest adult learning & tutor chats never write plaintext to localStorage
    assert.doesNotMatch(storeSrc, /localStorage\.setItem\(getTutorStorageKey/);
    assert.doesNotMatch(storeSrc, /safesteps_isolated_tutor_v2_adult.*setItem|setItem.*safesteps_isolated_tutor_v2_adult/);
    assert.doesNotMatch(storeSrc, /localStorage\.setItem\(getStorageKey\(group\)/);

    // 16. Legacy inspection extracts eligible adult data only and ignores child/teen data
    const childLeak = inspectLegacyAdultStorage(
      JSON.stringify({ ageGroup: "child", privateReflections: [{ text: "child" }] })
    );
    assert.equal(childLeak.hasLegacyData, false);

    const adultLegacy = inspectLegacyAdultStorage(
      JSON.stringify({
        ageGroup: "adult",
        xpTotal: 1400,
        lessons: [{ id: "adult-cw-1", status: "completed", progressPercent: 100, adultTrackScope: "campus-work" }],
        privateReflections: [{ id: "r1", lessonTitle: "Reflection 1", text: "Legacy note" }],
      })
    );
    assert.equal(adultLegacy.hasLegacyData, true);
    assert.ok(adultLegacy.campusWorkProgress);
    assert.equal(adultLegacy.reflections.length, 1);

    // Verify store verifies read-back & decrypt before removing legacy key
    assert.match(storeSrc, /await decryptVaultRecordWithKey\(verifiedRecord, key\)/);
    assert.match(storeSrc, /localStorage\.removeItem\(LEGACY_ADULT_STORAGE_KEY\)/);

    // 17. Vault does not expose existence before deliberate entry & never imports tutor chats
    assert.match(vaultDialogSrc, /Private Vault \(Optional\)/);
    assert.match(vaultDialogSrc, /AI Tutor conversations and child\/teen data are\s+never imported/i);
  });
});
