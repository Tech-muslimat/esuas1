import { LocaleLessonDictionary, LocalizedTeenContextBox } from "./types";
import { SOMALI_CHILD_LESSONS } from "./so/child";
import { SOMALI_TEEN_LESSONS } from "./so/teen";
import { SOMALI_ADULT_LESSONS } from "./so/adult";

export const SOMALI_TEEN_CONTEXT: LocalizedTeenContextBox = {
  heading: "Dhibaatada iyo fikradeenna — Tirooyinka RKJ Itoobiya",
  reviewBadge: "Sharci ahaan iyo khabiir ahaan la xaqiijiyey",
  facts: [
    "Haweenka da'doodu u dhexeyso 15–49 jir, 24% waxay la kulmeen rabshad jidh.",
    "Haweenka da'doodu u dhexeyso 15–49 jir, 8% waxay la kulmeen rabshad galmo.",
    "Kuwa la kulmay rabshada, 58% qofna ma u sheegin, caawimaadna ma raadsan.",
  ],
};

export const SOMALI_LESSONS: LocaleLessonDictionary = {
  ...SOMALI_CHILD_LESSONS,
  ...SOMALI_TEEN_LESSONS,
  ...SOMALI_ADULT_LESSONS,
};
