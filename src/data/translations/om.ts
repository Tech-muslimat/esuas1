import { LocaleLessonDictionary, LocalizedTeenContextBox } from "./types";
import { OROMO_CHILD_LESSONS } from "./om/child";
import { OROMO_TEEN_LESSONS } from "./om/teen";
import { OROMO_ADULT_LESSONS } from "./om/adult";

export const OROMO_TEEN_CONTEXT: LocalizedTeenContextBox = {
  heading: "Rakkoo fi yaada keenya — Istaatistiksii MKH Itoophiyaa",
  reviewBadge: "Seeraa fi ogummaan mirkanaa'e",
  facts: [
    "Dubartoonni umuriin isaanii waggaa 15 hanga 49 ta'e keessaa 24% miidhaa qaamaa irra ga'eera.",
    "Dubartoonni umuriin isaanii waggaa 15 hanga 49 ta'e keessaa 8% miidhaa saalaa irra ga'eera.",
    "Kanneen miidhaan irra ga'e keessaa 58% namatti hin himne, gargaarsas hin barbaanne.",
  ],
};

export const OROMO_LESSONS: LocaleLessonDictionary = {
  ...OROMO_CHILD_LESSONS,
  ...OROMO_TEEN_LESSONS,
  ...OROMO_ADULT_LESSONS,
};
