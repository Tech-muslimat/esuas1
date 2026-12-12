import type {
  AdultTrack,
  AdultTrackProgress,
  LessonItem,
  VaultEncryptedRecord,
} from "../types/dashboard.ts";

function assertEncryptedEnvelopeShape(record: unknown): VaultEncryptedRecord {
  if (!record || typeof record !== "object") {
    throw new Error("Vault record must be an encrypted envelope object.");
  }
  const r = record as Partial<VaultEncryptedRecord>;
  if (
    r.version !== 1 ||
    r.kdf !== "PBKDF2-HMAC-SHA-256" ||
    r.cipher !== "AES-256-GCM" ||
    typeof r.id !== "string" ||
    typeof r.saltB64 !== "string" ||
    typeof r.ivB64 !== "string" ||
    typeof r.aad !== "string" ||
    typeof r.ciphertextB64 !== "string"
  ) {
    throw new Error("Refusing to store unencrypted or invalid vault record.");
  }
  return r as VaultEncryptedRecord;
}

export const ADULT_VAULT_DB_NAME = "eswas_adult_vault";
export const ADULT_VAULT_DB_VERSION = 1;
export const ADULT_VAULT_STORE = "vault_records";
export const LEGACY_ADULT_STORAGE_KEY = "safesteps_isolated_profile_v2_adult";
export const LEGACY_ADULT_TUTOR_KEY = "safesteps_isolated_tutor_v2_adult";

export interface AdultVaultBackend {
  getPrimaryVault(): Promise<VaultEncryptedRecord | null>;
  putVault(record: VaultEncryptedRecord): Promise<void>;
  deleteVault(id: string): Promise<void>;
  clearAllVaults(): Promise<void>;
}

function openAdultVaultDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is unavailable in this environment."));
      return;
    }
    const req = indexedDB.open(ADULT_VAULT_DB_NAME, ADULT_VAULT_DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(ADULT_VAULT_STORE)) {
        db.createObjectStore(ADULT_VAULT_STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () =>
      reject(req.error ?? new Error("Failed to open Adult Private Vault IndexedDB."));
  });
}

function wrapIdbRequest<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("IndexedDB request failed."));
  });
}

export function createIndexedDBVaultBackend(): AdultVaultBackend {
  return {
    async getPrimaryVault() {
      const db = await openAdultVaultDb();
      try {
        const tx = db.transaction(ADULT_VAULT_STORE, "readonly");
        const store = tx.objectStore(ADULT_VAULT_STORE);
        const rows = await wrapIdbRequest(store.getAll());
        if (!Array.isArray(rows) || rows.length === 0) return null;
        return rows[0] as VaultEncryptedRecord;
      } finally {
        db.close();
      }
    },
    async putVault(record) {
      // Enforce envelope validation before writing so plaintext records can never be persisted
      const validated = assertEncryptedEnvelopeShape(record);
      const db = await openAdultVaultDb();
      try {
        const tx = db.transaction(ADULT_VAULT_STORE, "readwrite");
        const store = tx.objectStore(ADULT_VAULT_STORE);
        await wrapIdbRequest(store.put(validated));
      } finally {
        db.close();
      }
    },
    async deleteVault(id) {
      const db = await openAdultVaultDb();
      try {
        const tx = db.transaction(ADULT_VAULT_STORE, "readwrite");
        const store = tx.objectStore(ADULT_VAULT_STORE);
        await wrapIdbRequest(store.delete(id));
      } finally {
        db.close();
      }
    },
    async clearAllVaults() {
      const db = await openAdultVaultDb();
      try {
        const tx = db.transaction(ADULT_VAULT_STORE, "readwrite");
        const store = tx.objectStore(ADULT_VAULT_STORE);
        await wrapIdbRequest(store.clear());
      } finally {
        db.close();
      }
    },
  };
}

export function createMemoryVaultBackend(
  initial: VaultEncryptedRecord | null = null
): AdultVaultBackend {
  let stored: VaultEncryptedRecord | null = initial ? structuredClone(initial) : null;
  return {
    async getPrimaryVault() {
      return stored ? structuredClone(stored) : null;
    },
    async putVault(record) {
      const validated = assertEncryptedEnvelopeShape(record);
      stored = structuredClone(validated);
    },
    async deleteVault(id) {
      if (stored && stored.id === id) {
        stored = null;
      }
    },
    async clearAllVaults() {
      stored = null;
    },
  };
}

export interface LegacyAdultInspection {
  hasLegacyData: boolean;
  campusWorkProgress: AdultTrackProgress | null;
  homeFamilyProgress: AdultTrackProgress | null;
  reflections: Array<{ id: string; lessonTitle: string; text: string; savedAt: string }>;
  hasSupportRequests: boolean;
}

const SEED_ADULT_COMPLETED = new Set(["adult-1"]);

export function inspectLegacyAdultStorage(
  rawJson: string | null
): LegacyAdultInspection {
  const empty: LegacyAdultInspection = {
    hasLegacyData: false,
    campusWorkProgress: null,
    homeFamilyProgress: null,
    reflections: [],
    hasSupportRequests: false,
  };
  if (!rawJson) return empty;

  try {
    const parsed = JSON.parse(rawJson) as {
      ageGroup?: string;
      xpTotal?: number;
      lessons?: Array<{
        id: string;
        status?: LessonItem["status"];
        progressPercent?: number;
        adultTrackScope?: "shared" | AdultTrack;
      }>;
      privateReflections?: Array<{
        id?: string;
        lessonTitle?: string;
        text?: string;
        savedAt?: string;
      }>;
      voluntarySupportRequests?: unknown[];
      badges?: Array<{ id: string; earned?: boolean }>;
    };

    if (!parsed || (parsed.ageGroup && parsed.ageGroup !== "adult")) {
      return empty;
    }

    const lessons = Array.isArray(parsed.lessons) ? parsed.lessons : [];
    const buildTrackProgress = (track: AdultTrack): AdultTrackProgress | null => {
      const scoped = lessons.filter(
        (l) => !l.adultTrackScope || l.adultTrackScope === "shared" || l.adultTrackScope === track
      );
      const completedIds = scoped
        .filter((l) => l.status === "completed")
        .map((l) => l.id);
      const hasNonSeed = completedIds.some((id) => !SEED_ADULT_COMPLETED.has(id));
      const hasInProgress = scoped.some(
        (l) => !SEED_ADULT_COMPLETED.has(l.id) && (l.progressPercent ?? 0) > 0
      );
      if (!hasNonSeed && !hasInProgress) return null;

      const unlockedIds = scoped
        .filter((l) => l.status === "current")
        .map((l) => l.id);
      const pctMap: Record<string, number> = {};
      for (const l of scoped) {
        if (typeof l.progressPercent === "number" && l.progressPercent > 0) {
          pctMap[l.id] = l.progressPercent;
        }
      }
      const earnedBadges = Array.isArray(parsed.badges)
        ? parsed.badges.filter((b) => b.earned).map((b) => b.id)
        : [];

      return {
        completedLessonIds: completedIds,
        lessonProgressById: pctMap,
        unlockedLessonIds: unlockedIds,
        xpTotal: parsed.xpTotal ?? 0,
        earnedBadgeIds: earnedBadges,
        savedAt: new Date().toISOString(),
      };
    };

    const campusWorkProgress = buildTrackProgress("campus-work");
    const homeFamilyProgress = buildTrackProgress("home-family");

    const reflections = Array.isArray(parsed.privateReflections)
      ? parsed.privateReflections
          .filter((r) => typeof r?.text === "string" && r.text.trim().length > 0)
          .map((r, idx) => ({
            id: typeof r.id === "string" ? r.id : `legacy_ref_${idx}`,
            lessonTitle: typeof r.lessonTitle === "string" ? r.lessonTitle : "Saved Reflection",
            text: r.text!.trim(),
            savedAt: typeof r.savedAt === "string" ? r.savedAt : new Date().toISOString(),
          }))
      : [];

    const hasSupportRequests =
      Array.isArray(parsed.voluntarySupportRequests) &&
      parsed.voluntarySupportRequests.length > 0;

    const hasLegacyData =
      Boolean(campusWorkProgress) ||
      Boolean(homeFamilyProgress) ||
      reflections.length > 0 ||
      hasSupportRequests;

    return {
      hasLegacyData,
      campusWorkProgress,
      homeFamilyProgress,
      reflections,
      hasSupportRequests,
    };
  } catch {
    return empty;
  }
}

export function applyAdultTrackProgressToLessons(
  trackLessons: LessonItem[],
  progress: AdultTrackProgress | null
): LessonItem[] {
  if (!progress) return trackLessons;
  const completedSet = new Set(progress.completedLessonIds);
  const unlockedSet = new Set(progress.unlockedLessonIds);

  return trackLessons.map((lesson) => {
    const status = completedSet.has(lesson.id)
      ? ("completed" as const)
      : unlockedSet.has(lesson.id)
        ? ("current" as const)
        : lesson.status;
    const savedPct = progress.lessonProgressById[lesson.id];
    const progressPercent =
      status === "completed"
        ? 100
        : typeof savedPct === "number"
          ? savedPct
          : lesson.progressPercent;
    return {
      ...lesson,
      status,
      progressPercent,
    };
  });
}
