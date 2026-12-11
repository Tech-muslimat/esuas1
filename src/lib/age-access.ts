import { AgeGroup } from "@/types/dashboard";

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

export function getAllowedAgeSwitchTargets(ageGroup: AgeGroup): AgeGroup[] {
  if (ageGroup === "child") return ["child"];
  if (ageGroup === "teen") return ["teen"];
  return ["child", "teen", "adult"];
}
