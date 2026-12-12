import { ChildLearningPath, LessonItem } from "@/types/dashboard";
import { childProfileData } from "./child";

export const CHILD_PATH_META: Record<
  ChildLearningPath,
  {
    id: ChildLearningPath;
    title: string;
    shortTitle: string;
    badgeLabel: string;
    description: string;
    shortDescription: string;
    highlight: string;
  }
> = {
  girls: {
    id: "girls",
    title: "Girls' Learning Path",
    shortTitle: "Girls' Path",
    badgeLabel: "Girls' Path",
    description:
      "20 organized lessons across 5 modules covering body safety, kinds of abuse, safe places, equality, and getting help.",
    shortDescription:
      "20 organized lessons across 5 modules on body safety, rights, and getting help.",
    highlight: "5 Modules • 20 Interactive Lessons with Selam",
  },
  boys: {
    id: "boys",
    title: "Boys' Learning Path",
    shortTitle: "Boys' Path",
    badgeLabel: "Boys' Path",
    description:
      "20 organized lessons across 5 modules covering feelings, body safety, speaking up, respect, and getting help.",
    shortDescription:
      "20 organized lessons across 5 modules on safety, respect, and getting help.",
    highlight: "5 Modules • 20 Interactive Lessons with Selam",
  },
};

export function getLessonsForChildPath(
  path: ChildLearningPath | null | undefined
): LessonItem[] {
  const scope: LessonItem["learningPathScope"] = path ?? "shared";
  return childProfileData.lessons.map((lesson, idx) => ({
    ...lesson,
    order: idx + 1,
    learningPathScope: scope,
    status: idx === 0 ? "current" : "locked",
    progressPercent: idx === 0 ? 10 : 0,
  }));
}
