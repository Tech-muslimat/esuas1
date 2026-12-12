import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  applySpaceProgressToLessons,
  createMemorySpaceBackend,
  createSpaceRecord,
  LEGACY_MIGRATION_META_KEY,
  migrateLegacyLocalStorageToSpaces,
  type StorageLike,
} from "../src/lib/learning-spaces-db.ts";
import {
  applyLessonCompletionToSnapshot,
  createInitialSnapshot,
  getGuestBucketKey,
} from "../src/lib/learning-spaces-runtime.ts";
import type { LessonItem } from "../src/types/dashboard.ts";

const ROOT = path.resolve(import.meta.dirname, "..");

function readSrc(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const map = new Map<string, string>(Object.entries(initial));
  return {
    getItem(key) {
      return map.get(key) ?? null;
    },
    setItem(key, value) {
      map.set(key, value);
    },
    removeItem(key) {
      map.delete(key);
    },
  };
}

function makeSampleChildLessons(): LessonItem[] {
  const mk = (
    id: string,
    moduleId: string,
    moduleTitle: string,
    scope: "shared" | "girls" | "boys",
    status: "completed" | "current" | "locked"
  ): LessonItem => ({
    id,
    order: 1,
    moduleId,
    moduleTitle,
    learningPathScope: scope,
    title: id,
    shortDescription: id,
    moduleTag: scope,
    durationMinutes: 5,
    xpReward: 100,
    candyReward: 1,
    status,
    progressPercent: status === "completed" ? 100 : 0,
    illustrationType: "story",
    offlineReady: true,
    learningObjectives: ["obj"],
    slides: [{ title: "s1", body: "b1", keyTakeaway: "k1" }],
    activity: { type: "scenario", title: "act", prompt: "p" },
    transcript: "t",
    quiz: [],
  });

  return [
    mk("child-1", "child-mod-1", "Shared", "shared", "completed"),
    mk("child-2", "child-mod-1", "Shared", "shared", "current"),
    mk("child-3", "child-mod-1", "Shared", "shared", "locked"),
    mk("girl-1", "girls-confidence", "Girls Mod 1", "girls", "current"),
    mk("girl-2", "girls-confidence", "Girls Mod 1", "girls", "locked"),
    mk("boy-1", "boys-mod-1", "Boys Mod 1", "boys", "current"),
    mk("boy-2", "boys-mod-1", "Boys Mod 1", "boys", "locked"),
  ];
}

function makeSampleTeenLessons(): LessonItem[] {
  const mk = (
    id: string,
    moduleId: string,
    status: "completed" | "current" | "locked"
  ): LessonItem => ({
    id,
    order: 1,
    moduleId,
    moduleTitle: moduleId,
    title: id,
    shortDescription: id,
    moduleTag: moduleId,
    durationMinutes: 8,
    xpReward: 120,
    status,
    progressPercent: status === "completed" ? 100 : 0,
    illustrationType: "peer",
    offlineReady: true,
    learningObjectives: ["obj"],
    slides: [{ title: "s1", body: "b1", keyTakeaway: "k1" }],
    activity: { type: "scenario", title: "act", prompt: "p" },
    transcript: "t",
    quiz: [],
  });

  return [
    mk("teen-1", "teen-mod-1", "completed"),
    mk("teen-2", "teen-mod-1", "completed"),
    mk("teen-3", "teen-mod-1", "current"),
    mk("teen-4", "teen-mod-2", "current"),
    mk("teen-5", "teen-mod-2", "locked"),
  ];
}

describe("Phase 2: Optional Anonymous Learning Spaces", () => {
  it("1. supports guest access without creating a saved space", async () => {
    const backend = createMemorySpaceBackend();
    const lessons = makeSampleChildLessons().filter((l) => l.learningPathScope !== "boys");
    const guestSnap = createInitialSnapshot("child", {
      lessons,
      xpTotal: 290,
      badges: [{ id: "cb-1", title: "b1", description: "", earned: true, iconName: "sparkles", xpBonus: 0 }],
    });

    const res = applyLessonCompletionToSnapshot(guestSnap, lessons, "girl-1", "child");
    assert.equal(res.unlockedNextId, "girl-2");
    assert.equal(res.xpGained, 100);
    assert.equal((await backend.listSpaces()).length, 0);
  });

  it("2 & 3. creates optional spaces with neutral labels, optional avatars, and supports multiple spaces", async () => {
    const backend = createMemorySpaceBackend();
    const s1 = createSpaceRecord({
      ageGroup: "child",
      childPath: "girls",
      avatarId: null,
      existingSpaces: [],
      completedLessonIds: ["child-1", "girl-1"],
      xpTotal: 390,
    });
    await backend.putSpace(s1);

    const existing = await backend.listSpaces();
    const s2 = createSpaceRecord({
      ageGroup: "child",
      childPath: "girls",
      avatarId: "star",
      existingSpaces: existing,
      completedLessonIds: ["child-1"],
      xpTotal: 290,
    });
    await backend.putSpace(s2);

    const all = await backend.listSpaces();
    assert.equal(all.length, 2);
    assert.notEqual(s1.id, s2.id);
    assert.equal(s1.label, "Girls' Space #1");
    assert.equal(s2.label, "Girls' Space #2");
    assert.equal(s1.avatarId, null);
    assert.equal(s2.avatarId, "star");
  });

  it("4. separates Girls' and Boys' progress cleanly", async () => {
    const girlsLessons = makeSampleChildLessons().filter((l) => l.learningPathScope !== "boys");
    const boysLessons = makeSampleChildLessons().filter((l) => l.learningPathScope !== "girls");

    assert.notEqual(getGuestBucketKey("child", "girls"), getGuestBucketKey("child", "boys"));

    const girlsSpace = createSpaceRecord({
      ageGroup: "child",
      childPath: "girls",
      completedLessonIds: ["child-1", "girl-1", "girl-2"],
      xpTotal: 490,
    });
    const boysSpace = createSpaceRecord({
      ageGroup: "child",
      childPath: "boys",
      completedLessonIds: ["child-1"],
      xpTotal: 290,
    });

    const resolvedGirls = applySpaceProgressToLessons(girlsLessons, girlsSpace);
    const resolvedBoys = applySpaceProgressToLessons(boysLessons, boysSpace);

    assert.equal(resolvedGirls.find((l) => l.id === "girl-1")?.status, "completed");
    assert.equal(resolvedGirls.find((l) => l.id === "girl-2")?.status, "completed");
    assert.equal(resolvedBoys.find((l) => l.id === "boy-1")?.status, "current");
    assert.equal(resolvedBoys.find((l) => l.id === "boy-2")?.status, "locked");
  });

  it("5. separates child and teen spaces", async () => {
    const backend = createMemorySpaceBackend();
    const childSpace = createSpaceRecord({
      ageGroup: "child",
      childPath: "boys",
      completedLessonIds: ["child-1", "boy-1"],
      xpTotal: 390,
    });
    const teenSpace = createSpaceRecord({
      ageGroup: "teen",
      childPath: null,
      completedLessonIds: ["teen-1", "teen-2", "teen-3"],
      xpTotal: 520,
    });
    await backend.putSpace(childSpace);
    await backend.putSpace(teenSpace);

    const spaces = await backend.listSpaces();
    const childOnly = spaces.filter((s) => s.ageGroup === "child");
    const teenOnly = spaces.filter((s) => s.ageGroup === "teen");

    assert.equal(childOnly.length, 1);
    assert.equal(teenOnly.length, 1);
    assert.equal(teenOnly[0].childPath, null);
    assert.equal(childOnly[0].childPath, "boys");
  });

  it("6 & 7. selects, resumes, and persists progress across reload without auto-opening on fresh entry", async () => {
    const backend = createMemorySpaceBackend();
    const teenLessons = makeSampleTeenLessons();
    const teenSpace = createSpaceRecord({
      ageGroup: "teen",
      childPath: null,
      completedLessonIds: ["teen-1", "teen-2"],
      xpTotal: 270,
    });
    const completion = applyLessonCompletionToSnapshot(teenSpace, teenLessons, "teen-4", "teen");
    const updatedSpace = { ...teenSpace, ...completion.nextSnapshot };
    await backend.putSpace(updatedSpace);

    // Reload simulation using backend + session pointer
    const reloaded = await backend.getSpace(updatedSpace.id);
    assert.ok(reloaded);
    const resumedLessons = applySpaceProgressToLessons(teenLessons, reloaded);
    assert.equal(resumedLessons.find((l) => l.id === "teen-4")?.status, "completed");
    assert.equal(resumedLessons.find((l) => l.id === "teen-5")?.status, "current");

    // Verify store clears activeSpaceId on fresh enterLearningPath
    const storeSrc = readSrc("src/hooks/useSafeStepsStore.tsx");
    assert.match(storeSrc, /sessionStorage\.removeItem\(ACTIVE_SPACE_SESSION_KEY\)/);
  });

  it("8. deletes a space and removes its associated progress", async () => {
    const backend = createMemorySpaceBackend();
    const s = createSpaceRecord({
      ageGroup: "teen",
      childPath: null,
      completedLessonIds: ["teen-1", "teen-2", "teen-3"],
      xpTotal: 400,
    });
    await backend.putSpace(s);
    assert.ok(await backend.getSpace(s.id));

    await backend.deleteSpace(s.id);
    assert.equal(await backend.getSpace(s.id), null);
    assert.equal((await backend.listSpaces()).length, 0);
  });

  it("9. allows skipping the save invitation and continuing as guest", () => {
    const inviteSrc = readSrc("src/components/spaces/SaveProgressInvite.tsx");
    assert.match(inviteSrc, /Continue as guest/);
    assert.match(inviteSrc, /dismissSaveInvite/);
    assert.match(inviteSrc, /completely optional/i);
  });

  it("10. sends no data to backend and persists no personal/sensitive fields in learning spaces", () => {
    const dbSrc = readSrc("src/lib/learning-spaces-db.ts");
    const inviteSrc = readSrc("src/components/spaces/SaveProgressInvite.tsx");
    const dialogSrc = readSrc("src/components/spaces/LearningSpacesDialog.tsx");

    assert.doesNotMatch(dbSrc, /fetch\(/);
    assert.doesNotMatch(dbSrc, /supabase/i);
    assert.doesNotMatch(inviteSrc, /<input|Input/);
    assert.doesNotMatch(dialogSrc, /<input|Input/);
    assert.doesNotMatch(dbSrc, /privateReflections|voluntarySupportRequests|selectedAnswers/);
  });

  it("11. migrates legacy localStorage child/teen progress safely, idempotently, and without personal names", async () => {
    const backend = createMemorySpaceBackend();
    const storage = createMemoryStorage({
      safesteps_managed_children_v1: JSON.stringify([
        { id: "c-legacy-1", nickname: "SecretRealName", age: 8, learningPath: "girls", avatarId: "lion" },
      ]),
      safesteps_child_progress_by_id_v1: JSON.stringify({
        "c-legacy-1": {
          lessonStatusById: { "child-1": "completed", "girl-1": "completed", "girl-2": "current" },
          lessonPercentById: { "child-1": 100, "girl-1": 100, "girl-2": 20 },
          xpTotal: 390,
          earnedBadgeIds: ["cb-1"],
          awardedCandyLessonIds: ["mod:girls-confidence"],
        },
      }),
      safesteps_isolated_profile_v2_teen: JSON.stringify({
        ageGroup: "teen",
        displayName: "Real Teen Name",
        xpTotal: 500,
        lessons: [
          { id: "teen-1", status: "completed", progressPercent: 100 },
          { id: "teen-2", status: "completed", progressPercent: 100 },
          { id: "teen-3", status: "completed", progressPercent: 100 },
          { id: "teen-4", status: "current", progressPercent: 50 },
        ],
        badges: [{ id: "tb-1", earned: true }],
        privateReflections: [{ id: "r1", text: "sensitive private note" }],
      }),
      safesteps_isolated_profile_v2_adult: JSON.stringify({ ageGroup: "adult", xpTotal: 150 }),
    });

    const first = await migrateLegacyLocalStorageToSpaces(backend, storage);
    assert.equal(first.alreadyMigrated, false);
    assert.equal(first.migratedCount, 2);

    const spaces = await backend.listSpaces();
    assert.equal(spaces.length, 2);
    const serialized = JSON.stringify(spaces);
    assert.doesNotMatch(serialized, /SecretRealName/);
    assert.doesNotMatch(serialized, /Real Teen Name/);
    assert.doesNotMatch(serialized, /sensitive private note/);
    assert.equal(spaces.every((s) => s.avatarId === null), true);

    // Migrated keys cleared after verification, Adult untouched
    assert.equal(storage.getItem("safesteps_child_progress_by_id_v1"), null);
    assert.equal(storage.getItem("safesteps_isolated_profile_v2_teen"), null);
    assert.ok(storage.getItem("safesteps_isolated_profile_v2_adult"));

    // Idempotent second run produces zero duplicates
    const second = await migrateLegacyLocalStorageToSpaces(backend, storage);
    assert.equal(second.alreadyMigrated, true);
    assert.equal(second.migratedCount, 0);
    assert.equal((await backend.listSpaces()).length, 2);
    assert.ok(await backend.getMeta(LEGACY_MIGRATION_META_KEY));
  });

  it("12. preserves existing module rewards, candy jar, and mission unlocks", () => {
    const girlsLessons = makeSampleChildLessons().filter((l) => l.learningPathScope !== "boys");
    const snap = createInitialSnapshot("child", {
      lessons: girlsLessons,
      xpTotal: 290,
      badges: [],
    });

    // Complete girl-1 (1 of 2 in girls-confidence) -> unlocks girl-2, 0 candies yet
    const r1 = applyLessonCompletionToSnapshot(snap, girlsLessons, "girl-1", "child");
    assert.equal(r1.unlockedNextId, "girl-2");
    assert.equal(r1.candyGained, 0);
    assert.equal(r1.nextSnapshot.xpTotal, 390);

    // Complete girl-2 (2 of 2 in girls-confidence) -> awards 1 module candy + badge!
    const updatedLessons = applySpaceProgressToLessons(girlsLessons, {
      ...r1.nextSnapshot,
      ageGroup: "child",
      childPath: "girls",
    });
    const r2 = applyLessonCompletionToSnapshot(
      r1.nextSnapshot,
      updatedLessons,
      "girl-2",
      "child"
    );
    assert.equal(r2.candyGained, 1);
    assert.equal(r2.completedModuleTitle, "Girls Mod 1");
    assert.ok(r2.nextSnapshot.awardedCandyModuleIds.includes("mod:girls-confidence"));
    assert.ok(r2.nextSnapshot.earnedBadgeIds.includes("mod-badge-girls-confidence"));
  });
});
