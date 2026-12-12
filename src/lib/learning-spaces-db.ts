import type {
  AnonymousLearningSpace,
  ChildLearningPath,
  ChildProgressRecord,
  LessonItem,
  LessonStatus,
  SpaceAvatarId,
  StorybookProgressMap,
} from "../types/dashboard.ts";

export const LEARNING_SPACES_DB_NAME = "eswas_anonymous_spaces";
export const LEARNING_SPACES_DB_VERSION = 1;
export const LEARNING_SPACES_STORE = "learning_spaces";
export const LEARNING_SPACES_META_STORE = "meta";
export const LEGACY_MIGRATION_META_KEY = "legacy_migration_v1";
export const LEGACY_IDENTITY_CLEANUP_META_KEY = "legacy_identity_cleanup_v1";

export const LEGACY_CHILD_IDENTITY_STORAGE_KEYS = [
  "safesteps_managed_children_v1",
  "safesteps_child_progress_by_id_v1",
  "safesteps_active_child_id_v1",
  "safesteps_registered_accounts_v1",
] as const;

const SEED_CHILD_COMPLETED_IDS = new Set(["child-1"]);
const SEED_TEEN_COMPLETED_IDS = new Set(["teen-1", "teen-2"]);

export interface MigrationMetaRecord {
  key: string;
  status: "completed";
  migratedCount: number;
  skippedReasons: string[];
  migratedAt: string;
}

export interface LearningSpaceBackend {
  listSpaces(): Promise<AnonymousLearningSpace[]>;
  getSpace(id: string): Promise<AnonymousLearningSpace | null>;
  putSpace(space: AnonymousLearningSpace): Promise<void>;
  deleteSpace(id: string): Promise<void>;
  getMeta(key: string): Promise<MigrationMetaRecord | null>;
  putMeta(record: MigrationMetaRecord): Promise<void>;
  clearAll(): Promise<void>;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function generateOpaqueSpaceId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `spc_${crypto.randomUUID()}`;
  }
  return `spc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function generateNeutralSpaceLabel(
  ageGroup: "child" | "teen",
  childPath: ChildLearningPath | null,
  existingSpaces: Pick<AnonymousLearningSpace, "ageGroup" | "childPath" | "label">[],
  suffix = ""
): string {
  const matchingCount = existingSpaces.filter(
    (s) => s.ageGroup === ageGroup && s.childPath === childPath
  ).length;
  const basePrefix =
    ageGroup === "teen"
      ? "Teen Space"
      : childPath === "boys"
        ? "Boys' Space"
        : "Girls' Space";

  let num = matchingCount + 1;
  let candidate = `${basePrefix} #${num}${suffix}`;
  const existingLabels = new Set(existingSpaces.map((s) => s.label));
  while (existingLabels.has(candidate)) {
    num += 1;
    candidate = `${basePrefix} #${num}${suffix}`;
  }
  return candidate;
}

export function createSpaceRecord(params: {
  ageGroup: "child" | "teen";
  childPath: ChildLearningPath | null;
  avatarId?: SpaceAvatarId;
  existingSpaces?: AnonymousLearningSpace[];
  completedLessonIds?: string[];
  lessonProgressById?: Record<string, number>;
  unlockedLessonIds?: string[];
  storybookProgressById?: StorybookProgressMap;
  xpTotal?: number;
  earnedBadgeIds?: string[];
  awardedCandyModuleIds?: string[];
  unlockedMissionIds?: string[];
  labelSuffix?: string;
}): AnonymousLearningSpace {
  const now = new Date().toISOString();
  const normalizedChildPath = params.ageGroup === "child" ? params.childPath : null;
  const label = generateNeutralSpaceLabel(
    params.ageGroup,
    normalizedChildPath,
    params.existingSpaces ?? [],
    params.labelSuffix ?? ""
  );

  return {
    id: generateOpaqueSpaceId(),
    label,
    ageGroup: params.ageGroup,
    childPath: normalizedChildPath,
    avatarId: params.avatarId ?? null,
    completedLessonIds: Array.from(new Set(params.completedLessonIds ?? [])),
    lessonProgressById: { ...(params.lessonProgressById ?? {}) },
    unlockedLessonIds: Array.from(new Set(params.unlockedLessonIds ?? [])),
    storybookProgressById: { ...(params.storybookProgressById ?? {}) },
    xpTotal: Math.max(0, params.xpTotal ?? 0),
    earnedBadgeIds: Array.from(new Set(params.earnedBadgeIds ?? [])),
    awardedCandyModuleIds: Array.from(new Set(params.awardedCandyModuleIds ?? [])),
    unlockedMissionIds: Array.from(new Set(params.unlockedMissionIds ?? [])),
    createdAt: now,
    updatedAt: now,
  };
}

export function applySpaceProgressToLessons(
  seedLessons: LessonItem[],
  space: Pick<
    AnonymousLearningSpace,
    "completedLessonIds" | "lessonProgressById" | "unlockedLessonIds" | "ageGroup" | "childPath"
  >
): LessonItem[] {
  const completedSet = new Set(space.completedLessonIds);
  const unlockedSet = new Set(space.unlockedLessonIds);

  const mapped: LessonItem[] = seedLessons.map((lesson, idx) => {
    let status: LessonStatus = lesson.status;
    if (completedSet.has(lesson.id)) {
      status = "completed";
    } else if (unlockedSet.has(lesson.id)) {
      status = "current";
    } else if (
      space.ageGroup === "child" &&
      (idx === 0 ||
        (space.childPath === "girls" && lesson.id === "girl-1") ||
        (space.childPath === "boys" && lesson.id === "boy-1"))
    ) {
      status = status === "locked" ? "current" : status;
    }

    const savedPct = space.lessonProgressById[lesson.id];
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

  // Ensure sequential unlock within each module/scope
  if (space.ageGroup === "child") {
    const prevByScope: Record<string, LessonStatus> = {};
    return mapped.map((lesson) => {
      const scope = lesson.learningPathScope ?? "shared";
      const next =
        prevByScope[scope] === "completed" && lesson.status === "locked"
          ? { ...lesson, status: "current" as const }
          : lesson;
      prevByScope[scope] = next.status;
      return next;
    });
  }

  const prevByMod: Record<string, LessonStatus> = {};
  return mapped.map((lesson) => {
    const next =
      prevByMod[lesson.moduleId] === "completed" && lesson.status === "locked"
        ? { ...lesson, status: "current" as const }
        : lesson;
    prevByMod[lesson.moduleId] = next.status;
    return next;
  });
}

function openSpacesDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is unavailable in this environment."));
      return;
    }
    const request = indexedDB.open(LEARNING_SPACES_DB_NAME, LEARNING_SPACES_DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(LEARNING_SPACES_STORE)) {
        const store = db.createObjectStore(LEARNING_SPACES_STORE, { keyPath: "id" });
        store.createIndex("ageGroup", "ageGroup", { unique: false });
      }
      if (!db.objectStoreNames.contains(LEARNING_SPACES_META_STORE)) {
        db.createObjectStore(LEARNING_SPACES_META_STORE, { keyPath: "key" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("Failed to open IndexedDB learning spaces."));
  });
}

function wrapRequest<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("IndexedDB request failed."));
  });
}

export function createIndexedDBBackend(): LearningSpaceBackend {
  return {
    async listSpaces() {
      const db = await openSpacesDatabase();
      try {
        const tx = db.transaction(LEARNING_SPACES_STORE, "readonly");
        const store = tx.objectStore(LEARNING_SPACES_STORE);
        const rows = await wrapRequest(store.getAll());
        return Array.isArray(rows) ? (rows as AnonymousLearningSpace[]) : [];
      } finally {
        db.close();
      }
    },
    async getSpace(id) {
      const db = await openSpacesDatabase();
      try {
        const tx = db.transaction(LEARNING_SPACES_STORE, "readonly");
        const store = tx.objectStore(LEARNING_SPACES_STORE);
        const row = await wrapRequest(store.get(id));
        return (row as AnonymousLearningSpace | undefined) ?? null;
      } finally {
        db.close();
      }
    },
    async putSpace(space) {
      const db = await openSpacesDatabase();
      try {
        const tx = db.transaction(LEARNING_SPACES_STORE, "readwrite");
        const store = tx.objectStore(LEARNING_SPACES_STORE);
        await wrapRequest(store.put(space));
      } finally {
        db.close();
      }
    },
    async deleteSpace(id) {
      const db = await openSpacesDatabase();
      try {
        const tx = db.transaction(LEARNING_SPACES_STORE, "readwrite");
        const store = tx.objectStore(LEARNING_SPACES_STORE);
        await wrapRequest(store.delete(id));
      } finally {
        db.close();
      }
    },
    async getMeta(key) {
      const db = await openSpacesDatabase();
      try {
        const tx = db.transaction(LEARNING_SPACES_META_STORE, "readonly");
        const store = tx.objectStore(LEARNING_SPACES_META_STORE);
        const row = await wrapRequest(store.get(key));
        return (row as MigrationMetaRecord | undefined) ?? null;
      } finally {
        db.close();
      }
    },
    async putMeta(record) {
      const db = await openSpacesDatabase();
      try {
        const tx = db.transaction(LEARNING_SPACES_META_STORE, "readwrite");
        const store = tx.objectStore(LEARNING_SPACES_META_STORE);
        await wrapRequest(store.put(record));
      } finally {
        db.close();
      }
    },
    async clearAll() {
      const db = await openSpacesDatabase();
      try {
        const tx = db.transaction(
          [LEARNING_SPACES_STORE, LEARNING_SPACES_META_STORE],
          "readwrite"
        );
        await Promise.all([
          wrapRequest(tx.objectStore(LEARNING_SPACES_STORE).clear()),
          wrapRequest(tx.objectStore(LEARNING_SPACES_META_STORE).clear()),
        ]);
      } finally {
        db.close();
      }
    },
  };
}

export function createMemorySpaceBackend(
  initialSpaces: AnonymousLearningSpace[] = []
): LearningSpaceBackend {
  const spaces = new Map<string, AnonymousLearningSpace>(
    initialSpaces.map((s) => [s.id, structuredClone(s)])
  );
  const meta = new Map<string, MigrationMetaRecord>();
  return {
    async listSpaces() {
      return Array.from(spaces.values()).map((s) => structuredClone(s));
    },
    async getSpace(id) {
      const item = spaces.get(id);
      return item ? structuredClone(item) : null;
    },
    async putSpace(space) {
      spaces.set(space.id, structuredClone(space));
    },
    async deleteSpace(id) {
      spaces.delete(id);
    },
    async getMeta(key) {
      const item = meta.get(key);
      return item ? structuredClone(item) : null;
    },
    async putMeta(record) {
      meta.set(record.key, structuredClone(record));
    },
    async clearAll() {
      spaces.clear();
      meta.clear();
    },
  };
}

interface LegacySavedProfileShape {
  ageGroup?: string;
  xpTotal?: number;
  lessons?: Array<{ id: string; status?: LessonStatus; progressPercent?: number }>;
  badges?: Array<{ id: string; earned?: boolean }>;
}

interface LegacyManagedChildShape {
  id: string;
  learningPath?: ChildLearningPath;
}

/**
 * Strips obsolete plaintext PIN fields and child/family nickname identifiers
 * from `safesteps_parent_educator_v1` while retaining non-sensitive preferences.
 */
export function sanitizeParentEducatorRecord(
  raw: Record<string, unknown> | null | undefined
): Record<string, unknown> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {};
  }
  const next: Record<string, unknown> = { ...raw };
  delete next.guardianPasscode;
  delete next.agePasscodes;
  delete next.pinConfigured;
  delete next.familyNickname;
  return next;
}

function sanitizeParentEducatorStorage(storage: StorageLike): void {
  const rawParent = storage.getItem("safesteps_parent_educator_v1");
  if (!rawParent) return;
  try {
    const parsed = JSON.parse(rawParent) as Record<string, unknown>;
    const sanitized = sanitizeParentEducatorRecord(parsed);
    storage.setItem("safesteps_parent_educator_v1", JSON.stringify(sanitized));
  } catch {
    storage.removeItem("safesteps_parent_educator_v1");
  }
}

async function migrateLegacyRecordsIntoBackend(
  backend: LearningSpaceBackend,
  storage: StorageLike
): Promise<{
  createdIds: string[];
  skippedReasons: string[];
  keysToClearAfterVerify: string[];
}> {
  const existingSpaces = await backend.listSpaces();
  const workingSpaces = [...existingSpaces];
  const createdIds: string[] = [];
  const skippedReasons: string[] = [];
  const keysToClearAfterVerify: string[] = [];

  // 1. Inspect legacy managed children progress (progress only — never nickname/age/gender/avatar)
  const rawManagedChildren = storage.getItem("safesteps_managed_children_v1");
  const rawChildProgressMap = storage.getItem("safesteps_child_progress_by_id_v1");
  if (rawChildProgressMap) {
    try {
      const parsedProgressMap = JSON.parse(rawChildProgressMap) as Record<
        string,
        ChildProgressRecord
      >;
      const parsedChildren = rawManagedChildren
        ? (JSON.parse(rawManagedChildren) as LegacyManagedChildShape[])
        : [];
      const pathByChildId = new Map<string, ChildLearningPath>();
      if (Array.isArray(parsedChildren)) {
        for (const ch of parsedChildren) {
          if (ch && ch.id && (ch.learningPath === "girls" || ch.learningPath === "boys")) {
            pathByChildId.set(ch.id, ch.learningPath);
          }
        }
      }

      for (const [childId, rec] of Object.entries(parsedProgressMap ?? {})) {
        if (!rec || typeof rec !== "object") continue;
        const path = pathByChildId.get(childId);
        const statusEntries = Object.entries(rec.lessonStatusById ?? {});
        const completedIds = statusEntries
          .filter(([, st]) => st === "completed")
          .map(([id]) => id);
        const hasExtraProgress = completedIds.some(
          (id) => !SEED_CHILD_COMPLETED_IDS.has(id)
        );
        const inferredPath: ChildLearningPath | null =
          path ??
          (completedIds.some((id) => id.startsWith("girl-"))
            ? "girls"
            : completedIds.some((id) => id.startsWith("boy-"))
              ? "boys"
              : null);

        if (!hasExtraProgress && (rec.xpTotal ?? 0) <= 290) {
          continue;
        }
        if (!inferredPath) {
          skippedReasons.push(
            "Skipped unassigned legacy child record without a Girls/Boys path."
          );
          continue;
        }

        const unlockedIds = statusEntries
          .filter(([, st]) => st === "current")
          .map(([id]) => id);
        const space = createSpaceRecord({
          ageGroup: "child",
          childPath: inferredPath,
          avatarId: null,
          existingSpaces: workingSpaces,
          completedLessonIds: completedIds,
          lessonProgressById: rec.lessonPercentById ?? {},
          unlockedLessonIds: unlockedIds,
          xpTotal: rec.xpTotal ?? 0,
          earnedBadgeIds: rec.earnedBadgeIds ?? [],
          awardedCandyModuleIds: (rec.awardedCandyLessonIds ?? []).filter((id) =>
            id.startsWith("mod:")
          ),
          labelSuffix: " (Resumed)",
        });
        await backend.putSpace(space);
        workingSpaces.push(space);
        createdIds.push(space.id);
      }
      keysToClearAfterVerify.push(
        "safesteps_child_progress_by_id_v1",
        "safesteps_active_child_id_v1",
        "safesteps_managed_children_v1"
      );
    } catch {
      skippedReasons.push("Could not parse legacy safesteps_child_progress_by_id_v1.");
    }
  } else if (rawManagedChildren) {
    keysToClearAfterVerify.push(
      "safesteps_managed_children_v1",
      "safesteps_active_child_id_v1"
    );
  }

  if (storage.getItem("safesteps_registered_accounts_v1")) {
    keysToClearAfterVerify.push("safesteps_registered_accounts_v1");
  }

  // 2. Inspect legacy isolated child profile progress
  const rawChildProfile = storage.getItem("safesteps_isolated_profile_v2_child");
  if (rawChildProfile) {
    try {
      const parsed = JSON.parse(rawChildProfile) as LegacySavedProfileShape;
      const lessons = Array.isArray(parsed.lessons) ? parsed.lessons : [];
      const completedIds = lessons
        .filter((l) => l.status === "completed")
        .map((l) => l.id);
      const hasGirlsProgress = lessons.some(
        (l) =>
          l.id.startsWith("girl-") &&
          (l.status === "completed" || (l.progressPercent ?? 0) > 0)
      );
      const hasBoysProgress = lessons.some(
        (l) =>
          l.id.startsWith("boy-") &&
          (l.status === "completed" || (l.progressPercent ?? 0) > 0)
      );
      const hasSharedExtra = completedIds.some(
        (id) => !SEED_CHILD_COMPLETED_IDS.has(id) && !id.startsWith("girl-") && !id.startsWith("boy-")
      );
      const savedChildPath = storage.getItem("safesteps_child_path_v1");

      const pathsToCreate: ChildLearningPath[] = [];
      if (hasGirlsProgress) pathsToCreate.push("girls");
      if (hasBoysProgress) pathsToCreate.push("boys");
      if (!hasGirlsProgress && !hasBoysProgress && hasSharedExtra) {
        if (savedChildPath === "girls" || savedChildPath === "boys") {
          pathsToCreate.push(savedChildPath);
        } else {
          skippedReasons.push(
            "Skipped shared-only legacy child progress without an explicit Girls/Boys path."
          );
        }
      }

      for (const path of pathsToCreate) {
        const pathLessons = lessons.filter(
          (l) =>
            !l.id.startsWith(path === "girls" ? "boy-" : "girl-")
        );
        const pathCompleted = pathLessons
          .filter((l) => l.status === "completed")
          .map((l) => l.id);
        const pathUnlocked = pathLessons
          .filter((l) => l.status === "current")
          .map((l) => l.id);
        const pctMap: Record<string, number> = {};
        for (const l of pathLessons) {
          if (typeof l.progressPercent === "number" && l.progressPercent > 0) {
            pctMap[l.id] = l.progressPercent;
          }
        }
        const earnedBadges = Array.isArray(parsed.badges)
          ? parsed.badges.filter((b) => b.earned).map((b) => b.id)
          : [];

        const space = createSpaceRecord({
          ageGroup: "child",
          childPath: path,
          avatarId: null,
          existingSpaces: workingSpaces,
          completedLessonIds: pathCompleted,
          lessonProgressById: pctMap,
          unlockedLessonIds: pathUnlocked,
          xpTotal: parsed.xpTotal ?? 0,
          earnedBadgeIds: earnedBadges,
          labelSuffix: " (Resumed)",
        });
        await backend.putSpace(space);
        workingSpaces.push(space);
        createdIds.push(space.id);
      }

      keysToClearAfterVerify.push("safesteps_isolated_profile_v2_child");
    } catch {
      skippedReasons.push("Could not parse legacy safesteps_isolated_profile_v2_child.");
    }
  }

  // 3. Inspect legacy isolated teen profile progress
  const rawTeenProfile = storage.getItem("safesteps_isolated_profile_v2_teen");
  if (rawTeenProfile) {
    try {
      const parsed = JSON.parse(rawTeenProfile) as LegacySavedProfileShape;
      const lessons = Array.isArray(parsed.lessons) ? parsed.lessons : [];
      const completedIds = lessons
        .filter((l) => l.status === "completed")
        .map((l) => l.id);
      const hasExtraProgress =
        completedIds.some((id) => !SEED_TEEN_COMPLETED_IDS.has(id)) ||
        lessons.some(
          (l) =>
            !SEED_TEEN_COMPLETED_IDS.has(l.id) &&
            (l.progressPercent ?? 0) > 0
        );

      if (hasExtraProgress) {
        const unlockedIds = lessons
          .filter((l) => l.status === "current")
          .map((l) => l.id);
        const pctMap: Record<string, number> = {};
        for (const l of lessons) {
          if (typeof l.progressPercent === "number" && l.progressPercent > 0) {
            pctMap[l.id] = l.progressPercent;
          }
        }
        const earnedBadges = Array.isArray(parsed.badges)
          ? parsed.badges.filter((b) => b.earned).map((b) => b.id)
          : [];

        const space = createSpaceRecord({
          ageGroup: "teen",
          childPath: null,
          avatarId: null,
          existingSpaces: workingSpaces,
          completedLessonIds: completedIds,
          lessonProgressById: pctMap,
          unlockedLessonIds: unlockedIds,
          xpTotal: parsed.xpTotal ?? 0,
          earnedBadgeIds: earnedBadges,
          labelSuffix: " (Resumed)",
        });
        await backend.putSpace(space);
        workingSpaces.push(space);
        createdIds.push(space.id);
      }

      keysToClearAfterVerify.push("safesteps_isolated_profile_v2_teen");
    } catch {
      skippedReasons.push("Could not parse legacy safesteps_isolated_profile_v2_teen.");
    }
  }

  // 4. Verify every newly created space can be read back from IndexedDB before clearing legacy keys
  for (const id of createdIds) {
    const verified = await backend.getSpace(id);
    if (!verified) {
      throw new Error(`Migration verification failed for space ${id}.`);
    }
  }

  return {
    createdIds,
    skippedReasons,
    keysToClearAfterVerify: Array.from(new Set(keysToClearAfterVerify)),
  };
}

/**
 * Safely and idempotently migrates legacy localStorage child/teen educational progress
 * into anonymous IndexedDB learning spaces without copying personal names, nicknames,
 * avatars, reflections, support requests, or AI tutor conversations, and removes
 * obsolete child identity keys and plaintext PINs after verification.
 */
export async function migrateLegacyLocalStorageToSpaces(
  backend: LearningSpaceBackend,
  storage: StorageLike
): Promise<{ migratedCount: number; skippedReasons: string[]; alreadyMigrated: boolean }> {
  const existingMeta = await backend.getMeta(LEGACY_MIGRATION_META_KEY);
  const existingCleanupMeta = await backend.getMeta(LEGACY_IDENTITY_CLEANUP_META_KEY);

  if (existingMeta?.status === "completed") {
    if (existingCleanupMeta?.status !== "completed") {
      // Handle upgrades where legacy_migration_v1 ran before Checkpoint 7.1 left identity/PIN keys behind
      const { createdIds, skippedReasons, keysToClearAfterVerify } =
        await migrateLegacyRecordsIntoBackend(backend, storage);
      for (const key of keysToClearAfterVerify) {
        storage.removeItem(key);
      }
      sanitizeParentEducatorStorage(storage);
      await backend.putMeta({
        key: LEGACY_IDENTITY_CLEANUP_META_KEY,
        status: "completed",
        migratedCount: createdIds.length,
        skippedReasons,
        migratedAt: new Date().toISOString(),
      });
    } else {
      sanitizeParentEducatorStorage(storage);
    }

    return {
      migratedCount: 0,
      skippedReasons: existingMeta.skippedReasons,
      alreadyMigrated: true,
    };
  }

  const { createdIds, skippedReasons, keysToClearAfterVerify } =
    await migrateLegacyRecordsIntoBackend(backend, storage);

  await backend.putMeta({
    key: LEGACY_MIGRATION_META_KEY,
    status: "completed",
    migratedCount: createdIds.length,
    skippedReasons,
    migratedAt: new Date().toISOString(),
  });
  await backend.putMeta({
    key: LEGACY_IDENTITY_CLEANUP_META_KEY,
    status: "completed",
    migratedCount: createdIds.length,
    skippedReasons,
    migratedAt: new Date().toISOString(),
  });

  // Clear only verified migrated child/teen keys and obsolete identity records (Adult vault keys stay untouched)
  for (const key of keysToClearAfterVerify) {
    storage.removeItem(key);
  }
  sanitizeParentEducatorStorage(storage);

  return {
    migratedCount: createdIds.length,
    skippedReasons,
    alreadyMigrated: false,
  };
}
