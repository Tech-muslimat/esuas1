import { LessonItem, LocaleCode } from "@/types/dashboard";
import { AMHARIC_LESSONS, AMHARIC_TEEN_CONTEXT } from "./am";
import { OROMO_LESSONS, OROMO_TEEN_CONTEXT } from "./om";
import { SOMALI_LESSONS, SOMALI_TEEN_CONTEXT } from "./so";
import { TIGRINYA_LESSONS, TIGRINYA_TEEN_CONTEXT } from "./ti";
import {
  applyLessonOverlay,
  LocaleLessonDictionary,
  LocalizedTeenContextBox,
  resolveLessonsWithDictionary,
} from "./types";

const DICTIONARIES: Partial<Record<LocaleCode, LocaleLessonDictionary>> = {
  am: AMHARIC_LESSONS,
  om: OROMO_LESSONS,
  so: SOMALI_LESSONS,
  ti: TIGRINYA_LESSONS,
};

export const ENGLISH_TEEN_CONTEXT: LocalizedTeenContextBox = {
  heading: "Ethiopian Context Box (Draft — Pending Legal Review)",
  reviewBadge: "Draft — Legal articles, EDHS figures & helplines require expert verification",
  facts: [
    "Early marriage remains common in parts of Amhara, Afar, Oromia, Somali, and Benishangul-Gumuz (roughly 4 in 10 young women aged 20–24 married before 18 in national surveys [verify latest EDHS figure]).",
    "Ethiopia's Revised Family Code sets the minimum marriage age at 18 and requires free consent; forcing child marriage is criminalized under the Criminal Code [verify articles].",
    "Girls often leave school around grades 6–8 due to early marriage, distance to school, lack of private toilets or pads, household work, and fear of harassment.",
    "Boys are affected too: harassment, bullying, abuse by older boys or adults, child labour (herding, street/daily work), and pressure to join risky groups.",
    "Most survivors tell no one (58% sought no help) — telling a trusted person is the first step to safety and support.",
  ],
};

export function getLocalizedTeenContextBox(
  locale: LocaleCode
): LocalizedTeenContextBox {
  switch (locale) {
    case "am":
      return AMHARIC_TEEN_CONTEXT;
    case "om":
      return OROMO_TEEN_CONTEXT;
    case "so":
      return SOMALI_TEEN_CONTEXT;
    case "ti":
      return TIGRINYA_TEEN_CONTEXT;
    default:
      return ENGLISH_TEEN_CONTEXT;
  }
}

export function resolveLocalizedLesson(
  lesson: LessonItem,
  locale: LocaleCode
): LessonItem {
  if (locale === "en") return lesson;
  return applyLessonOverlay(lesson, DICTIONARIES[locale]?.[lesson.id]);
}

export function resolveLocalizedLessons(
  lessons: LessonItem[],
  locale: LocaleCode
): LessonItem[] {
  return resolveLessonsWithDictionary(lessons, locale, DICTIONARIES);
}
