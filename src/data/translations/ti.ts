import { TIGRINYA_ADULT_LESSONS } from "./ti/adult";
import { TIGRINYA_CHILD_LESSONS } from "./ti/child";
import { TIGRINYA_TEEN_LESSONS } from "./ti/teen";
import { LocaleLessonDictionary, LocalizedTeenContextBox } from "./types";

export const TIGRINYA_TEEN_CONTEXT: LocalizedTeenContextBox = {
  heading: "እቲ ጸገምን ሓሳብናን — ቁጽርታት ጾታዊ ዓመጽ ኢትዮጵያ",
  reviewBadge: "ብሕጋዊን ክኢላዊን ዝተረጋገጸ",
  facts: [
    "ካብ ዕድመአን 15 ክሳብ 49 ዝኾና ደቀንስትዮ 24% ኣካላዊ ዓመጽ በጺሑወን።",
    "ካብ ዕድመአን 15 ክሳብ 49 ዝኾና ደቀንስትዮ 8% ወሲባዊ ዓመጽ በጺሑወን።",
    "ዓመጽ ካብ በጽሖም ድማ 58% ንዝኾነ ሰብ ኣይነገሩን፣ ሓገዝውን ኣይደለዩን።",
  ],
};

export const TIGRINYA_LESSONS: LocaleLessonDictionary = {
  ...TIGRINYA_CHILD_LESSONS,
  ...TIGRINYA_TEEN_LESSONS,
  ...TIGRINYA_ADULT_LESSONS,
};
