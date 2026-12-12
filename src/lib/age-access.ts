import type {
  AdultTrack,
  AgeGroup,
  ChildLearningPath,
} from "@/types/dashboard";

export type AnonymousExperienceChoice =
  | "child-girls"
  | "child-boys"
  | "teen"
  | "adult-campus"
  | "adult-family";

export interface ExperienceTarget {
  ageGroup: AgeGroup;
  adultTrack: AdultTrack | null;
  childPath: ChildLearningPath | null;
}

export function getExperienceTarget(
  choice: AnonymousExperienceChoice
): ExperienceTarget {
  switch (choice) {
    case "child-girls":
      return { ageGroup: "child", adultTrack: null, childPath: "girls" };
    case "child-boys":
      return { ageGroup: "child", adultTrack: null, childPath: "boys" };
    case "teen":
      return { ageGroup: "teen", adultTrack: null, childPath: null };
    case "adult-campus":
      return { ageGroup: "adult", adultTrack: "campus-work", childPath: null };
    case "adult-family":
      return { ageGroup: "adult", adultTrack: "home-family", childPath: null };
  }
}

export function requiresAdultOrGuardianDeclaration({
  ageGroup,
  childSessionLocked,
  teenSessionLocked,
  targetGroup,
}: {
  ageGroup: AgeGroup;
  childSessionLocked: boolean;
  teenSessionLocked: boolean;
  targetGroup: AgeGroup;
}): boolean {
  if (childSessionLocked && targetGroup !== "child") {
    return true;
  }
  if ((teenSessionLocked || ageGroup === "teen") && targetGroup === "adult") {
    return true;
  }
  return false;
}

const CHILD_ALLOWED_PREFIXES = [
  "/dashboard",
  "/learning-path",
  "/lessons",
  "/ai-tutor",
  "/community",
  "/help-support",
  "/settings",
  "/accessibility",
];

const TEEN_BLOCKED_PREFIXES = [
  "/parent-educator",
  "/moderator",
  "/admin",
];

export function isLessonAllowedForAge(
  ageGroup: AgeGroup,
  lessonId: string
): boolean {
  if (!lessonId) return false;
  if (ageGroup === "child") {
    return !lessonId.startsWith("teen-") && !lessonId.startsWith("adult-");
  }
  if (ageGroup === "teen") {
    return (
      !lessonId.startsWith("adult-") &&
      !lessonId.startsWith("child-") &&
      !lessonId.startsWith("girl-") &&
      !lessonId.startsWith("boy-")
    );
  }
  return true;
}

export function isRouteAllowedForAge(
  ageGroup: AgeGroup,
  pathname: string
): boolean {
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");

  if (
    normalized === "/" ||
    normalized === "/login" ||
    normalized === "/yourspace" ||
    normalized === "/register"
  ) {
    return true;
  }

  if (normalized.startsWith("/lessons/")) {
    const lessonId = normalized.slice("/lessons/".length).split("/")[0] ?? "";
    return isLessonAllowedForAge(ageGroup, lessonId);
  }

  if (ageGroup === "child") {
    return CHILD_ALLOWED_PREFIXES.some(
      (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`)
    );
  }

  if (ageGroup === "teen") {
    return !TEEN_BLOCKED_PREFIXES.some(
      (prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`)
    );
  }

  return true;
}

export type SwitchConfirmationKind =
  | "none"
  | "confirm-switch"
  | "adult-18-declaration";

export function evaluateExperienceSwitch(input: {
  sessionActive: boolean;
  currentAgeGroup: AgeGroup;
  currentChildPath: ChildLearningPath | null;
  currentAdultTrack: AdultTrack | null;
  childSessionLocked?: boolean;
  teenSessionLocked?: boolean;
  targetAgeGroup: AgeGroup;
  targetChildPath?: ChildLearningPath | null;
  targetAdultTrack?: AdultTrack | null;
}): SwitchConfirmationKind {
  if (!input.sessionActive) {
    return "none";
  }

  const sameAge = input.currentAgeGroup === input.targetAgeGroup;
  if (sameAge) {
    if (
      input.currentAgeGroup === "child" &&
      input.targetChildPath &&
      input.currentChildPath &&
      input.targetChildPath !== input.currentChildPath
    ) {
      return "confirm-switch";
    }
    if (
      input.currentAgeGroup === "adult" &&
      input.targetAdultTrack &&
      input.currentAdultTrack &&
      input.targetAdultTrack !== input.currentAdultTrack
    ) {
      return "confirm-switch";
    }
    return "none";
  }

  if (
    (input.currentAgeGroup === "teen" || input.teenSessionLocked) &&
    input.targetAgeGroup === "adult"
  ) {
    return "adult-18-declaration";
  }

  return "confirm-switch";
}

export function getAllowedAgeSwitchTargets(ageGroup: AgeGroup): AgeGroup[] {
  if (ageGroup === "child") return ["child"];
  if (ageGroup === "teen") return ["teen"];
  return ["child", "teen", "adult"];
}
