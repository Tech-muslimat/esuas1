import { LocaleCode } from "@/types/dashboard";

export interface UiDictionary {
  lessonPage: {
    dashboard: string;
    fullLearningPath: string;
    candies: string;
    min: string;
    lessonLocked: string;
    lessonLockedDesc: string;
    notFoundTitle: string;
    notFoundDesc: string;
    backToDashboard: string;
    returnToPath: string;
  };
  lessonPlayer: {
    childSteps: [string, string, string, string, string, string, string];
    teenSteps: [string, string, string, string, string, string, string];
    adultSteps: [string, string, string, string, string, string, string];
    learningObjectives: string;
    listen: string;
    transcript: string;
    audioTranscript: string;
    regionalLensTitle: string;
    charactersLabel: string;
    regionalDraftNote: string;
    exploreClueTitle: string;
    exploreClueBody: string;
    keyTakeaway: string;
    verificationNotice: string;
    previous: string;
    nextCard: string;
    interactiveActivity: string;
    writePrivateReflection: string;
    privateNotice: string;
    savedPrivately: string;
    savePrivateReflection: string;
    backToLesson: string;
    startQuiz: string;
    passToUnlockPrefix: string;
    xpSuffix: string;
    quizNote: string;
    reviewPrefix: string;
    reviewLesson: string;
    retryQuiz: string;
    checkAnswersUnlock: string;
    rememberChild: string;
    rememberTeen: string;
    rememberAdult: string;
    supportGuidanceLink: string;
    rightsLawsLink: string;
    rewardChildTitle: string;
    rewardOtherTitle: string;
    candyDropped: string;
    starsEarnedNeedModule: string;
    greatReviewChild: string;
    xpEarnedOther: string;
    greatReviewOther: string;
    moduleStarUnlocked: string;
    familyMissionUnlocked: string;
    nextLessonPrefix: string;
    learningPathBtn: string;
  };
  dashboards: {
    femalesSectionBadge: string;
    girlsSectionTitle: string;
    malesSectionBadge: string;
    boysSectionTitle: string;
    active: string;
    open: string;
    starsLabel: string;
    candiesLabel: string;
    candySingular: string;
    girlsPathTitle: string;
    boysPathTitle: string;
    sharedFoundationTitle: string;
    girlsHeroTitlePrefix: string;
    girlsHeroSuffix: string;
    girlsHeroSub: string;
    boysHeroTitlePrefix: string;
    boysHeroSuffix: string;
    boysHeroSub: string;
    legacyHeroPrefix: string;
    legacyHeroSuffix: string;
    legacyHeroSub: string;
    playPrefix: string;
    listenBtn: string;
    completeLabel: string;
    storiesLabel: string;
    fullStoryPath: string;
    confidenceTitle: string;
    confidenceSub: string;
    hearIt: string;
    nextPhrase: string;
    confidencePhrases: string[];
    emotionsTitle: string;
    emotionsSub: string;
    howFeelingPrompt: string;
    skipForNow: string;
    skippedNotice: string;
    showCheckIn: string;
    feelingsLabels: Record<"happy" | "calm" | "worried" | "frustrated" | "proud", { label: string; message: string }>;
    equalFoundationBadge: string;
    girlsMapTag: string;
    girlsMapTitle: string;
    boysMapTag: string;
    boysMapTitle: string;
    sharedMapTag: string;
    sharedMapTitle: string;
    rewardJarTag: string;
    candyJarSuffix: string;
    myCandyJar: string;
    moduleBadgeDone: string;
    lessonsLabel: string;
    storyStepDone: string;
    storyStepReady: string;
    storyStepLocked: string;
    unlockHintPrefix: string;
    moduleDonePrefix: string;
    moduleTodoPrefix: string;
    whoCanHelpTitle: string;
    askLumiTitle: string;
    myJourneyTitle: string;
    teenPrivatePill: string;
    teenDayStreak: string;
    teenLessonsLabel: string;
    teenHeroHeadline: string;
    teenHeroSub: string;
    teenDailyGoal: string;
    teenMastery: string;
    teenRegionalLabel: string;
    teenRegionalNote: string;
    teenContinue: string;
    teenCurriculumTag: string;
    teenModulesHeading: string;
    teenAllLessons: string;
    teenDoneLabel: string;
    teenPendingReview: string;
    teenOpenNext: string;
    teenReviewModule: string;
    teenCompanionTag: string;
    teenCompanionTitle: string;
    teenCompanionSub: string;
    teenStartChat: string;
    teenFullView: string;
    adultCampusTitle: string;
    adultFamilyTitle: string;
    adultSwitchTrack: string;
    adultContinueModule: string;
    adultFullCurriculum: string;
    adultModulesHeading: string;
    adultDoneOf: string;
    adultOpenNext: string;
    adultReview: string;
    adultMilestoneRecord: string;
    adultRightsLaws: string;
  };
}

const EN_UI: UiDictionary = {
  lessonPage: {
    dashboard: "Dashboard",
    fullLearningPath: "Full Learning Path",
    candies: "Candies",
    min: "min",
    lessonLocked: "Lesson Locked",
    lessonLockedDesc:
      "Complete and pass the previous lesson's quiz in this module to unlock this lesson.",
    notFoundTitle: "Lesson Not Found in Active Age Profile",
    notFoundDesc:
      "Each age group maintains isolated lessons. Return to your Dashboard or Learning Path to choose an available lesson.",
    backToDashboard: "Back to Dashboard",
    returnToPath: "Return to Learning Path",
  },
  lessonPlayer: {
    childSteps: ["Story", "Learn", "Explore", "Choose", "Quiz", "Remember", "Reward"],
    teenSteps: ["Situation", "Learn", "Explore", "Decision", "Quiz", "Remember", "Safe Help"],
    adultSteps: ["Scenario", "Issue", "Rights", "Activity", "Action Steps", "Assessment", "Resources"],
    learningObjectives: "Learning Objectives",
    listen: "Listen",
    transcript: "Transcript",
    audioTranscript: "Audio Transcript:",
    regionalLensTitle: "Regional Context Lens",
    charactersLabel: "Characters:",
    regionalDraftNote:
      "Draft regional adaptation — pending native translation and regional child-protection review.",
    exploreClueTitle: "Explore Clue",
    exploreClueBody:
      "Remember: you never have to face an unsafe problem alone—move to safety and tell a trusted adult!",
    keyTakeaway: "Key Takeaway:",
    verificationNotice: "Verification Notice:",
    previous: "Previous",
    nextCard: "Next Card",
    interactiveActivity: "Interactive Activity",
    writePrivateReflection: "Write a private reflection...",
    privateNotice: "Private to your profile only — never shared with parents or moderators.",
    savedPrivately: "Saved Privately",
    savePrivateReflection: "Save Private Reflection",
    backToLesson: "Back to Lesson",
    startQuiz: "Start Assessment Quiz",
    passToUnlockPrefix: "Pass this quiz to unlock the next lesson and earn",
    xpSuffix: "XP.",
    quizNote:
      "Note: Quiz scores check educational understanding only—never personal safety or experiences.",
    reviewPrefix: "Review:",
    reviewLesson: "Review Lesson",
    retryQuiz: "Retry Quiz",
    checkAnswersUnlock: "Check Answers & Unlock",
    rememberChild: "6. Remember — Your Safe Plan",
    rememberTeen: "Remember & Safe Action Card",
    rememberAdult: "Practical Action Steps & Resources",
    supportGuidanceLink: "Support & Help Guidance",
    rightsLawsLink: "Rights & Laws",
    rewardChildTitle: "7. Reward — Story Completed!",
    rewardOtherTitle: "Lesson Completed!",
    candyDropped: "Module complete! Candy dropped into your Candy Jar!",
    starsEarnedNeedModule:
      "Stars earned! Finish all lessons in this module to drop a Candy into your jar.",
    greatReviewChild: "Great review! Your candies and stars stay safe in your jar.",
    xpEarnedOther: "XP earned and next step unlocked in your learning path.",
    greatReviewOther: "Great review! You kept your knowledge sharp.",
    moduleStarUnlocked: "Module Complete! Module Star unlocked:",
    familyMissionUnlocked: "Weekly Family Mission unlocked in Parent View!",
    nextLessonPrefix: "Next Lesson:",
    learningPathBtn: "Learning Path",
  },
  dashboards: {
    femalesSectionBadge: "Females • Ages 5–10",
    girlsSectionTitle: "Girls' Section",
    malesSectionBadge: "Males • Ages 5–10",
    boysSectionTitle: "Boys' Section",
    active: "Active",
    open: "Open",
    starsLabel: "Stars",
    candiesLabel: "Candies",
    candySingular: "Candy",
    girlsPathTitle: "Girls' Learning Path",
    boysPathTitle: "Boys' Learning Path",
    sharedFoundationTitle: "Shared Safety Foundation",
    girlsHeroTitlePrefix: "Hi",
    girlsHeroSuffix: "Your Voice, Your Strength",
    girlsHeroSub:
      "Grow your confidence, know your body rules, protect your school dreams, and reach trusted adults with",
    boysHeroTitlePrefix: "Hi",
    boysHeroSuffix: "Kind, Brave & Safe Every Day",
    boysHeroSub:
      "Understand your feelings, protect your mind and body, stand against bullying, and practice respect with",
    legacyHeroPrefix: "Hi",
    legacyHeroSuffix: "Your Body & Safety Adventure",
    legacyHeroSub:
      "Learn respect, safe boundaries, and who your trusted grown-up helpers are with",
    playPrefix: "Play:",
    listenBtn: "Listen",
    completeLabel: "Complete",
    storiesLabel: "Stories",
    fullStoryPath: "Full Story Path",
    confidenceTitle: "Confidence & Self-Worth",
    confidenceSub: "Tap Hear It to practice speaking with a strong, calm voice.",
    hearIt: "Hear It",
    nextPhrase: "Next Phrase",
    confidencePhrases: [
      "My voice matters and deserves to be heard.",
      "My body belongs to me — I can say No anytime.",
      "Every girl belongs in school, learning and playing safely.",
      "Asking a trusted adult for help is always brave.",
    ],
    emotionsTitle: "Understanding My Emotions",
    emotionsSub: "Every feeling is okay to notice—talking about feelings shows real strength.",
    howFeelingPrompt: "How are you feeling right now? (Optional — just for you)",
    skipForNow: "Skip for now",
    skippedNotice: "Feelings check-in skipped — jump straight into your stories!",
    showCheckIn: "Show check-in",
    feelingsLabels: {
      happy: {
        label: "Happy",
        message: "Awesome! Share your good energy with kind words and safe play today.",
      },
      calm: {
        label: "Calm",
        message: "Feeling calm helps your mind stay clear and ready to learn.",
      },
      worried: {
        label: "Worried",
        message: "It is brave to notice worry. Talking to a parent, teacher, or safe adult always helps.",
      },
      frustrated: {
        label: "Frustrated",
        message: "Big feelings are normal. Try 3 slow belly breaths and talk gently about what happened.",
      },
      proud: {
        label: "Proud",
        message: "Great job! Being respectful and speaking up safely are reasons to feel proud.",
      },
    },
    equalFoundationBadge: "Equal Safety Foundation",
    girlsMapTag: "Girls' Learning Path",
    girlsMapTitle: "Confidence, Boundaries, School & Rights",
    boysMapTag: "Boys' Learning Path",
    boysMapTitle: "Emotions, Body Safety, Mind, Respect & Speaking Up",
    sharedMapTag: "Shared Core",
    sharedMapTitle: "Shared Safety Foundation — For Every Child",
    rewardJarTag: "Reward Jar",
    candyJarSuffix: "'s Candy Jar",
    myCandyJar: "My Candy Jar",
    moduleBadgeDone: "Module Star Earned",
    lessonsLabel: "Lessons",
    storyStepDone: "Replay",
    storyStepReady: "Start",
    storyStepLocked: "Locked",
    unlockHintPrefix: "Complete previous story to unlock:",
    moduleDonePrefix: "Celebration! Module finished — 1 Candy & Module Star earned!",
    moduleTodoPrefix: "Complete all stories in this module to earn 1 Candy & its Module Star badge.",
    whoCanHelpTitle: "Who Can Help Me?",
    askLumiTitle: "Ask Lumi",
    myJourneyTitle: "My Progress",
    teenPrivatePill: "Know Your Rights • Private Teen Space",
    teenDayStreak: "day streak",
    teenLessonsLabel: "Lessons",
    teenHeroHeadline: "Your journey toward knowledge and safety starts here.",
    teenHeroSub:
      "Private reflections, activity choices, and learning progress stay strictly private on your profile—never shared in Parent View.",
    teenDailyGoal: "Daily Goal",
    teenMastery: "Mastery",
    teenRegionalLabel: "Regional Story Adaptation Lens (Draft):",
    teenRegionalNote: "Fictional local names & settings — native validation pending",
    teenContinue: "Continue Learning",
    teenCurriculumTag: "Ethiopian Teen Curriculum",
    teenModulesHeading: "Learning Modules",
    teenAllLessons: "All Lessons",
    teenDoneLabel: "done",
    teenPendingReview: "Pending Legal Review",
    teenOpenNext: "Open Next Lesson",
    teenReviewModule: "Review Module",
    teenCompanionTag: "Private & Judgment-Free",
    teenCompanionTitle: "Meet Your Learning Companion",
    teenCompanionSub: "Ask about consent, early marriage rights, digital threats, or helping a friend.",
    teenStartChat: "Start Chat",
    teenFullView: "Full View",
    adultCampusTitle: "Campus & Work (18+)",
    adultFamilyTitle: "Marriage & Family (18+)",
    adultSwitchTrack: "Switch Track",
    adultContinueModule: "Continue Module",
    adultFullCurriculum: "Full Track Curriculum",
    adultModulesHeading: "Structured Curriculum Modules",
    adultDoneOf: "completed",
    adultOpenNext: "Open Next",
    adultReview: "Review",
    adultMilestoneRecord: "Milestone Record",
    adultRightsLaws: "Rights & Laws",
  },
};

const AM_UI: UiDictionary = {
  lessonPage: {
    dashboard: "ዳሽቦርድ",
    fullLearningPath: "ሙሉ የትምህርት መንገድ",
    candies: "ከረሜላዎች",
    min: "ደቂቃ",
    lessonLocked: "ትምህርቱ ተቆልፏል",
    lessonLockedDesc: "ይህን ትምህርት ለመክፈት የቀደመውን ትምህርት ፈተና በተሳካ ሁኔታ ያጠናቅቁ።",
    notFoundTitle: "ትምህርቱ በዚህ የዕድሜ ክፍል አልተገኘም",
    notFoundDesc: "እያንዳንዱ የዕድሜ ክፍል የራሱ የተለየ ትምህርት አለው። ወደ ዳሽቦርድ ይመለሱ።",
    backToDashboard: "ወደ ዳሽቦርድ ተመለስ",
    returnToPath: "ወደ ትምህርት መንገድ ተመለስ",
  },
  lessonPlayer: {
    childSteps: ["ታሪክ", "ተማር", "መርምር", "ምረጥ", "ጥያቄ", "አስታውስ", "ሽልማት"],
    teenSteps: ["ሁኔታ", "ተማር", "መርምር", "ውሳኔ", "ጥያቄ", "አስታውስ", "ደህንነት ድጋፍ"],
    adultSteps: ["ሁኔታ", "መግለጫ", "መብቶች", "ተግባር", "እርምጃዎች", "ምዘና", "ምንጮች"],
    learningObjectives: "የትምህርት ዓላማዎች",
    listen: "አዳምጥ",
    transcript: "ጽሑፍ",
    audioTranscript: "የድምፅ ጽሑፍ፦",
    regionalLensTitle: "የክልል ሁኔታ እይታ",
    charactersLabel: "ገጸ-ባሕሪያት፦",
    regionalDraftNote: "ረቂቅ የክልል ማስተካከያ — በአፍ መፍቻ ቋንቋና በሕፃናት ጥበቃ ባለሙያ ግምገማ ላይ።",
    exploreClueTitle: "የፍለጋ ፍንጭ",
    exploreClueBody: "አስታውስ፦ አስጊ ችግርን ብቻህን መጋፈጥ የለብህም — ወደ ደህንነት ቦታ ሂድና ለታመነ አዋቂ ንገር!",
    keyTakeaway: "ዋና መልእክት፦",
    verificationNotice: "የማረጋገጫ ማሳሰቢያ፦",
    previous: "ተመለስ",
    nextCard: "ቀጣይ ካርድ",
    interactiveActivity: "ተግባራዊ ልምምድ",
    writePrivateReflection: "የግል ማስታወሻዎን እዚህ ይጻፉ...",
    privateNotice: "በመገለጫዎ ላይ ብቻ በግል የሚቀመጥ — ለወላጆች ወይም ለአወያዮች በፍጹም አይጋራም።",
    savedPrivately: "በግል ተቀምጧል",
    savePrivateReflection: "የግል ማስታወሻ አስቀምጥ",
    backToLesson: "ወደ ትምህርቱ ተመለስ",
    startQuiz: "ፈተናውን ጀምር",
    passToUnlockPrefix: "ቀጣዩን ትምህርት ለመክፈት ይህን ፈተና ይለፉ፤ ያገኛሉ",
    xpSuffix: "XP።",
    quizNote: "ማሳሰቢያ፦ ጥያቄዎቹ የትምህርቱን ግንዛቤ ብቻ ይፈትሻሉ — የግል ታሪክን አይጠይቁም።",
    reviewPrefix: "ማብራሪያ፦",
    reviewLesson: "ትምህርቱን ከልስ",
    retryQuiz: "እንደገና ሞክር",
    checkAnswersUnlock: "መልሶችን አረጋግጥና ክፈት",
    rememberChild: "6. አስታውስ — የደህንነት ዕቅድህ",
    rememberTeen: "አስታውስ እና የደህንነት እርምጃ ካርድ",
    rememberAdult: "ተግባራዊ የእርምጃ እርምጃዎች እና ምንጮች",
    supportGuidanceLink: "እርዳታ እና ድጋፍ",
    rightsLawsLink: "መብቶች እና ሕጎች",
    rewardChildTitle: "7. ሽልማት — ታሪኩ ተጠናቋል!",
    rewardOtherTitle: "ትምህርቱ ተጠናቋል!",
    candyDropped: "ሞጁሉ ተጠናቋል! ከረሜላ ወደ ከረሜላ ማጠራቀሚያዎ ገብቷል!",
    starsEarnedNeedModule: "ኮከቦችን አግኝተዋል! ከረሜላ ለማግኘት የዚህን ሞጁል ትምህርቶች በሙሉ ያጠናቅቁ።",
    greatReviewChild: "ጥሩ ክለሳ! ከረሜላዎችህና ኮከቦችህ በደህና ተቀምጠዋል።",
    xpEarnedOther: "XP አግኝተዋል እና ቀጣዩ የትምህርት እርምጃ ተከፍቷል።",
    greatReviewOther: "ጥሩ ክለሳ! እውቀትዎን አጠናክረዋል።",
    moduleStarUnlocked: "ሞጁሉ ተጠናቋል! የሞጁል ኮከብ ተከፍቷል፦",
    familyMissionUnlocked: "ሳምንታዊ የቤተሰብ ተልዕኮ በወላጅ እይታ ውስጥ ተከፍቷል!",
    nextLessonPrefix: "ቀጣይ ትምህርት፦",
    learningPathBtn: "የትምህርት መንገድ",
  },
  dashboards: {
    femalesSectionBadge: "ሴቶች • ዕድሜ 5–10",
    girlsSectionTitle: "የሴቶች ክፍል",
    malesSectionBadge: "ወንዶች • ዕድሜ 5–10",
    boysSectionTitle: "የወንዶች ክፍል",
    active: "ንቁ",
    open: "ክፈት",
    starsLabel: "ኮከቦች",
    candiesLabel: "ከረሜላዎች",
    candySingular: "ከረሜላ",
    girlsPathTitle: "የሴቶች የትምህርት መንገድ",
    boysPathTitle: "የወንዶች የትምህርት መንገድ",
    sharedFoundationTitle: "የጋራ የደህንነት መሠረት",
    girlsHeroTitlePrefix: "ሰላም",
    girlsHeroSuffix: "ድምፅሽ፣ ጥንካሬሽ",
    girlsHeroSub: "በራስ መተማመንሽን አሳድጊ፣ የሰውነትሽን ሕግጋት ዕወቂ፣ ትምህርትሽን ጠብቂ ከ",
    boysHeroTitlePrefix: "ሰላም",
    boysHeroSuffix: "ደግ፣ ደፋር እና ደህና ሁልጊዜ",
    boysHeroSub: "ስሜትህን ተረዳ፣ አእምሮህንና ሰውነትህን ጠብቅ፣ ጉልበተኝነትን ተቃወም ከ",
    legacyHeroPrefix: "ሰላም",
    legacyHeroSuffix: "የሰውነትህና የደህንነት ጉዞ",
    legacyHeroSub: "መከባበርን፣ ደህንነቱ የተጠበቀ ድንበርንና የሚታመኑ ረዳቶችን ተማር ከ",
    playPrefix: "ጀምር፦",
    listenBtn: "አዳምጥ",
    completeLabel: "ተጠናቋል",
    storiesLabel: "ታሪኮች",
    fullStoryPath: "ሙሉ የታሪክ መንገድ",
    confidenceTitle: "በራስ መተማመንና ክብር",
    confidenceSub: "በተረጋጋ ጠንካራ ድምፅ ለመለማመድ «አዳምጥ» የሚለውን ይንኩ።",
    hearIt: "አዳምጥ",
    nextPhrase: "ቀጣይ ዓረፍተ ነገር",
    confidencePhrases: [
      "ድምፄ ዋጋ አለው፣ መደመጥም ይገባኛል።",
      "ሰውነቴ የእኔ ነው — በማንኛውም ጊዜ አይሆንም ማለት እችላለሁ።",
      "እያንዳንዷ ልጃገረድ በትምህርት ቤት በደህንነት የመማር መብት አላት።",
      "የታመነ አዋቂን እርዳታ መጠየቅ ሁልጊዜ ድፍረት ነው።",
    ],
    emotionsTitle: "ስሜቶቼን መረዳት",
    emotionsSub: "ሁሉም ስሜቶች ተፈጥሯዊ ናቸው — ስለ ስሜት መናገር እውነተኛ ጥንካሬ ነው።",
    howFeelingPrompt: "አሁን ምን ይሰማሃል? (አማራጭ — ለአንተ ብቻ)",
    skipForNow: "ለአሁን ዝለል",
    skippedNotice: "የስሜት ምርመራ ታልፏል — ወደ ታሪኮችህ ቀጥል!",
    showCheckIn: "ምርመራውን አሳይ",
    feelingsLabels: {
      happy: { label: "ደስተኛ", message: "በጣም ጥሩ! መልካም ጉልበትህን ዛሬ በደግ ቃላት አካፍል።" },
      calm: { label: "የተረጋጋ", message: "መረጋጋት አእምሮህን ለመማር ዝግጁ ያደርገዋል።" },
      worried: { label: "የተጨነቀ", message: "ጭንቀትን ማስተዋል ድፍረት ነው። ለወላጅ ወይም ለመምህር መናገር ሁልጊዜ ይረዳል።" },
      frustrated: { label: "የተናደደ", message: "ትላልቅ ስሜቶች የተለመዱ ናቸው። 3 ቀስ ያሉ ትንፋሾችን ውሰድና በእርጋታ ተናገር።" },
      proud: { label: "ኩራት የሚሰማው", message: "ጎበዝ! መከባበርና በደህንነት መናገር የሚያኮሩ ነገሮች ናቸው።" },
    },
    equalFoundationBadge: "እኩል የደህንነት መሠረት",
    girlsMapTag: "የሴቶች የትምህርት መንገድ",
    girlsMapTitle: "በራስ መተማመን፣ ድንበሮች፣ ትምህርት እና መብቶች",
    boysMapTag: "የወንዶች የትምህርት መንገድ",
    boysMapTitle: "ስሜቶች፣ የሰውነት ደህንነት፣ አእምሮ፣ መከባበርና መናገር",
    sharedMapTag: "የጋራ መሠረት",
    sharedMapTitle: "የጋራ የደህንነት መሠረት — ለሁሉም ልጆች",
    rewardJarTag: "የሽልማት ማጠራቀሚያ",
    candyJarSuffix: " የከረሜላ ማጠራቀሚያ",
    myCandyJar: "የእኔ የከረሜላ ማጠራቀሚያ",
    moduleBadgeDone: "የሞጁል ኮከብ ተገኝቷል",
    lessonsLabel: "ትምህርቶች",
    storyStepDone: "ደግመህ እይ",
    storyStepReady: "ጀምር",
    storyStepLocked: "ተቆልፏል",
    unlockHintPrefix: "ይህን ለመክፈት የቀደመውን ያጠናቅቁ፦",
    moduleDonePrefix: "እንኳን ደስ ያለህ! ሞጁሉ ተጠናቋል — 1 ከረሜላና ኮከብ ተገኝቷል!",
    moduleTodoPrefix: "1 ከረሜላና የሞጁል ኮከብ ለማግኘት በዚህ ሞጁል ያሉትን ታሪኮች ሁሉ ያጠናቅቁ።",
    whoCanHelpTitle: "መን ሊረዳኝ ይችላል?",
    askLumiTitle: "ሉሚን ጠይቅ",
    myJourneyTitle: "ሂደቴ",
    teenPrivatePill: "መብትህን ዕወቅ • የግል የታዳጊዎች ቦታ",
    teenDayStreak: "ቀን ተከታታይ",
    teenLessonsLabel: "ትምህርቶች",
    teenHeroHeadline: "ወደ እውቀትና ደህንነት የሚወስደው ጉዞዎ እዚህ ይጀምራል።",
    teenHeroSub: "የግል ማስታወሻዎች፣ ምርጫዎችና የትምህርት ሂደት በመገለጫዎ ላይ በምስጢር ይቀመጣሉ — በወላጅ እይታ አይታዩም።",
    teenDailyGoal: "የዕለት ግብ",
    teenMastery: "ብቃት",
    teenRegionalLabel: "የክልል ታሪክ ማስተካከያ (ረቂቅ)፦",
    teenRegionalNote: "ልብ-ወለድ የአካባቢ ስሞች — የአፍ መፍቻ ቋንቋ ግምገማ በመጠባበቅ ላይ",
    teenContinue: "መማር ቀጥል",
    teenCurriculumTag: "የኢትዮጵያ የታዳጊዎች ስርዓተ ትምህርት",
    teenModulesHeading: "የትምህርት ሞጁሎች",
    teenAllLessons: "ሁሉም ትምህርቶች",
    teenDoneLabel: "ተጠናቋል",
    teenPendingReview: "የሕግ ግምገማ በመጠባበቅ ላይ",
    teenOpenNext: "ቀጣይ ትምህርት ክፈት",
    teenReviewModule: "ሞጁሉን ከልስ",
    teenCompanionTag: "የግልና ያለ ፍርድ",
    teenCompanionTitle: "የትምህርት ጓደኛዎን ያግኙ",
    teenCompanionSub: "ስለ ፈቃድ፣ ያለዕድሜ ጋብቻ መብቶች፣ ዲጂታል ስጋቶች ወይም ጓደኛን ስለመርዳት ይጠይቁ።",
    teenStartChat: "ውይይት ጀምር",
    teenFullView: "ሙሉ እይታ",
    adultCampusTitle: "ዩኒቨርሲቲና የሥራ ቦታ (18+)",
    adultFamilyTitle: "ጋብቻና ቤተሰብ (18+)",
    adultSwitchTrack: "ክፍል ቀይር",
    adultContinueModule: "ሞጁሉን ቀጥል",
    adultFullCurriculum: "ሙሉ ስርዓተ ትምህርት",
    adultModulesHeading: "የተደራጁ የትምህርት ሞጁሎች",
    adultDoneOf: "ተጠናቀዋል",
    adultOpenNext: "ቀጣዩን ክፈት",
    adultReview: "ከልስ",
    adultMilestoneRecord: "የስኬት መዝገብ",
    adultRightsLaws: "መብቶች እና ሕጎች",
  },
};

const SO_UI: UiDictionary = {
  lessonPage: {
    dashboard: "Bogga Hore",
    fullLearningPath: "Jidka Waxbarashada oo Dhan",
    candies: "Nacnac",
    min: "daq",
    lessonLocked: "Casharku waa Xiran yahay",
    lessonLockedDesc: "Dhamee oo ku baas imtixaanka casharka ka horreeya si aad u furto casharkan.",
    notFoundTitle: "Casharka laguma helin qaybtan da'da",
    notFoundDesc: "Qayb kasta oo da' ah waxay leedahay casharro u gaar ah. Ku noqo Bogga Hore.",
    backToDashboard: "Ku noqo Bogga Hore",
    returnToPath: "Ku noqo Jidka Waxbarashada",
  },
  lessonPlayer: {
    childSteps: ["Sheeko", "Baro", "Sahami", "Dooro", "Imtixaan", "Xusuusnow", "Abaalmarin"],
    teenSteps: ["Xaalad", "Baro", "Sahami", "Go'aan", "Imtixaan", "Xusuusnow", "Caawimo"],
    adultSteps: ["Xaalad", "Sharaxaad", "Xuquuq", "Hawl", "Tallaabooyin", "Qiimeyn", "Kheyraad"],
    learningObjectives: "Ujeeddooyinka Waxbarashada",
    listen: "Dhegeyso",
    transcript: "Qoraal",
    audioTranscript: "Qoraalka Codka:",
    regionalLensTitle: "Muraayadda Gobolka",
    charactersLabel: "Jilayaasha:",
    regionalDraftNote: "Qabyo ku habboon gobolka — waxay sugaysaa dib-u-eegis af-hooyo.",
    exploreClueTitle: "Tilmaan Sahamin",
    exploreClueBody: "Xusuusnow: keligaa ma wajihi kartid dhibaato aan ammaan ahayn — u guur meel ammaan ah oo u sheeg qof weyn!",
    keyTakeaway: "Qodobka Muhiimka ah:",
    verificationNotice: "Ogeysiis Xaqiijin:",
    previous: "Hore",
    nextCard: "Kaarka Xiga",
    interactiveActivity: "Hawl Is-dhexgal ah",
    writePrivateReflection: "Ku qor fekerkaaga gaarka ah halkan...",
    privateNotice: "Keliya astaantaada ayaa lagu kaydiyaa — lalama wadaago waalidiinta ama kormeerayaasha.",
    savedPrivately: "Si Gaar ah loo Kaydiyay",
    savePrivateReflection: "Kaydi Fekerka Gaarka ah",
    backToLesson: "Ku noqo Casharka",
    startQuiz: "Bilow Imtixaanka",
    passToUnlockPrefix: "Ku baas imtixaankan si aad u furto casharka xiga una hesho",
    xpSuffix: "XP.",
    quizNote: "Fiiro gaar ah: Imtixaanku wuxuu hubiyaa fahamka casharka oo keliya.",
    reviewPrefix: "Sharaxaad:",
    reviewLesson: "Dib u eeg Casharka",
    retryQuiz: "Isku day Mar kale",
    checkAnswersUnlock: "Hubi Jawaabaha & Fur",
    rememberChild: "6. Xusuusnow — Qorshahaaga Ammaanka",
    rememberTeen: "Xusuusnow & Kaarka Tallaabada Ammaanka",
    rememberAdult: "Tallaabooyinka Ficilka & Kheyraadka",
    supportGuidanceLink: "Caawimo & Taageero",
    rightsLawsLink: "Xuquuqda & Sharciga",
    rewardChildTitle: "7. Abaalmarin — Sheekada waa la dhammeeyay!",
    rewardOtherTitle: "Casharka waa la dhammeeyay!",
    candyDropped: "Cutubku waa dhammaaday! Nacnac ayaa ku dhacay weelkaaga!",
    starsEarnedNeedModule: "Xiddigo ayaad heshay! Dhammee dhammaan casharrada cutubkan si aad nacnac u hesho.",
    greatReviewChild: "Dib-u-eegis fiican! Nacnacaaga iyo xiddigahaagu weelka ayay ku jiraan.",
    xpEarnedOther: "XP ayaad heshay tallaabadana waa la furay.",
    greatReviewOther: "Dib-u-eegis wanaagsan!",
    moduleStarUnlocked: "Cutubku waa dhammaaday! Xiddigta Cutubka waa la furay:",
    familyMissionUnlocked: "Hawl-qabadka Qoyska ee toddobaadlaha ah waa la furay!",
    nextLessonPrefix: "Casharka Xiga:",
    learningPathBtn: "Jidka Waxbarashada",
  },
  dashboards: {
    femalesSectionBadge: "Gabdho • Da'da 5–10",
    girlsSectionTitle: "Qaybta Gabdhaha",
    malesSectionBadge: "Wiilal • Da'da 5–10",
    boysSectionTitle: "Qaybta Wiilasha",
    active: "Firfircoon",
    open: "Fur",
    starsLabel: "Xiddigo",
    candiesLabel: "Nacnac",
    candySingular: "Nacnac",
    girlsPathTitle: "Jidka Waxbarashada Gabdhaha",
    boysPathTitle: "Jidka Waxbarashada Wiilasha",
    sharedFoundationTitle: "Aasaaska Badbaadada Wadaagga ah",
    girlsHeroTitlePrefix: "Salaan",
    girlsHeroSuffix: "Codkaaga, Awooddaada",
    girlsHeroSub: "Kordhi kalsoonidaada, baro xeerarka jidhkaaga, ilaali riyooyinkaaga dugsiga adigoo la socda",
    boysHeroTitlePrefix: "Salaan",
    boysHeroSuffix: "Naxariis, Geesinimo & Badbaado Maalin kasta",
    boysHeroSub: "Faham dareenkaaga, ilaali maskaxdaada iyo jidhkaaga, diid cagajugleynta adigoo la socda",
    legacyHeroPrefix: "Salaan",
    legacyHeroSuffix: "Safarkaaga Jidhka & Badbaadada",
    legacyHeroSub: "Baro ixtiraamka, xuduudaha ammaanka iyo dadka waaweyn ee la aamini karo adigoo la socda",
    playPrefix: "Bilow:",
    listenBtn: "Dhegeyso",
    completeLabel: "Dhammaaday",
    storiesLabel: "Sheekooyin",
    fullStoryPath: "Jidka Sheekada oo Dhan",
    confidenceTitle: "Kalsoonida & Qiimaha Nafta",
    confidenceSub: "Taabo Dhegeyso si aad ugu celceliso cod degan oo xooggan.",
    hearIt: "Dhegeyso",
    nextPhrase: "Weedha Xigta",
    confidencePhrases: [
      "Codkaygu wuu qiimo leeyahay wuuna mudan yahay in la maqlo.",
      "Jidhkaygu waa kayga — waqti kasta Maya waan dhihi karaa.",
      "Gabadh kastaa waxay xaq u leedahay inay dugsiga ku barato si ammaan ah.",
      "Caawimaad weydiisashada qof weyn oo la aamini karo mar walba waa geesinimo.",
    ],
    emotionsTitle: "Fahamka Dareenkayga",
    emotionsSub: "Dareen kasta waa caadi — ka hadlidda dareenku waxay muujisaa xoog.",
    howFeelingPrompt: "Sidee dareemaysaa hadda? (Ikhtiyaari — adiga keliya)",
    skipForNow: "Ka bood hadda",
    skippedNotice: "Hubinta dareenka waa laga booday — u gudub sheekooyinkaaga!",
    showCheckIn: "Muuji hubinta",
    feelingsLabels: {
      happy: { label: "Faraxsan", message: "Aad u fiican! La wadaag hadal naxariis leh maanta." },
      calm: { label: "Deggan", message: "Degganaantu waxay maskaxdaada ka caawisaa barashada." },
      worried: { label: "Walwalsan", message: "U sheegidda waalid ama macallin mar walba way caawisaa." },
      frustrated: { label: "Xanaaqsan", message: "Neef qoto dheer qaado 3 jeer oo si deggan u hadal." },
      proud: { label: "Faansan", message: "Shaqo fiican! Ixtiraamka iyo runta sheegiddu waa wax lagu faano." },
    },
    equalFoundationBadge: "Aasaaska Badbaadada Siman",
    girlsMapTag: "Jidka Gabdhaha",
    girlsMapTitle: "Kalsooni, Xuduudo, Dugsi & Xuquuq",
    boysMapTag: "Jidka Wiilasha",
    boysMapTitle: "Dareen, Badbaado Jidh, Maskax, Ixtiraam & Hadal",
    sharedMapTag: "Aasaaska Wadaagga ah",
    sharedMapTitle: "Aasaaska Badbaadada — Ilmo Kasta",
    rewardJarTag: "Weelka Abaalmarinta",
    candyJarSuffix: " — Weelka Nacnaca",
    myCandyJar: "Weelkayga Nacnaca",
    moduleBadgeDone: "Xiddigta Cutubka la Helay",
    lessonsLabel: "Casharro",
    storyStepDone: "Ku celi",
    storyStepReady: "Bilow",
    storyStepLocked: "Xiran",
    unlockHintPrefix: "Dhammee sheekadii hore si aad u furto:",
    moduleDonePrefix: "Hambalyo! Cutubku waa dhammaaday — 1 Nacnac & Xiddigta Cutubka!",
    moduleTodoPrefix: "Dhammee dhammaan sheekooyinka cutubkan si aad u hesho 1 Nacnac & Xiddig.",
    whoCanHelpTitle: "Yaa I Caawin Kara?",
    askLumiTitle: "Weydii Lumi",
    myJourneyTitle: "Horumarkayga",
    teenPrivatePill: "Ogow Xuquuqdaada • Meel Gaar ah",
    teenDayStreak: "maalmood isku xiga",
    teenLessonsLabel: "Casharro",
    teenHeroHeadline: "Safarkaaga aqoonta iyo badbaadadu wuxuu ka bilaabmaa halkan.",
    teenHeroSub: "Fekerka gaarka ah iyo horumarkaagu waxay ku qarsoon yihiin astaantaada — waligood lama wadaago Waalidka.",
    teenDailyGoal: "Yoolka Maalinlaha",
    teenMastery: "Heerka",
    teenRegionalLabel: "Ku-habbaynta Gobolka (Qabyo):",
    teenRegionalNote: "Magacyo khiyaali ah — dib-u-eegis af-hooyo ayaa sugaysa",
    teenContinue: "Sii wad Waxbarashada",
    teenCurriculumTag: "Manhajka Dhallinyarada Itoobiya",
    teenModulesHeading: "Cutubyada Waxbarashada",
    teenAllLessons: "Dhammaan Casharrada",
    teenDoneLabel: "dhammaaday",
    teenPendingReview: "Dib-u-eegis Sharci Sugaya",
    teenOpenNext: "Fur Casharka Xiga",
    teenReviewModule: "Dib u eeg Cutubka",
    teenCompanionTag: "Gaar ah oo aan Xukun lahayn",
    teenCompanionTitle: "La kulan Saaxiibka Waxbarashada",
    teenCompanionSub: "Weydii oggolaanshaha, xuquuqda guurka hore, hanjabaadda online-ka ama caawinta saaxiib.",
    teenStartChat: "Bilow Wada-sheekaysi",
    teenFullView: "Aragti Buuxda",
    adultCampusTitle: "Jaamacadda & Goobta Shaqada (18+)",
    adultFamilyTitle: "Guurka & Qoyska (18+)",
    adultSwitchTrack: "Beddel Qaybta",
    adultContinueModule: "Sii wad Cutubka",
    adultFullCurriculum: "Manhajka Qaybta oo Dhan",
    adultModulesHeading: "Cutubyada Waxbarashada ee Habaysan",
    adultDoneOf: "la dhammeeyay",
    adultOpenNext: "Fur kan Xiga",
    adultReview: "Dib u eeg",
    adultMilestoneRecord: "Diiwaanka Guusha",
    adultRightsLaws: "Xuquuqda & Sharciga",
  },
};

const TI_UI: UiDictionary = {
  lessonPage: {
    dashboard: "ዳሽቦርድ",
    fullLearningPath: "ምሉእ መንገዲ ትምህርቲ",
    candies: "ከረሜላታት",
    min: "ደቒቕ",
    lessonLocked: "ትምህርቲ ተዓጽዩ ኣሎ",
    lessonLockedDesc: "ነዚ ትምህርቲ ንምኽፋት ነቲ ቅድሚኡ ዘሎ ፈተና ትምህርቲ ብዓወት ወድእ።",
    notFoundTitle: "ትምህርቲ ኣብዚ ጉጅለ ዕድመ ኣይተረኽበን",
    notFoundDesc: "ነፍሲ ወከፍ ዕድመ ናይ ርእሱ ትምህርታት ኣለውዎ። ናብ ዳሽቦርድ ተመለስ።",
    backToDashboard: "ናብ ዳሽቦርድ ተመለስ",
    returnToPath: "ናብ መንገዲ ትምህርቲ ተመለስ",
  },
  lessonPlayer: {
    childSteps: ["ታሪኽ", "ተማሃር", "መርምር", "ምረጽ", "ፈተና", "ዘክር", "ሽልማት"],
    teenSteps: ["ኩነታት", "ተማሃር", "መርምር", "ውሳኔ", "ፈተና", "ዘክር", "ውሑስ ሓገዝ"],
    adultSteps: ["ኩነታት", "መግለጺ", "መሰላት", "ንጥፈት", "ስጉምትታት", "ምዘና", "ምንጭታት"],
    learningObjectives: "ዕላማታት ትምህርቲ",
    listen: "ስማዕ",
    transcript: "ጽሑፍ",
    audioTranscript: "ጽሑፍ ድምጺ፦",
    regionalLensTitle: "ኩነታት ክልል",
    charactersLabel: "ገጸ-ባህርያት፦",
    regionalDraftNote: "ቅድመ-ሓሳብ ምምሕያሽ ክልል — ብክኢላ ቋንቋን ሓለዋ ህጻናትን ክረጋገጽ ኣለዎ።",
    exploreClueTitle: "ምልክት ምርምር",
    exploreClueBody: "ዘክር፦ ዘይውሑስ ጸገም በይንኻ ክትጋጠሞ የብልካን — ናብ ውሑስ ቦታ ኪድ እሞ ንዝኣምኖ ዓቢ ሰብ ንገር!",
    keyTakeaway: "ቀንዲ መልእኽቲ፦",
    verificationNotice: "መዘኻኸሪ ምርግጋጽ፦",
    previous: "ቅድሚኡ",
    nextCard: "ዝስዕብ ካርዲ",
    interactiveActivity: "ተግባራዊ ልምምድ",
    writePrivateReflection: "ውልቃዊ ሓሳብካ ኣብዚ ጽሓፍ...",
    privateNotice: "ኣብ መንነትካ ጥራይ ብምስጢር ዝዕቀብ — ንወለዲ ወይ ኣወሃሃድቲ ኣይካፈልን።",
    savedPrivately: "ብምስጢር ተዓቂቡ",
    savePrivateReflection: "ውልቃዊ ሓሳብ ዕቀብ",
    backToLesson: "ናብ ትምህርቲ ተመለስ",
    startQuiz: "ፈተና ጀምር",
    passToUnlockPrefix: "ዝስዕብ ትምህርቲ ንምኽፋት ነዚ ፈተና ሕለፍ፤ ክትረክብ ኢኻ",
    xpSuffix: "XP።",
    quizNote: "መዘኻኸሪ፦ ፈተናታት ፍልጠት ትምህርቲ ጥራይ ይምዝኑ።",
    reviewPrefix: "መብርሂ፦",
    reviewLesson: "ትምህርቲ ክልስ",
    retryQuiz: "ዳግማይ ፈትን",
    checkAnswersUnlock: "መልስታት ኣረጋግጽን ክፈትን",
    rememberChild: "6. ዘክር — ውሑስ መደብካ",
    rememberTeen: "ዘክርን ካርዲ ውሑስ ስጉምትን",
    rememberAdult: "ተግባራዊ ስጉምትታትን ምንጭታትን",
    supportGuidanceLink: "ሓገዝን ደገፍን",
    rightsLawsLink: "መሰላትን ሕግታትን",
    rewardChildTitle: "7. ሽልማት — ታሪኽ ተወዲኡ!",
    rewardOtherTitle: "ትምህርቲ ተወዲኡ!",
    candyDropped: "ሞጁል ተወዲኡ! ሓደ ከረሜላ ናብ ሳንዱቕካ ኣትዩ!",
    starsEarnedNeedModule: "ኮኾባት ረኺብካ! ከረሜላ ንምርካብ ኩሎም ትምህርታት እዚ ሞጁል ወድእ።",
    greatReviewChild: "ጽቡቕ ክለሳ! ከረሜላታትካን ኮኾባትካን ብውሑስ ተዓቂቦም ኣለዉ።",
    xpEarnedOther: "XP ረኺብካ፣ ዝስዕብ ስጉምቲ ተኸፊቱ ኣሎ።",
    greatReviewOther: "ጽቡቕ ክለሳ!",
    moduleStarUnlocked: "ሞጁል ተወዲኡ! ኮኾብ ሞጁል ተኸፊቱ፦",
    familyMissionUnlocked: "ሰሙናዊ ተልእኾ ስድራቤት ኣብ ትርኢት ወላዲ ተኸፊቱ!",
    nextLessonPrefix: "ዝስዕብ ትምህርቲ፦",
    learningPathBtn: "መንገዲ ትምህርቲ",
  },
  dashboards: {
    femalesSectionBadge: "ኣዋልድ • ዕድመ 5–10",
    girlsSectionTitle: "ክፍሊ ኣዋልድ",
    malesSectionBadge: "ወንዲ • ዕድመ 5–10",
    boysSectionTitle: "ክፍሊ ወንዲ",
    active: "ንጡፍ",
    open: "ክፈት",
    starsLabel: "ኮኾባት",
    candiesLabel: "ከረሜላታት",
    candySingular: "ከረሜላ",
    girlsPathTitle: "መንገዲ ትምህርቲ ኣዋልድ",
    boysPathTitle: "መንገዲ ትምህርቲ ወንዲ",
    sharedFoundationTitle: "ሓባራዊ መሰረት ውሕስነት",
    girlsHeroTitlePrefix: "ሰላም",
    girlsHeroSuffix: "ድምጽኺ፣ ሓይልኺ",
    girlsHeroSub: "ርእሰ-ተኣማንነትኪ ኣዕብዪ፣ ሕግታት ኣካልኪ ፍለጢ፣ ትምህርትኺ ሓልዊ ምስ",
    boysHeroTitlePrefix: "ሰላም",
    boysHeroSuffix: "ሕያዋይ፣ ተባዕን ውሑስን ኩሉ ግዜ",
    boysHeroSub: "ስምዒትካ ተረዳእ፣ ኣእምሮኻን ኣካልካን ሓሉ፣ ምፍራሕ ተቓወም ምስ",
    legacyHeroPrefix: "ሰላም",
    legacyHeroSuffix: "ጉዕዞ ኣካልን ውሕስነትን",
    legacyHeroSub: "ክብሪ፣ ውሑስ ድረታትን ዝኣምኖም ዓበይቲ ሓገዝትን ተማሃር ምስ",
    playPrefix: "ጀምር፦",
    listenBtn: "ስማዕ",
    completeLabel: "ተወዲኡ",
    storiesLabel: "ታሪኻት",
    fullStoryPath: "ምሉእ መንገዲ ታሪኽ",
    confidenceTitle: "ርእሰ-ተኣማንነትን ክብርን",
    confidenceSub: "ብንጹር ድምጺ ንምልምማድ «ስማዕ» ጠውቒ።",
    hearIt: "ስማዕ",
    nextPhrase: "ዝስዕብ ሓረግ",
    confidencePhrases: [
      "ድምጸይ ዋጋ ኣለዎ ክስማዕ እውን ይግባእ።",
      "ኣካለይ ናተይ እዩ — ኣብ ዝኾነ እዋን ኣይፋል ክብል እኽእል።",
      "ነፍሲ ወከፍ ጓል ኣብ ቤት ትምህርቲ ብውሕስነት ክትመሃር መሰል ኣለዋ።",
      "ንዝኣምኖ ዓቢ ሰብ ሓገዝ ምሕታት ኩሉ ግዜ ትብዓት እዩ።",
    ],
    emotionsTitle: "ስምዒታተይ ምርዳእ",
    emotionsSub: "ኩሉ ስምዒት ንቡር እዩ — ብዛዕባ ስምዒት ምዝራብ ሓይሊ የርኢ።",
    howFeelingPrompt: "ሕጂ እንታይ ይስምዓካ? (ኣማራጺ — ንዓኻ ጥራይ)",
    skipForNow: "ንሕጂ ሕለፍ",
    skippedNotice: "ምግምጋም ስምዒት ተሓሊፉ — ናብ ታሪኻትካ ቀጽል!",
    showCheckIn: "ምግምጋም ኣርኢ",
    feelingsLabels: {
      happy: { label: "ሕጉስ", message: "ብጣዕሚ ጽቡቕ! ሎሚ ብሕያዋይ ቃላት ተኻፈል።" },
      calm: { label: "ህዱእ", message: "ህድኣት ኣእምሮኻ ንምምሃር ድሉው ይገብሮ።" },
      worried: { label: "ዝተጨነቐ", message: "ንወላዲ ወይ መምህር ምንጋር ኩሉ ግዜ ይሕግዝ።" },
      frustrated: { label: "ዝሓረቐ", message: "3 ቀስ ዝበሉ ትንፋሳት ውሰድ እሞ ብህዱእ ተዛረብ።" },
      proud: { label: "ዝተሓበነ", message: "ጽቡቕ ስራሕ! ክብርን ሓቂ ምዝራብን የሕብኑ።" },
    },
    equalFoundationBadge: "ማዕረ መሰረት ውሕስነት",
    girlsMapTag: "መንገዲ ኣዋልድ",
    girlsMapTitle: "ርእሰ-ተኣማንነት፣ ድረታት፣ ቤት ትምህርትን መሰላትን",
    boysMapTag: "መንገዲ ወንዲ",
    boysMapTitle: "ስምዒት፣ ውሕስነት ኣካል፣ ኣእምሮ፣ ክብርን ምዝራብን",
    sharedMapTag: "ሓባራዊ መሰረት",
    sharedMapTitle: "ሓባራዊ መሰረት ውሕስነት — ንኹሉ ቈልዓ",
    rewardJarTag: "ሳንዱቕ ሽልማት",
    candyJarSuffix: " — ሳንዱቕ ከረሜላ",
    myCandyJar: "ሳንዱቕ ከረሜላይ",
    moduleBadgeDone: "ኮኾብ ሞጁል ተረኺቡ",
    lessonsLabel: "ትምህርታት",
    storyStepDone: "ደግም",
    storyStepReady: "ጀምር",
    storyStepLocked: "ዕጹው",
    unlockHintPrefix: "ነዚ ንምኽፋት ቅድሚኡ ዘሎ ታሪኽ ወድእ፦",
    moduleDonePrefix: "እንቋዕ ሓጎሰካ! ሞጁል ተወዲኡ — 1 ከረሜላን ኮኾብ ሞጁልን!",
    moduleTodoPrefix: "1 ከረሜላን ኮኾብን ንምርካብ ኩሎም ታሪኻት እዚ ሞጁል ወድእ።",
    whoCanHelpTitle: "መን ክሕግዘኒ ይኽእል?",
    askLumiTitle: "ንሉሚ ሕተት",
    myJourneyTitle: "ጉዕዞይ",
    teenPrivatePill: "መሰልካ ፍለጥ • ብሕታዊ ቦታ መንእሰያት",
    teenDayStreak: "ተኸታታሊ መዓልታት",
    teenLessonsLabel: "ትምህርታት",
    teenHeroHeadline: "ናብ ፍልጠትን ውሕስነትን ዝወስድ ጉዕዞኻ ኣብዚ ይጅምር።",
    teenHeroSub: "ውልቃዊ ሓሳባትን ምዕባለን ኣብ መንነትካ ብምስጢር ይዕቀቡ — ኣብ ትርኢት ወላዲ ኣይረኣዩን።",
    teenDailyGoal: "ዕለታዊ ሸቶ",
    teenMastery: "ብቕዓት",
    teenRegionalLabel: "ምምሕያሽ ኩነታት ክልል (ቅድመ-ሓሳብ)፦",
    teenRegionalNote: "ልቢ-ወለድ ሽመታት — ብክኢላ ቋንቋ ክረጋገጽ ኣለዎ",
    teenContinue: "ምምሃር ቀጽል",
    teenCurriculumTag: "ስርዓተ ትምህርቲ መንእሰያት ኢትዮጵያ",
    teenModulesHeading: "ሞጁላት ትምህርቲ",
    teenAllLessons: "ኩሎም ትምህርታት",
    teenDoneLabel: "ተወዲኡ",
    teenPendingReview: "ሕጋዊ ግምገማ ይጽበ",
    teenOpenNext: "ዝስዕብ ትምህርቲ ክፈት",
    teenReviewModule: "ሞጁል ክልስ",
    teenCompanionTag: "ብሕታውን ብዘይ ፍርድን",
    teenCompanionTitle: "ብጻይ ትምህርትኻ ርኸብ",
    teenCompanionSub: "ብዛዕባ ፍቓድ፣ መሰላት ቅድሚ ግዜኡ መርዓ፣ ኦንላይን ስግኣት ወይ ሓገዝ ጓና ሕተት።",
    teenStartChat: "ዝርርብ ጀምር",
    teenFullView: "ምሉእ ትርኢት",
    adultCampusTitle: "ዩኒቨርሲቲን ቦታ ስራሕን (18+)",
    adultFamilyTitle: "መርዓን ስድራቤትን (18+)",
    adultSwitchTrack: "መንገዲ ቀይር",
    adultContinueModule: "ሞጁል ቀጽል",
    adultFullCurriculum: "ምሉእ ስርዓተ ትምህርቲ",
    adultModulesHeading: "ዝተወደቡ ሞጁላት ትምህርቲ",
    adultDoneOf: "ተወዲኦም",
    adultOpenNext: "ዝስዕብ ክፈት",
    adultReview: "ክልስ",
    adultMilestoneRecord: "መዝገብ ዓወት",
    adultRightsLaws: "መሰላትን ሕግታትን",
  },
};

const OM_UI: UiDictionary = {
  lessonPage: {
    dashboard: "Daashboordii",
    fullLearningPath: "Daandii Barumsaa Guutuu",
    candies: "Karameellaa",
    min: "daq",
    lessonLocked: "Barnoonni Cufameera",
    lessonLockedDesc: "Barnoota kana banuuf gaaffilee barnoota darbee xumuri.",
    notFoundTitle: "Barnoonni garee umurii kana keessatti hin argamne",
    notFoundDesc: "Gareen umurii hundi barnoota ofii qaba. Gara Daashboordiitti deebi'i.",
    backToDashboard: "Gara Daashboordiitti Deebi'i",
    returnToPath: "Gara Daandii Barnootaatti Deebi'i",
  },
  lessonPlayer: {
    childSteps: ["Seenaa", "Baradhu", "Qoradhu", "Filadhu", "Gaaffii", "Yaadadhu", "Badhaasa"],
    teenSteps: ["Haala", "Baradhu", "Qoradhu", "Murtee", "Gaaffii", "Yaadadhu", "Gargaarsa"],
    adultSteps: ["Haala", "Ibsa", "Mirga", "Hojii", "Tarkaanfii", "Madaallii", "Madda"],
    learningObjectives: "Kaayyoolee Barumsaa",
    listen: "Dhaggeeffadhu",
    transcript: "Barreeffama",
    audioTranscript: "Barreeffama Sagalee:",
    regionalLensTitle: "Ilaalcha Haala Naannoo",
    charactersLabel: "Qooddattoota:",
    regionalDraftNote: "Wixinee naannoo — mirkaneessa ogeessa afaanii fi eegumsa daa'immanii eegaa jira.",
    exploreClueTitle: "Qajeelfama Sakatta'aa",
    exploreClueBody: "Yaadadhu: rakkoo balaa qabu kophaa kee hin baatin — gara iddoo nageenyaa deemii ga'eessa amanamaatti himi!",
    keyTakeaway: "Ergaa Ijoo:",
    verificationNotice: "Hubachiisa Mirkaneessaa:",
    previous: "Kan Duraa",
    nextCard: "Kaardii Itti Aanu",
    interactiveActivity: "Hojii Qabatamaa",
    writePrivateReflection: "Yaada dhuunfaa kee asitti barreessi...",
    privateNotice: "Astaantaa kee qofa irratti olkaa'ama — maatiifis ta'e to'attootaaf hin qoodamu.",
    savedPrivately: "Dhuunfaatti Olkaa'ameera",
    savePrivateReflection: "Yaada Dhuunfaa Olkaa'i",
    backToLesson: "Gara Barnootaatti Deebi'i",
    startQuiz: "Gaaffii Madaallii Jalqabi",
    passToUnlockPrefix: "Barnoota itti aanu banuuf qormaata kana darbi; ni argatta",
    xpSuffix: "XP.",
    quizNote: "Hubachiisa: Gaaffileen hubannoo barumsaa qofa madaalu.",
    reviewPrefix: "Ibsa:",
    reviewLesson: "Barnoota Irra Deebi'i",
    retryQuiz: "Irra Deebi'ii Yaali",
    checkAnswersUnlock: "Deebii Mirkaneessi & Bani",
    rememberChild: "6. Yaadadhu — Karoora Nageenyaa Kee",
    rememberTeen: "Yaadadhu & Kaardii Tarkaanfii Nageenyaa",
    rememberAdult: "Tarkaanfilee Qabatamaa & Maddawwan",
    supportGuidanceLink: "Gargaarsa & Deeggarsa",
    rightsLawsLink: "Mirgaa fi Seera",
    rewardChildTitle: "7. Badhaasa — Seenaan Xumurameera!",
    rewardOtherTitle: "Barnoonni Xumurameera!",
    candyDropped: "Kutaan xumurameera! Karameellaan tokko qaruuraa kee keessa galeera!",
    starsEarnedNeedModule: "Urjiilee argatteerta! Karameellaa argachuuf barnoota kutaa kanaa hunda xumuri.",
    greatReviewChild: "Irra deebii gaarii! Karameellaa fi urjiileen kee qaruuraa keessa jiru.",
    xpEarnedOther: "XP argatteerta, tarkaanfiin itti aanus banameera.",
    greatReviewOther: "Irra deebii gaarii!",
    moduleStarUnlocked: "Kutaan Xumurameera! Urjiin Kutaa banameera:",
    familyMissionUnlocked: "Ergamni Maatii torbanii banameera!",
    nextLessonPrefix: "Barnoota Itti Aanu:",
    learningPathBtn: "Daandii Barnootaa",
  },
  dashboards: {
    ...EN_UI.dashboards,
    active: "Hojii Irra",
    open: "Bani",
    listenBtn: "Dhaggeeffadhu",
    teenPrivatePill: "Mirga Kee Beeki • Iddoo Dhuunfaa Dargaggootaa",
    teenDayStreak: "guyyaa walitti fufaa",
    teenLessonsLabel: "Barnoota",
    teenHeroHeadline: "Imalli kee gara beekumsaa fi nageenyaatti asirraa jalqaba.",
    teenHeroSub: "Yaadonni dhuunfaa fi guddinni kee eenyummaa kee irratti iccitiin eegama — Maatii biratti hin mul'atu.",
    teenDailyGoal: "Galma Guyyaa",
    teenMastery: "Ga'umsa",
    teenRegionalLabel: "Ilaalcha Haala Naannoo (Wixinee):",
    teenRegionalNote: "Maqaawwan uumamaa — mirkaneessa ogeessaa eegaa jira",
    teenContinue: "Barachuu Itti Fufi",
    teenCurriculumTag: "Sirna Barnootaa Dargaggootaa Itoophiyaa",
    teenModulesHeading: "Kutaalee Barnootaa",
    teenAllLessons: "Barnoota Hunda",
    teenDoneLabel: "xumurame",
    teenPendingReview: "Mirkaneessa Seeraa Eega",
    teenOpenNext: "Barnoota Itti Aanu Bani",
    teenReviewModule: "Irra Deebi'i",
    teenCompanionTag: "Dhuunfaa fi Murtee Malee",
    teenCompanionTitle: "Michuu Barumsaa Kee Qunnami",
    teenCompanionSub: "Waa'ee hayyamaa, mirga gaa'ila yeroo malee, balaa dijitaalaa ykn hiriyaa gargaaruu gaafadhu.",
    teenStartChat: "Haasa'uu Jalqabi",
    teenFullView: "Ilaalcha Guutuu",
  },
};

export function getUiDictionary(locale: LocaleCode): UiDictionary {
  switch (locale) {
    case "am":
      return AM_UI;
    case "so":
      return SO_UI;
    case "ti":
      return TI_UI;
    case "om":
      return OM_UI;
    default:
      return EN_UI;
  }
}
