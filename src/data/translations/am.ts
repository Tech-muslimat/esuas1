import { AMHARIC_ADULT_LESSONS } from "./am/adult";
import { AMHARIC_CHILD_LESSONS } from "./am/child";
import { AMHARIC_TEEN_LESSONS } from "./am/teen";
import { LocaleLessonDictionary, LocalizedTeenContextBox } from "./types";

export const AMHARIC_TEEN_CONTEXT: LocalizedTeenContextBox = {
  heading: "የኢትዮጵያ ሁኔታ መግለጫ (ረቂቅ — የሕግ ግምገማ በመጠባበቅ ላይ)",
  reviewBadge: "ረቂቅ — በሕግ ባለሙያና በሕፃናት ጥበቃ ባለሙያ መረጋገጥ አለበት",
  facts: [
    "ዕድሜያቸው ከ15 እስከ 49 ከሆኑ ሴቶች መካከል 24% አካላዊ ጥቃት፣ 8% ደግሞ ወሲባዊ ጥቃት ደርሶባቸዋል፤ ጥቃት ከደረሰባቸው ውስጥ 58% የሚሆኑት ለማንም አልተናገሩም፤ እርዳታም አልፈለጉም።",
    "የተሻሻለው የቤተሰብ ሕግ ዝቅተኛውን የጋብቻ ዕድሜ 18 ዓመት አድርጓል፤ ጋብቻም በነጻ ፈቃድ ላይ መመሥረት አለበት።",
    "ሕገ መንግሥቱ የሴቶች መብቶች (አንቀጽ 35) እና የሕፃናት መብቶች (አንቀጽ 36) ይጠብቃል።",
    "ጎጂ ልማዳዊ ድርጊቶች (ጠለፋ፣ ሴት ልጅ ግርዛት FGM እና የግዳጅ ጋብቻ) በወንጀል ሕጉ መሠረት ወንጀል ናቸው።",
    "ለታመነ ሰው ወይም ለእርዳታ መስመር መናገር የመጀመሪያው የደኅንነት እርምጃ ነው።",
  ],
};

export const AMHARIC_LESSONS: LocaleLessonDictionary = {
  ...AMHARIC_CHILD_LESSONS,
  ...AMHARIC_TEEN_LESSONS,
  ...AMHARIC_ADULT_LESSONS,
};
