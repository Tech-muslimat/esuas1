import type {
  AgeGroup,
  AgeGroupProfile,
  AnonymousLearningSpace,
  ChildLearningPath,
  LessonItem,
  StorybookProgressMap,
} from "../types/dashboard.ts";

export type GuestProgressBucketKey =
  | "child-girls"
  | "child-boys"
  | "child-shared"
  | "teen";

export interface ProgressSnapshot {
  completedLessonIds: string[];
  lessonProgressById: Record<string, number>;
  unlockedLessonIds: string[];
  xpTotal: number;
  earnedBadgeIds: string[];
  awardedCandyModuleIds: string[];
  unlockedMissionIds: string[];
}

export type GuestProgressMap = Partial<Record<GuestProgressBucketKey, ProgressSnapshot>>;

export function getGuestBucketKey(
  ageGroup: "child" | "teen",
  childPath: ChildLearningPath | null
): GuestProgressBucketKey {
  if (ageGroup === "teen") return "teen";
  if (childPath === "girls") return "child-girls";
  if (childPath === "boys") return "child-boys";
  return "child-shared";
}

export function createInitialSnapshot(
  ageGroup: "child" | "teen",
  baseProfile: Pick<AgeGroupProfile, "lessons" | "xpTotal" | "badges">
): ProgressSnapshot {
  const completedLessonIds = baseProfile.lessons
    .filter((l) => l.status === "completed")
    .map((l) => l.id);
  const unlockedLessonIds = baseProfile.lessons
    .filter((l) => l.status === "current")
    .map((l) => l.id);
  const lessonProgressById: Record<string, number> = {};
  for (const l of baseProfile.lessons) {
    if (l.progressPercent > 0) {
      lessonProgressById[l.id] = l.progressPercent;
    }
  }
  const earnedBadgeIds = baseProfile.badges.filter((b) => b.earned).map((b) => b.id);

  return {
    completedLessonIds,
    lessonProgressById,
    unlockedLessonIds,
    xpTotal: baseProfile.xpTotal,
    earnedBadgeIds,
    awardedCandyModuleIds: [],
    unlockedMissionIds: ageGroup === "child" ? ["mission-1"] : [],
  };
}

export function applyLessonProgressToSnapshot(
  snapshot: ProgressSnapshot,
  lessonId: string,
  percent: number
): ProgressSnapshot {
  if (snapshot.completedLessonIds.includes(lessonId)) {
    return snapshot;
  }
  const prevPct = snapshot.lessonProgressById[lessonId] ?? 0;
  if (percent <= prevPct) return snapshot;
  return {
    ...snapshot,
    lessonProgressById: {
      ...snapshot.lessonProgressById,
      [lessonId]: percent,
    },
  };
}

export function filterSpacesForCurrentPath(
  spaces: AnonymousLearningSpace[],
  context: {
    ageGroup: AgeGroup;
    childPath: ChildLearningPath | null;
  }
): AnonymousLearningSpace[] {
  if (context.ageGroup === "teen") {
    return spaces.filter((s) => s.ageGroup === "teen");
  }
  if (context.ageGroup === "child") {
    if (context.childPath !== "girls" && context.childPath !== "boys") {
      return [];
    }
    return spaces.filter(
      (s) => s.ageGroup === "child" && s.childPath === context.childPath
    );
  }
  return [];
}

export function canAccessLearningSpace(
  space: Pick<AnonymousLearningSpace, "ageGroup" | "childPath"> | null | undefined,
  context: {
    ageGroup: AgeGroup;
    childPath: ChildLearningPath | null;
  }
): boolean {
  if (!space) return false;
  if (space.ageGroup !== context.ageGroup) return false;
  if (context.ageGroup === "child") {
    if (context.childPath !== "girls" && context.childPath !== "boys") {
      return false;
    }
    return space.childPath === context.childPath;
  }
  if (context.ageGroup === "teen") {
    return true;
  }
  return false;
}

export function resolveRestorableSpace(
  spaces: AnonymousLearningSpace[],
  sessionSpaceId: string | null | undefined,
  restoredSession:
    | {
        active: boolean;
        ageGroup: AgeGroup | null;
        childPath: ChildLearningPath | null;
      }
    | null
    | undefined
): AnonymousLearningSpace | null {
  if (!restoredSession?.active || !restoredSession.ageGroup || !sessionSpaceId) {
    return null;
  }
  const matched = spaces.find((s) => s.id === sessionSpaceId) ?? null;
  if (!matched) return null;
  return canAccessLearningSpace(matched, {
    ageGroup: restoredSession.ageGroup,
    childPath: restoredSession.childPath,
  })
    ? matched
    : null;
}

export function applyStorybookProgressToMap(
  prevMap: StorybookProgressMap | undefined,
  bookId: string,
  pageIndex: number,
  totalPages: number
): StorybookProgressMap {
  const safePrev = prevMap ?? {};
  const existing = safePrev[bookId];
  const safePageIndex = Math.max(0, pageIndex);
  const isLast = totalPages > 0 && safePageIndex >= totalPages - 1;
  const nextCompleted = Boolean(existing?.completed) || isLast;
  const nextLastPage = Math.max(existing?.lastPage ?? 0, safePageIndex);

  if (
    existing &&
    existing.lastPage === nextLastPage &&
    existing.completed === nextCompleted
  ) {
    return safePrev;
  }

  return {
    ...safePrev,
    [bookId]: {
      lastPage: nextLastPage,
      completed: nextCompleted,
    },
  };
}

export function applyLessonCompletionToSnapshot(
  snapshot: ProgressSnapshot,
  lessons: LessonItem[],
  lessonId: string,
  ageGroup: "child" | "teen"
): {
  nextSnapshot: ProgressSnapshot;
  unlockedNextId: string | null;
  xpGained: number;
  candyGained: number;
  completedModuleTitle: string | null;
} {
  const targetIndex = lessons.findIndex((l) => l.id === lessonId);
  if (targetIndex === -1) {
    return {
      nextSnapshot: snapshot,
      unlockedNextId: null,
      xpGained: 0,
      candyGained: 0,
      completedModuleTitle: null,
    };
  }

  const targetLesson = lessons[targetIndex];
  const wasAlreadyCompleted =
    targetLesson.status === "completed" ||
    snapshot.completedLessonIds.includes(lessonId);
  const xpGained = wasAlreadyCompleted ? 0 : targetLesson.xpReward;

  let nextTarget: LessonItem | undefined;
  if (ageGroup === "child") {
    const targetScope = targetLesson.learningPathScope ?? "shared";
    nextTarget = lessons
      .slice(targetIndex + 1)
      .find((l) => (l.learningPathScope ?? "shared") === targetScope);
  } else {
    nextTarget =
      lessons
        .slice(targetIndex + 1)
        .find((l) => l.status === "locked" && l.moduleId === targetLesson.moduleId) ??
      lessons.slice(targetIndex + 1).find((l) => l.status === "locked");
  }

  const unlockedNextId =
    nextTarget && nextTarget.status === "locked" ? nextTarget.id : null;

  const completedSet = new Set(snapshot.completedLessonIds);
  completedSet.add(lessonId);

  const unlockedSet = new Set(snapshot.unlockedLessonIds);
  if (unlockedNextId) {
    unlockedSet.add(unlockedNextId);
  }

  const nextProgressById: Record<string, number> = {
    ...snapshot.lessonProgressById,
    [lessonId]: 100,
  };
  if (unlockedNextId) {
    nextProgressById[unlockedNextId] = Math.max(
      nextProgressById[unlockedNextId] ?? 0,
      10
    );
  }

  const earnedSet = new Set(snapshot.earnedBadgeIds);
  if (ageGroup === "child") {
    if (lessonId === "child-1") earnedSet.add("cb-1");
    if (lessonId === "child-2") earnedSet.add("cb-2");
    if (completedSet.size >= 2) earnedSet.add("cb-3");
  } else if (completedSet.size >= 2) {
    earnedSet.add("tb-3");
  }

  let candyGained = 0;
  let completedModuleTitle: string | null = null;
  const awardedCandySet = new Set(snapshot.awardedCandyModuleIds);

  if (ageGroup === "child") {
    const moduleLessons = lessons.filter((l) => l.moduleId === targetLesson.moduleId);
    const moduleKey = `mod:${targetLesson.moduleId}`;
    const wasModuleAlreadyComplete =
      moduleLessons.length > 0 && moduleLessons.every((l) => l.status === "completed");
    const isModuleNowComplete =
      moduleLessons.length > 0 &&
      moduleLessons.every((l) => l.id === lessonId || completedSet.has(l.id));

    if (!wasModuleAlreadyComplete && isModuleNowComplete) {
      completedModuleTitle = targetLesson.moduleTitle;
      earnedSet.add(`mod-badge-${targetLesson.moduleId}`);
    }
    if (isModuleNowComplete && !wasModuleAlreadyComplete && !awardedCandySet.has(moduleKey)) {
      candyGained = 1;
    }
    if (isModuleNowComplete) {
      awardedCandySet.add(moduleKey);
    }
  }

  const missionSet = new Set(snapshot.unlockedMissionIds);
  if (ageGroup === "child") {
    if (lessonId === "child-1") missionSet.add("mission-1");
    if (lessonId === "child-2") missionSet.add("mission-2");
    if (lessonId === "child-3") missionSet.add("mission-3");
  }

  return {
    nextSnapshot: {
      completedLessonIds: Array.from(completedSet),
      lessonProgressById: nextProgressById,
      unlockedLessonIds: Array.from(unlockedSet),
      xpTotal: snapshot.xpTotal + xpGained,
      earnedBadgeIds: Array.from(earnedSet),
      awardedCandyModuleIds: Array.from(awardedCandySet),
      unlockedMissionIds: Array.from(missionSet),
    },
    unlockedNextId,
    xpGained,
    candyGained,
    completedModuleTitle,
  };
}
