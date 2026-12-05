import { LocaleCode } from "@/types/dashboard";

export interface ExtraUiDictionary {
  mythCheckTitle: string;
  mythBtn: string;
  realityBtn: string;
  teenPeerSpaceTab: string;
  teenBadgesTab: string;
  visitCommunity: string;
  discreetHelpDesc: string;
  teenMythStatement: string;
  teenMythExplanation: string;
  adultActiveTrackLabel: string;
  adultSelectTrackLabel: string;
  adultCampusTrackNote: string;
  adultHomeTrackNote: string;
  adultCampusSwitchLabel: string;
  adultHomeSwitchLabel: string;
  adultCampusPill: string;
  adultFamilyPill: string;
  adultCampusHeadline: string;
  adultFamilyHeadline: string;
  adultTrackLessonsDoneOf: string;
  adultTrackConsistency: string;
  adultTrackRingLabel: string;
  adultCampusModTag: string;
  adultFamilyModTag: string;
  adultLessonsCompletedSuffix: string;
  adultCampusPillars: { title: string; desc: string }[];
  adultFamilyPillars: { title: string; desc: string }[];
  adultCampusMythStmt: string;
  adultCampusMythExp: string;
  adultFamilyFactStmt: string;
  adultFamilyFactExp: string;
  adultSupportToolsTitle: string;
  adultFamilyClubTitle: string;
  adultFamilyClubSub: string;
  adultAskTitlePrefix: string;
  adultAskTitleSuffix: string;
  adultAskSub: string;
  adultForumTitle: string;
  adultForumSubSuffix: string;
  adultOneStopTitle: string;
  adultOneStopSub: string;
  adultMilestonesHeading: string;
  childGirlsSubtitle: string;
  childBoysSubtitle: string;
  childSharedSubtitle: string;
  childSevenStepSubtitle: string;
  childGirlsLumiDesc: string;
  childGirlsLumiPrompt: string;
  childBoysLumiDesc: string;
  childBoysLumiPrompt: string;
  childLegacyLumiDesc: string;
  childGirlsPathShort: string;
  childBoysPathShort: string;
  childGirlsHeroListen: (childName: string, mascotName: string) => string;
  childBoysHeroListen: (childName: string, mascotName: string) => string;
  childJarProgress: string;
  childModuleSingular: string;
  childModulePlural: string;
  childJarMoreModules: (remaining: number, target: number) => string;
  childJarEveryFinished: string;
  childJarFooterHint: string;
  childDismiss: string;
  childStartHere: string;
  childCompletedBadge: string;
  childMinLabel: string;
  childNoGirlProfile: string;
  childNoBoyProfile: string;
  childUnassigned: string;
  childSectionsBadge: string;
  childLegacyBannerTitle: (childName: string) => string;
  childLegacyBannerDesc: string;
  childOpenGirlsPart: string;
  childOpenBoysPart: string;
  childDoneBadge: string;
  childReadyToPlay: string;
  childLockedBadge: string;
  childPctDone: string;
  childPctStartedSuffix: string;
  childQuizLocked: string;
  childCoreSafetyTag: string;
  childCoreSubtitle: string;
  childCoreDoneSuffix: string;
  childSafeHelpersTitle: string;
  childTapEachFinger: string;
  childSafeHelpers: { label: string; tip: string }[];
  childFriendlyGuide: string;
  childTryAsking: string;
  childChatWith: string;
  childOfWord: string;
  childStoriesDoneSuffix: string;
  childSharedSafetyLabel: string;
  childDoneShort: string;
  childStreakLabel: string;
  childDaysSuffix: string;
  childMyStarStickers: string;
  childUnlockPrevNotice: (prevTitle: string | undefined, title: string) => string;
  pathStructuredCurriculum: string;
  pathGbvPrevention: string;
  pathMilestonesCompletedSuffix: string;
  pathFullPath: string;
  pathSharedCoreTag: string;
  pathCompleteSuffix: string;
  pathStoryFallback: string;
  pathSuffixLabel: string;
  ofConnector: string;
}

const EN_EXTRA: ExtraUiDictionary = {
  mythCheckTitle: "Quick GBV Awareness Check",
  mythBtn: "Myth",
  realityBtn: "Reality",
  teenPeerSpaceTab: "Peer Space",
  teenBadgesTab: "Badges",
  visitCommunity: "Visit Community →",
  discreetHelpDesc: "Discreet help & verified support guidance",
  teenMythStatement: "If someone stays silent or doesn't fight back, it counts as consent.",
  teenMythExplanation:
    "Myth! Consent must be freely and clearly given. Silence, fear, or hesitation is never consent—and anyone can change their mind anytime.",
  adultActiveTrackLabel: "Active Adult Track:",
  adultSelectTrackLabel: "Select Your Adult Track:",
  adultCampusTrackNote: "Campus and Work (18+ · unmarried)",
  adultHomeTrackNote: "Home and Family (18+ · married)",
  adultCampusSwitchLabel: "Campus & Work",
  adultHomeSwitchLabel: "Home & Family",
  adultCampusPill: "Campus & Work • University, Employment, Housing & Safe Migration",
  adultFamilyPill: "Home & Family • Marriage Equity, Child Protection & Survivor Support",
  adultCampusHeadline: "Practical Dignity & Safety in University, Work & Housing",
  adultFamilyHeadline: "Strengthening Respect, Child Safety & Survivor-Centered Homes",
  adultTrackLessonsDoneOf: "track lessons completed",
  adultTrackConsistency: "day consistency",
  adultTrackRingLabel: "Track",
  adultCampusModTag: "Campus & Work Modules",
  adultFamilyModTag: "Home & Family Modules",
  adultLessonsCompletedSuffix: "lessons completed",
  adultCampusPillars: [
    { title: "University & Grades", desc: "Sex-for-grades coercion & campus power abuse" },
    { title: "Workplace & Housing", desc: "Hiring/promotion harassment & landlord pressure" },
    { title: "Migration & Domestic Work", desc: "Fake overseas jobs, brokers & document control" },
    { title: "Rights & Boundaries", desc: "Documentation, consent & confidential reporting" },
  ],
  adultFamilyPillars: [
    { title: "Marriage & Equality", desc: "Shared financial voice, communication & boundaries" },
    { title: "Domestic Safety", desc: "Recognizing coercive control & Article 564 safeguards" },
    { title: "Child & HTP Prevention", desc: "Stopping FGM, early marriage & compound grooming" },
    { title: "Disclosure & Mediation", desc: "Supporting disclosures & survivor-safe elder roles" },
  ],
  adultCampusMythStmt:
    "Accepting an overseas domestic or hospitality job where the recruiter holds your passport is normal safety practice.",
  adultCampusMythExp:
    "Myth: Document confiscation and blocking family communication are core indicators of labor exploitation and trafficking.",
  adultFamilyFactStmt:
    "Withholding a partner's wages or forbidding employment is a recognized form of gender-based violence.",
  adultFamilyFactExp:
    "Reality: Economic abuse restricts financial autonomy and traps individuals in unsafe situations—making economic empowerment essential to GBV prevention.",
  adultSupportToolsTitle: "Support & Advocacy Tools",
  adultFamilyClubTitle: "Family Club Parent View",
  adultFamilyClubSub: "Manage Little Learners profiles & family safety PINs",
  adultAskTitlePrefix: "Ask",
  adultAskTitleSuffix: "(Legal & Referral Guide)",
  adultAskSub: "Ethiopian rights & survivor-centered listening",
  adultForumTitle: "Moderated Prevention Forum",
  adultForumSubSuffix: "active community campaigns",
  adultOneStopTitle: "One-Stop Center & Verified Support",
  adultOneStopSub: "Discreet referral guidance",
  adultMilestonesHeading: "Adult Achievement Milestones",
  childGirlsSubtitle: "Story • Learn • Explore • Choose • Quiz • Remember • Reward",
  childBoysSubtitle: "Story • Learn • Explore • Choose • Quiz • Remember • Reward",
  childSharedSubtitle: "Home, classroom, walking to school, market, minibus, and family phone safety.",
  childSevenStepSubtitle: "Story • Learn • Explore • Choose • Quiz • Remember • Reward",
  childGirlsLumiDesc:
    "Ask Lumi about your strong voice, body rules, staying in school, or reaching trusted adults.",
  childGirlsLumiPrompt: "How can I use a strong voice to say No?",
  childBoysLumiDesc:
    "Ask Lumi about big feelings, staying safe online, or how to help a friend by getting a trusted adult.",
  childBoysLumiPrompt: "What should I do if a friend or classmate is scared?",
  childLegacyLumiDesc: "Simple answers about body autonomy & safe secrets.",
  childGirlsPathShort: "Girls' Path",
  childBoysPathShort: "Boys' Path",
  childGirlsHeroListen: (childName, mascotName) =>
    `Hi ${childName}! Your voice, your strength. Let's explore a safety story with ${mascotName}!`,
  childBoysHeroListen: (childName, mascotName) =>
    `Hi ${childName}! Kind, brave, and safe every day. Let's explore a story with ${mascotName}!`,
  childJarProgress: "Jar Progress",
  childModuleSingular: "module",
  childModulePlural: "modules",
  childJarMoreModules: (remaining, target) =>
    `${remaining} more ${remaining === 1 ? "module" : "modules"} to reach ${target} candies!`,
  childJarEveryFinished: "Every finished module drops a new candy in your jar!",
  childJarFooterHint:
    "Finish every lesson in a module to earn 1 candy in your jar. You can retry quizzes anytime—mistakes never take candies away!",
  childDismiss: "Dismiss",
  childStartHere: "Start Here",
  childCompletedBadge: "Completed",
  childMinLabel: "min",
  childNoGirlProfile: "No girl profile selected",
  childNoBoyProfile: "No boy profile selected",
  childUnassigned: "Unassigned:",
  childSectionsBadge: "Children Sections (Ages 5–10)",
  childLegacyBannerTitle: (childName) => `Separate Females (Girls) & Males (Boys) Spaces for ${childName}`,
  childLegacyBannerDesc:
    "Choose the Girls' section or Boys' section below so each part stays clearly separated while keeping Shared Safety Foundation accessible to both.",
  childOpenGirlsPart: "Open Females (Girls) Part",
  childOpenBoysPart: "Open Males (Boys) Part",
  childDoneBadge: "Done",
  childReadyToPlay: "Ready to Play",
  childLockedBadge: "Locked",
  childPctDone: "100% done",
  childPctStartedSuffix: "% started",
  childQuizLocked: "Quiz-locked",
  childCoreSafetyTag: "Core Safety For All Children",
  childCoreSubtitle:
    "Body autonomy, happy surprises vs. unsafe secrets, kindness, and spotting unsafe moments.",
  childCoreDoneSuffix: "Core Done",
  childSafeHelpersTitle: "My 5 Safe Helpers",
  childTapEachFinger: "Tap each finger",
  childSafeHelpers: [
    { label: "Parent", tip: "You can always tell Mom or Dad if anything feels scary." },
    { label: "Grandparent", tip: "Grandparents love keeping you safe and listening." },
    { label: "Teacher", tip: "Teachers at school are safe grown-ups who help." },
    { label: "Aunt / Uncle", tip: "Trusted family members help when you speak up." },
    { label: "Safe Adult", tip: "Keep telling safe adults until someone listens!" },
  ],
  childFriendlyGuide: "Friendly Guide",
  childTryAsking: "Try asking:",
  childChatWith: "Chat with",
  childOfWord: "of",
  childStoriesDoneSuffix: "stories done",
  childSharedSafetyLabel: "Shared Safety",
  childDoneShort: "done",
  childStreakLabel: "Streak",
  childDaysSuffix: "days",
  childMyStarStickers: "My Star Stickers",
  childUnlockPrevNotice: (prevTitle, title) =>
    prevTitle
      ? `Pass "${prevTitle}"'s quiz first to unlock "${title}".`
      : `Complete the previous story's quiz to unlock "${title}".`,
  pathStructuredCurriculum: "Structured Curriculum",
  pathGbvPrevention: "GBV Prevention Path",
  pathMilestonesCompletedSuffix: "milestones completed",
  pathFullPath: "Full Path",
  pathSharedCoreTag: "Shared Core",
  pathCompleteSuffix: "% complete",
  pathStoryFallback: "Story",
  pathSuffixLabel: "Path",
  ofConnector: "of",
};

const AM_EXTRA: ExtraUiDictionary = {
  mythCheckTitle: "ፈጣን የጾታዊ ጥቃት ግንዛቤ ፍተሻ",
  mythBtn: "የተሳሳተ አመለካከት",
  realityBtn: "እውነታ",
  teenPeerSpaceTab: "የእኩዮች ቦታ",
  teenBadgesTab: "ባጆች",
  visitCommunity: "ማህበረሰቡን ይጎብኙ →",
  discreetHelpDesc: "ሚስጥራዊ እርዳታ እና የተረጋገጠ ድጋፍ",
  teenMythStatement: "አንድ ሰው ዝም ካለ ወይም ካልተከላከለ ፈቃድ እንደሰጠ ይቆጠራል።",
  teenMythExplanation:
    "የተሳሳተ አመለካከት! ፈቃድ በነጻነትና በግልጽ መሰጠት አለበት። ዝምታ፣ ፍርሃት ወይም ማመንታት ፈጽሞ ፈቃድ አይደለም — ማንኛውም ሰው በማንኛውም ጊዜ ሀሳቡን መቀየር ይችላል።",
  adultActiveTrackLabel: "ንቁ የአዋቂዎች ክፍል፦",
  adultSelectTrackLabel: "የአዋቂዎች ክፍልዎን ይምረጡ፦",
  adultCampusTrackNote: "ዩኒቨርሲቲ እና ሥራ (18+ · ያላገቡ)",
  adultHomeTrackNote: "ቤት እና ቤተሰብ (18+ · ያገቡ)",
  adultCampusSwitchLabel: "ዩኒቨርሲቲ እና ሥራ",
  adultHomeSwitchLabel: "ቤት እና ቤተሰብ",
  adultCampusPill: "ዩኒቨርሲቲ እና ሥራ • ትምህርት፣ ሥራ፣ መኖሪያ እና ደህንነቱ የተጠበቀ ስደት",
  adultFamilyPill: "ቤት እና ቤተሰብ • የጋብቻ እኩልነት፣ የሕፃናት ጥበቃ እና የተጎጂዎች ድጋፍ",
  adultCampusHeadline: "በዩኒቨርሲቲ፣ በሥራ እና በመኖሪያ ቦታ ክብርና ደህንነት",
  adultFamilyHeadline: "መከባበርን፣ የሕፃናትን ደህንነትና ደጋፊ ቤተሰብን ማጠናከር",
  adultTrackLessonsDoneOf: "የክፍሉ ትምህርቶች ተጠናቀዋል",
  adultTrackConsistency: "ቀን ተከታታይነት",
  adultTrackRingLabel: "ክፍል",
  adultCampusModTag: "የዩኒቨርሲቲና ሥራ ሞጁሎች",
  adultFamilyModTag: "የቤትና ቤተሰብ ሞጁሎች",
  adultLessonsCompletedSuffix: "ትምህርቶች ተጠናቀዋል",
  adultCampusPillars: [
    { title: "ዩኒቨርሲቲ እና ውጤት", desc: "በውጤት ምክንያት የሚደርስ ወሲባዊ ማስገደድና የሥልጣን አላግባብ መጠቀም" },
    { title: "የሥራ ቦታና መኖሪያ", desc: "በቅጥር/እድገት ላይ የሚደርስ ትንኮሳ እና የአከራይ ጫና" },
    { title: "ስደት እና የቤት ሥራ", desc: "ሀሰተኛ የውጭ ሥራ፣ ደላሎች እና የሰነድ መቆጣጠር" },
    { title: "መብቶች እና ድንበሮች", desc: "ማስረጃ መያዝ፣ ፈቃድ እና ሚስጥራዊ ሪፖርት ማድረግ" },
  ],
  adultFamilyPillars: [
    { title: "ጋብቻ እና እኩልነት", desc: "የጋራ የገንዘብ ውሳኔ፣ ግንኙነት እና ድንበሮች" },
    { title: "የቤት ውስጥ ደህንነት", desc: "የማስገደድ ቁጥጥርን መለየትና የሕግ ጥበቃዎች" },
    { title: "የሕፃናትና ጎጂ ልማድ መከላከል", desc: "ግርዛትን፣ ያለዕድሜ ጋብቻንና ማታለልን ማስቆም" },
    { title: "ድጋፍ እና ሽምግልና", desc: "የሚናገሩትን መደገፍ እና ለተጎጂ ደህንነቱ የተጠበቀ የሽማግሌ ሚና" },
  ],
  adultCampusMythStmt:
    "መልማይ ፓስፖርትዎን ይዞ የውጭ የቤት ወይም የሆቴል ሥራ መቀበል የተለመደ የደህንነት አሠራር ነው።",
  adultCampusMythExp:
    "የተሳሳተ አመለካከት፦ ሰነድ መውሰድና የቤተሰብ ግንኙነትን መከልከል የሰው ንግድ እና የጉልበት ብዝበዛ ዋና ምልክቶች ናቸው።",
  adultFamilyFactStmt:
    "የትዳር አጋርን ደመወዝ መከልከል ወይም መሥራትን ማገድ የጾታዊ ጥቃት ዓይነት እንደሆነ ይታወቃል።",
  adultFamilyFactExp:
    "እውነታ፦ ኢኮኖሚያዊ ጥቃት የገንዘብ ነጻነትን ይገድባል፤ ግለሰቦችንም አስጊ ሁኔታ ውስጥ እንዲቆዩ ያደርጋል።",
  adultSupportToolsTitle: "የድጋፍ እና የጥብቅና መሣሪያዎች",
  adultFamilyClubTitle: "የቤተሰብ ክለብ የወላጅ እይታ",
  adultFamilyClubSub: "የልጆች መገለጫዎችንና የቤተሰብ የደህንነት ፒን ያስተዳድሩ",
  adultAskTitlePrefix: "ጠይቅ",
  adultAskTitleSuffix: "(የሕግና የእርዳታ መመሪያ)",
  adultAskSub: "የኢትዮጵያ መብቶች እና ተጎጂ ተኮር ማዳመጥ",
  adultForumTitle: "ክትትል የሚደረግበት የመከላከያ መድረክ",
  adultForumSubSuffix: "ንቁ የማህበረሰብ ዘመቻዎች",
  adultOneStopTitle: "የአንድ-መስኮት ማዕከልና የተረጋገጠ ድጋፍ",
  adultOneStopSub: "ሚስጥራዊ የሪፈራል መመሪያ",
  adultMilestonesHeading: "የአዋቂዎች የስኬት ምዕራፎች",
  childGirlsSubtitle: "ታሪክ • ተማር • መርምር • ምረጥ • ጥያቄ • አስታውስ • ሽልማት",
  childBoysSubtitle: "ታሪክ • ተማር • መርምር • ምረጥ • ጥያቄ • አስታውስ • ሽልማት",
  childSharedSubtitle: "ቤት፣ ክፍል፣ ወደ ትምህርት ቤት መሄድ፣ ገበያ፣ ሚኒባስ እና የቤተሰብ ስልክ ደህንነት።",
  childSevenStepSubtitle: "ታሪክ • ተማር • መርምር • ምረጥ • ጥያቄ • አስታውስ • ሽልማት",
  childGirlsLumiDesc: "ስለ ጠንካራ ድምፅሽ፣ የሰውነት ሕግጋት፣ ትምህርት ቤት መቆየት ወይም የታመኑ አዋቂዎችን ሉሚን ጠይቂ።",
  childGirlsLumiPrompt: "ጠንካራ ድምፅ ተጠቅሜ አይሆንም ማለት የምችለው እንዴት ነው?",
  childBoysLumiDesc: "ስለ ትላልቅ ስሜቶች፣ በመስመር ላይ ደህንነት ወይም ጓደኛን በታመነ አዋቂ ስለመርዳት ሉሚን ጠይቅ።",
  childBoysLumiPrompt: "ጓደኛዬ ወይም የክፍል ልጅ ቢፈራ ምን ማድረግ አለብኝ?",
  childLegacyLumiDesc: "ስለ ሰውነት ባለቤትነትና ደህንነቱ የተጠበቀ ሚስጥር ቀላል መልሶች።",
  childGirlsPathShort: "የሴቶች መንገድ",
  childBoysPathShort: "የወንዶች መንገድ",
  childGirlsHeroListen: (childName, mascotName) =>
    `ሰላም ${childName}! ድምፅሽ፣ ጥንካሬሽ። ከ${mascotName} ጋር የደህንነት ታሪክ እንመልከት!`,
  childBoysHeroListen: (childName, mascotName) =>
    `ሰላም ${childName}! ደግ፣ ደፋር እና ደህና ሁልጊዜ። ከ${mascotName} ጋር ታሪክ እንመልከት!`,
  childJarProgress: "የማጠራቀሚያ ሂደት",
  childModuleSingular: "ሞጁል",
  childModulePlural: "ሞጁሎች",
  childJarMoreModules: (remaining, target) =>
    `${target} ከረሜላዎች ላይ ለመድረስ ${remaining} ተጨማሪ ${remaining === 1 ? "ሞጁል" : "ሞጁሎች"}!`,
  childJarEveryFinished: "እያንዳንዱ የተጠናቀቀ ሞጁል አዲስ ከረሜላ ወደ ማጠራቀሚያህ ያስገባል!",
  childJarFooterHint:
    "1 ከረሜላ ለማግኘት በአንድ ሞጁል ውስጥ ያሉትን ትምህርቶች ሁሉ አጠናቅቅ። ጥያቄዎችን በማንኛውም ጊዜ መሞከር ትችላለህ!",
  childDismiss: "ዝጋ",
  childStartHere: "እዚህ ጀምር",
  childCompletedBadge: "ተጠናቋል",
  childMinLabel: "ደቂቃ",
  childNoGirlProfile: "ምንም የሴት መገለጫ አልተመረጠም",
  childNoBoyProfile: "ምንም የወንድ መገለጫ አልተመረጠም",
  childUnassigned: "ያልተመደበ፦",
  childSectionsBadge: "የልጆች ክፍሎች (ዕድሜ 5–10)",
  childLegacyBannerTitle: (childName) => `ለ${childName} የተለዩ የሴቶችና የወንዶች ክፍሎች`,
  childLegacyBannerDesc:
    "ሁለቱም የጋራ የደህንነት መሠረትን እየተጠቀሙ የየራሳቸው ክፍል እንዲኖራቸው ከታች የሴቶችን ወይም የወንዶችን ክፍል ይምረጡ።",
  childOpenGirlsPart: "የሴቶች ክፍል ክፈት",
  childOpenBoysPart: "የወንዶች ክፍል ክፈት",
  childDoneBadge: "ተጠናቋል",
  childReadyToPlay: "ለመጫወት ዝግጁ",
  childLockedBadge: "ተቆልፏል",
  childPctDone: "100% ተጠናቋል",
  childPctStartedSuffix: "% ተጀምሯል",
  childQuizLocked: "በጥያቄ ተቆልፏል",
  childCoreSafetyTag: "ለሁሉም ልጆች የጋራ ደህንነት",
  childCoreSubtitle: "የሰውነት ባለቤትነት፣ ደስ የሚሉ አስገራሚ ነገሮች ከአደገኛ ሚስጥሮች፣ ደግነት እና አደጋን መለየት።",
  childCoreDoneSuffix: "ዋና ተጠናቋል",
  childSafeHelpersTitle: "የእኔ 5 ደህንነታዊ ረዳቶች",
  childTapEachFinger: "እያንዳንዱን ጣት ይንኩ",
  childSafeHelpers: [
    { label: "ወላጅ", tip: "የሚያስፈራ ነገር ካለ ለእናት ወይም ለአባት ሁልጊዜ መናገር ትችላለህ።" },
    { label: "አያት", tip: "አያቶችህ ደህንነትህን መጠበቅና ማዳመጥ ይወዳሉ።" },
    { label: "መምህር", tip: "በትምህርት ቤት ያሉ መምህራን የሚረዱ የታመኑ አዋቂዎች ናቸው።" },
    { label: "አክስት / አጎት", tip: "የታመኑ የቤተሰብ አባላት ስትናገር ይረዱሃል።" },
    { label: "የታመነ አዋቂ", tip: "አንድ ሰው እስኪሰማህ ድረስ ለታመኑ አዋቂዎች መናገርህን ቀጥል!" },
  ],
  childFriendlyGuide: "ወዳጃዊ መሪ",
  childTryAsking: "ይህን ጠይቅ፦",
  childChatWith: "አውራ ከ",
  childOfWord: "ከ",
  childStoriesDoneSuffix: "ታሪኮች ተጠናቀዋል",
  childSharedSafetyLabel: "የጋራ ደህንነት",
  childDoneShort: "ተጠናቋል",
  childStreakLabel: "ተከታታይ ቀን",
  childDaysSuffix: "ቀናት",
  childMyStarStickers: "የኮከብ ተለጣፊዎቼ",
  childUnlockPrevNotice: (prevTitle, title) =>
    prevTitle
      ? `«${title}»ን ለመክፈት በመጀመሪያ የ«${prevTitle}»ን ጥያቄ ይለፉ።`
      : `«${title}»ን ለመክፈት የቀደመውን ታሪክ ጥያቄ ያጠናቅቁ።`,
  pathStructuredCurriculum: "የተደራጀ ስርዓተ ትምህርት",
  pathGbvPrevention: "የጾታዊ ጥቃት መከላከያ መንገድ",
  pathMilestonesCompletedSuffix: "ምዕራፎች ተጠናቀዋል",
  pathFullPath: "ሙሉ መንገድ",
  pathSharedCoreTag: "የጋራ መሠረት",
  pathCompleteSuffix: "% ተጠናቋል",
  pathStoryFallback: "ታሪክ",
  pathSuffixLabel: "መንገድ",
  ofConnector: "ከ",
};

const SO_EXTRA: ExtraUiDictionary = {
  mythCheckTitle: "Hubin Degdeg ah: Khalad vs Xaqiiqo",
  mythBtn: "Khalad",
  realityBtn: "Xaqiiqo",
  teenPeerSpaceTab: "Goobta Asaagga",
  teenBadgesTab: "Astaamaha",
  visitCommunity: "Booqo Bulshada →",
  discreetHelpDesc: "Caawimo qarsoodi ah & hagis taageero la xaqiijiyey",
  teenMythStatement: "Haddii qof aamuso ama uusan is difaacin, waxay ka dhigan tahay ogolaansho.",
  teenMythExplanation:
    "Khalad! Ogolaanshuhu waa inuu ahaado mid xor ah oo cad. Aamusnaanta, cabsida, ama shakigu marnaba ma aha ogolaansho — qof kastana goor kasta maskaxdiisa waa beddeli karaa.",
  adultActiveTrackLabel: "Qaybta Dadka Waaweyn ee Firfircoon:",
  adultSelectTrackLabel: "Dooro Qaybtaada Dadka Waaweyn:",
  adultCampusTrackNote: "Jaamacadda & Shaqada (18+ · aan guursan)",
  adultHomeTrackNote: "Guriga & Qoyska (18+ · guursaday)",
  adultCampusSwitchLabel: "Jaamacadda & Shaqada",
  adultHomeSwitchLabel: "Guriga & Qoyska",
  adultCampusPill: "Jaamacadda & Shaqada • Waxbarasho, Shaqo, Guri & Socdaal Badbaado leh",
  adultFamilyPill: "Guriga & Qoyska • Sinnaanta Guurka, Ilaalinta Carruurta & Taageerada",
  adultCampusHeadline: "Sharaf & Badbaado Dhab ah Jaamacadda, Shaqada & Guriga",
  adultFamilyHeadline: "Xoojinta Ixtiraamka, Badbaadada Carruurta & Qoysas Nabdoon",
  adultTrackLessonsDoneOf: "casharrada qaybta la dhammeeyey",
  adultTrackConsistency: "maalmood isku xigta",
  adultTrackRingLabel: "Qaybta",
  adultCampusModTag: "Moodalada Jaamacadda & Shaqada",
  adultFamilyModTag: "Moodalada Guriga & Qoyska",
  adultLessonsCompletedSuffix: "cashar la dhammeeyey",
  adultCampusPillars: [
    { title: "Jaamacadda & Darajooyinka", desc: "Cadaadiska galmada ee darajooyinka & ku tagri falka awoodda" },
    { title: "Goobta Shaqada & Guriyeynta", desc: "Dhibaataynta shaqaalaynta/dallacaadda & cadaadiska mulkiilaha" },
    { title: "Socdaalka & Shaqada Guriga", desc: "Shaqooyinka been abuurka ah ee dibadda & haysashada baasaboorka" },
    { title: "Xuquuqda & Xuduudaha", desc: "Caddayn qoris, ogolaansho & warbixin qarsoodi ah" },
  ],
  adultFamilyPillars: [
    { title: "Guurka & Sinnaanta", desc: "Codka dhaqaalaha wadaagga ah, wada hadalka & xuduudaha" },
    { title: "Badbaadada Guriga", desc: "Aqoonsiga xakamaynta khasabka & ilaalinta sharciga" },
    { title: "Ka Hortagga Dhaawaca Carruurta", desc: "Joojinta gudniinka FGM, guurka degdegga & ugaarsiga" },
    { title: "Sheegidda & Dhexdhexaadinta", desc: "Taageeridda qofka wax sheega & doorka badbaadada leh ee odayaasha" },
  ],
  adultCampusMythStmt:
    "Aqbalaadda shaqo dibadeed oo wakiilku ku haysto baasaboorkaaga waa hab badbaado oo caadi ah.",
  adultCampusMythExp:
    "Khalad: Qaadashada dukumeentiyada iyo jaridda xiriirka qoyska waa calaamado waaweyn oo ka ganacsiga dadka iyo dhiig-miirashada ah.",
  adultFamilyFactStmt:
    "U diidista lammaanaha mushaharkiisa ama ka mamnuucidda shaqada waa nooc la aqoonsan yahay oo rabshad ku salaysan jinsiga.",
  adultFamilyFactExp:
    "Xaqiiqo: Tacaddiga dhaqaale wuxuu xaddidaa madax-bannaanida wuxuuna dadka ku xiraa xaalado aan ammaan ahayn.",
  adultSupportToolsTitle: "Qalabka Taageerada & U Doodista",
  adultFamilyClubTitle: "Aragtida Waalidka ee Naadiga Qoyska",
  adultFamilyClubSub: "Maamul bogagga carruurta & PIN-ka badbaadada qoyska",
  adultAskTitlePrefix: "Weydii",
  adultAskTitleSuffix: "(Hagaha Sharciga & Gudbinta)",
  adultAskSub: "Xuquuqda Itoobiya & dhegaysi taageera dhibbanaha",
  adultForumTitle: "Madasha Ka Hortagga ee La Kormeero",
  adultForumSubSuffix: "olole bulsho oo firfircoon",
  adultOneStopTitle: "Xarunta Hal-Joogsi & Taageero La Xaqiijiyey",
  adultOneStopSub: "Hagis qarsoodi ah oo gudbin",
  adultMilestonesHeading: "Guulaha Dadka Waaweyn",
  childGirlsSubtitle: "Sheeko • Baro • Baadh • Dooro • Imtixaan • Xusuuso • Abaalmarin",
  childBoysSubtitle: "Sheeko • Baro • Baadh • Dooro • Imtixaan • Xusuuso • Abaalmarin",
  childSharedSubtitle: "Guriga, fasalka, u socodka dugsiga, suuqa, baska yar iyo badbaadada taleefanka.",
  childSevenStepSubtitle: "Sheeko • Baro • Baadh • Dooro • Imtixaan • Xusuuso • Abaalmarin",
  childGirlsLumiDesc:
    "Weydii Lumi codkaaga xooggan, xeerarka jirka, dugsi joogista, ama la xiriiridda dadka waaweyn ee la aamini karo.",
  childGirlsLumiPrompt: "Sideen cod xooggan ugu dhahaa Maya?",
  childBoysLumiDesc:
    "Weydii Lumi dareennada waaweyn, badbaadada internetka, ama sida saaxiib loogu caawiyo qof weyn oo la aamini karo.",
  childBoysLumiPrompt: "Maxaan sameeyaa haddii saaxiibkay baqayo?",
  childLegacyLumiDesc: "Jawaabo fudud oo ku saabsan lahaanshaha jirka & siraha ammaanka ah.",
  childGirlsPathShort: "Dariiqada Gabdhaha",
  childBoysPathShort: "Dariiqada Wiilasha",
  childGirlsHeroListen: (childName, mascotName) =>
    `Salaan ${childName}! Codkaaga, xooggaaga. Aan la baadhno sheeko badbaado ${mascotName}!`,
  childBoysHeroListen: (childName, mascotName) =>
    `Salaan ${childName}! Naxariis, geesinimo & badbaado maalin kasta. Aan la baadhno sheeko ${mascotName}!`,
  childJarProgress: "Horumarka Dhalada",
  childModuleSingular: "cutub",
  childModulePlural: "cutub",
  childJarMoreModules: (remaining, target) =>
    `${remaining} ${remaining === 1 ? "cutub" : "cutub"} kale si aad u gaarto ${target} nacnac!`,
  childJarEveryFinished: "Cutub kasta oo dhammaada nacnac cusub ayuu ku ridaa dhaladaada!",
  childJarFooterHint:
    "Dhammee casharrada cutubka oo dhan si aad 1 nacnac u hesho. Imtixaanka goor kasta waa ku celin kartaa!",
  childDismiss: "Xir",
  childStartHere: "Halkan Ka Bilow",
  childCompletedBadge: "La Dhammeeyey",
  childMinLabel: "daq",
  childNoGirlProfile: "Ma jiro bog gabadh la doortay",
  childNoBoyProfile: "Ma jiro bog wiil la doortay",
  childUnassigned: "Aan la qaybin:",
  childSectionsBadge: "Qaybaha Carruurta (Da'da 5–10)",
  childLegacyBannerTitle: (childName) => `Goobaha Kala Soocan ee Gabdhaha & Wiilasha ee ${childName}`,
  childLegacyBannerDesc:
    "Hoos ka dooro qaybta Gabdhaha ama Wiilasha si qayb walba u kala soocnaato iyadoo Aasaaska Badbaadada Wadaagga ahi labadaba u furan yahay.",
  childOpenGirlsPart: "Fur Qaybta Gabdhaha",
  childOpenBoysPart: "Fur Qaybta Wiilasha",
  childDoneBadge: "Dhammaaday",
  childReadyToPlay: "Diyaar u ah Ciyaar",
  childLockedBadge: "Xiran",
  childPctDone: "100% dhammaaday",
  childPctStartedSuffix: "% bilowday",
  childQuizLocked: "Imtixaan ku xiran",
  childCoreSafetyTag: "Badbaadada Aasaasiga ah ee Carruurta Dhammaan",
  childCoreSubtitle: "Lahaanshaha jirka, yaababka farxadda leh vs siraha khatarta ah, naxariista iyo aqoonsiga khatarta.",
  childCoreDoneSuffix: "La Dhammeeyey",
  childSafeHelpersTitle: "5-tayda Caawiye ee Ammaanka ah",
  childTapEachFinger: "Taabo far kasta",
  childSafeHelpers: [
    { label: "Waalid", tip: "Mar walba Hooyo ama Aabe waad u sheegi kartaa haddii wax ku cabsiiyaan." },
    { label: "Ayeeyo / Awoowe", tip: "Ayeeyo iyo awoowe waxay jecel yihiin inay ku ilaaliyaan oo ku dhegaystaan." },
    { label: "Macallin", tip: "Macallimiinta dugsigu waa dad waaweyn oo ammaan ah oo wax caawiya." },
    { label: "Eeddo / Adeer", tip: "Xubnaha qoyska ee la aamini karo way ku caawiyaan markaad hadasho." },
    { label: "Qof Weyn oo Ammaan ah", tip: "Sii wad u sheegidda dadka waaweyn ee ammaanka ah ilaa qof ku dhegaysto!" },
  ],
  childFriendlyGuide: "Hage Saaxiibtinimo leh",
  childTryAsking: "Isku day weydiinta:",
  childChatWith: "La hadal",
  childOfWord: "ka mid ah",
  childStoriesDoneSuffix: "sheeko la dhammeeyey",
  childSharedSafetyLabel: "Badbaadada Wadaagga ah",
  childDoneShort: "dhammaaday",
  childStreakLabel: "Isku xigta",
  childDaysSuffix: "maalmood",
  childMyStarStickers: "Xiddigahayga",
  childUnlockPrevNotice: (prevTitle, title) =>
    prevTitle
      ? `Ku baas imtixaanka "${prevTitle}" marka hore si aad u furto "${title}".`
      : `Dhammee imtixaanka sheekadii hore si aad u furto "${title}".`,
  pathStructuredCurriculum: "Manhaj Habaysan",
  pathGbvPrevention: "Dariiqada Ka Hortagga Tacaddiga",
  pathMilestonesCompletedSuffix: "heer la dhammeeyey",
  pathFullPath: "Dariiqada Oo Dhan",
  pathSharedCoreTag: "Aasaaska Wadaagga",
  pathCompleteSuffix: "% dhammaaday",
  pathStoryFallback: "Sheeko",
  pathSuffixLabel: "Dariiqada",
  ofConnector: "ka mid ah",
};

const TI_EXTRA: ExtraUiDictionary = {
  mythCheckTitle: "ቅልጡፍ ፍተሻ፡ ግጉይ እምነት vs ሓቂ",
  mythBtn: "ግጉይ እምነት",
  realityBtn: "ሓቂ",
  teenPeerSpaceTab: "ናይ መዛኑ ቦታ",
  teenBadgesTab: "ባጃት",
  visitCommunity: "ማሕበረሰብ ርአ →",
  discreetHelpDesc: "ምስጢራዊ ሓገዝን እተረጋገጸ ደገፍን",
  teenMythStatement: "ሓደ ሰብ ስቕ እንተ ኢሉ ወይ እንተ ዘይተኸላኺሉ ፍቓድ ከም ዝሃበ ይቑጸር።",
  teenMythExplanation:
    "ግጉይ እምነት! ፍቓድ ብናጻን ብንጹርን ክወሃብ ኣለዎ። ስቕታ፣ ፍርሒ ወይ ምጥርጣር ፈጺሙ ፍቓድ ኣይኮነን — ዝኾነ ሰብ ኣብ ዝኾነ እዋን ሓሳቡ ክቕይር ይኽእል እዩ።",
  adultActiveTrackLabel: "ንጡፍ ክፍሊ ዓበይቲ፡",
  adultSelectTrackLabel: "ክፍሊ ዓበይቲ ምረጹ፡",
  adultCampusTrackNote: "ዩኒቨርሲቲን ስራሕን (18+ · ዘይተመርዓዉ)",
  adultHomeTrackNote: "ገዛን ስድራቤትን (18+ · እተመርዓዉ)",
  adultCampusSwitchLabel: "ዩኒቨርሲቲን ስራሕን",
  adultHomeSwitchLabel: "ገዛን ስድራቤትን",
  adultCampusPill: "ዩኒቨርሲቲን ስራሕን • ትምህርቲ፣ ስራሕ፣ መንበሪን ውሑስ ስደትን",
  adultFamilyPill: "ገዛን ስድራቤትን • ማዕርነት ሓዳር፣ ሓለዋ ህጻናትን ደገፍ ተጎዳእትን",
  adultCampusHeadline: "ኣብ ዩኒቨርሲቲ፣ ስራሕን መንበሪን ክብርን ድሕንነትን",
  adultFamilyHeadline: "ምክብባር፣ ድሕንነት ህጻናትን ውሑስ ስድራቤትን ምሕያል",
  adultTrackLessonsDoneOf: "ትምህርቲታት ክፍሊ ተዛዚሞም",
  adultTrackConsistency: "መዓልቲ ተኸታታልነት",
  adultTrackRingLabel: "ክፍሊ",
  adultCampusModTag: "ሞጁላት ዩኒቨርሲቲን ስራሕን",
  adultFamilyModTag: "ሞጁላት ገዛን ስድራቤትን",
  adultLessonsCompletedSuffix: "ትምህርቲታት ተዛዚሞም",
  adultCampusPillars: [
    { title: "ዩኒቨርሲቲን ነጥብን", desc: "ብነጥቢ ምኽንያት ዝግበር ጾታዊ ምግዳድን ብዘይኣግባብ ምጥቃም ስልጣንን" },
    { title: "ስራሕን መንበሪን", desc: "ኣብ ቍጽሪ/ዕብየት ዝበጽሕ መጥቃዕትን ጸቕጢ ዋና ገዛን" },
    { title: "ስደትን ስራሕ ገዛን", desc: "ናይ ሓሶት ስራሕ ወጻኢ፣ ደላሎን ምሓዝ ፓስፖርትን" },
    { title: "መሰላትን ደረታትን", desc: "መርትዖ ምሓዝ፣ ፍቓድን ምስጢራዊ ሓበሬታ ምሃብን" },
  ],
  adultFamilyPillars: [
    { title: "ሓዳርን ማዕርነትን", desc: "ሓባራዊ ፋይናንሳዊ ውሳነ፣ ዝርርብን ደረታትን" },
    { title: "ድሕንነት ገዛ", desc: "ምቍጽጻር ምግዳድ ምልላይን ሕጋዊ ሓለዋታትን" },
    { title: "ምክልኻል መጉዳእቲ ህጻናት", desc: "ምኽንሻብ (FGM)፣ ኣብ ንኡስ ዕድመ መርዓን ምትላልን ደው ምባል" },
    { title: "ምግላጽን ሽምግልናን", desc: "ንዝዛረቡ ምድጋፍን ንተጎዳእቲ ውሑስ ግደ ዓበይቲ ዓድን" },
  ],
  adultCampusMythStmt:
    "መልማሊ ፓስፖርትኻ ሒዙ ኣብ ወጻኢ ናይ ገዛ ወይ ሆቴል ስራሕ ምቕባል ንቡር ናይ ድሕንነት ኣገባብ እዩ።",
  adultCampusMythExp:
    "ግጉይ እምነት፡ ምሓዝ ሰነዳትን ምኽልካል ርክብ ስድራቤትን ቀንዲ ምልክታት ዘይሕጋዊ ንግዲ ሰባትን ምዝመዛ ጉልበትን እዮም።",
  adultFamilyFactStmt:
    "ናይ መጻምድቲ ደሞዝ ምሓዝ ወይ ምስራሕ ምኽልካል እተፈልጠ ዓይነት ጾታዊ ጥቕዓት እዩ።",
  adultFamilyFactExp:
    "ሓቂ፡ ቍጠባዊ ጥቕዓት ናጽነት ይድርት ከምኡውን ሰባት ኣብ ሓደገኛ ኩነታት ከም ዝጸንሑ ይገብር።",
  adultSupportToolsTitle: "ናይ ደገፍን ሕጋዊ ምሕላውን መሳርሒታት",
  adultFamilyClubTitle: "ናይ ወለዲ እይታ ክለብ ስድራቤት",
  adultFamilyClubSub: "ናይ ህጻናት መግለጺታትን ናይ ድሕንነት PIN ስድራቤትን ኣመሓድሩ",
  adultAskTitlePrefix: "ሕተት",
  adultAskTitleSuffix: "(ሕጋውን ናይ ሓገዝን መምርሒ)",
  adultAskSub: "መሰላት ኢትዮጵያን ንተጎዳእቲ ዘተኮረ ምስማዕን",
  adultForumTitle: "ክትትል ዝግበረሉ መድረኽ ምክልኻል",
  adultForumSubSuffix: "ንጡፋት ወፍርታት ማሕበረሰብ",
  adultOneStopTitle: "ሓደ-መስኮት ማእከልን እተረጋገጸ ደገፍን",
  adultOneStopSub: "ምስጢራዊ መምርሒ ሪፈራል",
  adultMilestonesHeading: "ናይ ዓበይቲ ዓወት ምዕራፋት",
  childGirlsSubtitle: "ዛንታ • ተማሃር • መርምር • ምረጽ • ሕቶ • ዘክር • ሽልማት",
  childBoysSubtitle: "ዛንታ • ተማሃር • መርምር • ምረጽ • ሕቶ • ዘክር • ሽልማት",
  childSharedSubtitle: "ገዛ፣ ክፍሊ፣ ናብ ቤት ትምህርቲ ምኻድ፣ ዕዳጋ፣ ሚኒባስን ድሕንነት ቴሌፎንን።",
  childSevenStepSubtitle: "ዛንታ • ተማሃር • መርምር • ምረጽ • ሕቶ • ዘክር • ሽልማት",
  childGirlsLumiDesc: "ብዛዕባ ሓያል ድምጽኺ፣ ሕግታት ኣካላት፣ ኣብ ትምህርቲ ምጽናሕ ወይ እሙናት ዓበይቲ ንሉሚ ሕተቲ።",
  childGirlsLumiPrompt: "ብሓያል ድምጺ ኣይፋልን ኢለ ከመይ ክዛረብ ይኽእል?",
  childBoysLumiDesc: "ብዛዕባ ዓበይቲ ስምዒታት፣ ድሕንነት ኢንተርነት ወይ ንመሓዛ ብእሙን ዓቢይ ሰብ ምሕጋዝ ንሉሚ ሕተት።",
  childBoysLumiPrompt: "መሓዛይ ወይ መማህርተይ እንተ ፈሪሑ እንታይ ክገብር ኣለኒ?",
  childLegacyLumiDesc: "ብዛዕባ ዋንነት ኣካላትን ውሑስ ምስጢራትን ቀለልቲ መልስታት።",
  childGirlsPathShort: "መንገዲ ኣዋልድ",
  childBoysPathShort: "መንገዲ ኣወዳት",
  childGirlsHeroListen: (childName, mascotName) =>
    `ሰላም ${childName}! ድምጽኺ፣ ሓይልኺ። ምስ ${mascotName} ዛንታ ድሕንነት ንመርምር!`,
  childBoysHeroListen: (childName, mascotName) =>
    `ሰላም ${childName}! ለዋህ፣ ተባዕን ውሑስን ኩሉ ግዜ። ምስ ${mascotName} ዛንታ ንመርምር!`,
  childJarProgress: "ገስጋስ መትሓዚ",
  childModuleSingular: "ሞጁል",
  childModulePlural: "ሞጁላት",
  childJarMoreModules: (remaining, target) =>
    `ናብ ${target} ከረሜላታት ንምብጻሕ ${remaining} ተወሳኺ ${remaining === 1 ? "ሞጁል" : "ሞጁላት"}!`,
  childJarEveryFinished: "ነፍሲ ወከፍ እተዛዘመ ሞጁል ሓድሽ ከረሜላ ኣብ መትሓዚኻ የእቱ!",
  childJarFooterHint:
    "1 ከረሜላ ንምርካብ ኣብዚ ሞጁል ዘለዉ ትምህርቲታት ኩሎም ወድእ። ሕቶታት ኩሉ ግዜ ክትፍትኖም ትኽእል ኢኻ!",
  childDismiss: "ዕጸው",
  childStartHere: "ኣብዚ ጀምር",
  childCompletedBadge: "ተዛዚሙ",
  childMinLabel: "ደቒቕ",
  childNoGirlProfile: "ዝተመርጸ ናይ ጓል መግለጺ የለን",
  childNoBoyProfile: "ዝተመርጸ ናይ ወዲ መግለጺ የለን",
  childUnassigned: "ዘይተመደበ፡",
  childSectionsBadge: "ክፍልታት ህጻናት (ዕድመ 5–10)",
  childLegacyBannerTitle: (childName) => `ን${childName} ዝተፈላለዩ ናይ ኣዋልድን ኣወዳትን ቦታታት`,
  childLegacyBannerDesc:
    "ክልቲኦም ናብ ናይ ሓባር መሰረት ድሕንነት እንዳተጠቕሙ ነፍሲ ወከፍ ክፍሊ ብንጹር ንኽፍለ ኣብ ታሕቲ ምረጹ።",
  childOpenGirlsPart: "ክፍሊ ኣዋልድ ክፈት",
  childOpenBoysPart: "ክፍሊ ኣወዳት ክፈት",
  childDoneBadge: "ተዛዚሙ",
  childReadyToPlay: "ንምጽዋት ድሉው",
  childLockedBadge: "ተዓጽዩ",
  childPctDone: "100% ተዛዚሙ",
  childPctStartedSuffix: "% ተጀሚሩ",
  childQuizLocked: "ብሕቶ ተዓጽዩ",
  childCoreSafetyTag: "መሰረታዊ ድሕንነት ንኹሎም ህጻናት",
  childCoreSubtitle: "ዋንነት ኣካላት፣ ዘሐጉሱ ህያባት vs ሓደገኛ ምስጢራት፣ ለውሃትን ሓደጋ ምልላይን።",
  childCoreDoneSuffix: "ተዛዚሙ",
  childSafeHelpersTitle: "5 ውሑሳት ሓገዝተይ",
  childTapEachFinger: "ነፍሲ ወከፍ ኣጻብዕ ጠውቕ",
  childSafeHelpers: [
    { label: "ወላዲ", tip: "ዘፍርሕ ነገር እንተ ሃልዩ ንኣደ ወይ ንኣቦ ኩሉ ግዜ ክትነግር ትኽእል ኢኻ።" },
    { label: "ኣባሓጎ / እኖሓጎ", tip: "ኣባሓጎን እኖሓጎን ድሕንነትካ ክሕልዉን ክሰምዑኻን ይፈትዉ እዮም።" },
    { label: "መምህር", tip: "ኣብ ቤት ትምህርቲ ዘለዉ መምህራን ዝሕግዙ እሙናት ዓበይቲ ሰባት እዮም።" },
    { label: "ሓትኖ / ኣኮ", tip: "እሙናት ኣባላት ስድራቤት ምስ ተዛረብካ ይሕግዙኻ እዮም።" },
    { label: "እሙን ዓቢይ ሰብ", tip: "ሓደ ሰብ ክሳብ ዝሰምዓካ ንእሙናት ዓበይቲ ሰባት ምንጋር ቀጽል!" },
  ],
  childFriendlyGuide: "ፈታዊ መራሒ",
  childTryAsking: "ክትሓትት ፈትን፡",
  childChatWith: "ኣውግዕ ምስ",
  childOfWord: "ካብ",
  childStoriesDoneSuffix: "ዛንታታት ተዛዚሞም",
  childSharedSafetyLabel: "ሓባራዊ ድሕንነት",
  childDoneShort: "ተዛዚሙ",
  childStreakLabel: "ተኸታታሊ",
  childDaysSuffix: "መዓልታት",
  childMyStarStickers: "ኮኾባት ተለጣፊታተይ",
  childUnlockPrevNotice: (prevTitle, title) =>
    prevTitle
      ? `ን"${title}" ንምኽፋት መጀመርታ ናይ "${prevTitle}" ሕቶ ሕለፍ።`
      : `ን"${title}" ንምኽፋት ናይ ዝሓለፈ ዛንታ ሕቶ ወድእ።`,
  pathStructuredCurriculum: "ዝተወደበ ስርዓተ ትምህርቲ",
  pathGbvPrevention: "መንገዲ ምክልኻል ጾታዊ ጥቕዓት",
  pathMilestonesCompletedSuffix: "ምዕራፋት ተዛዚሞም",
  pathFullPath: "ምሉእ መንገዲ",
  pathSharedCoreTag: "ሓባራዊ መሰረት",
  pathCompleteSuffix: "% ተዛዚሙ",
  pathStoryFallback: "ዛንታ",
  pathSuffixLabel: "መንገዲ",
  ofConnector: "ካብ",
};

const OM_EXTRA: ExtraUiDictionary = {
  ...EN_EXTRA,
  mythCheckTitle: "Sakatta'iinsa Ariifataa: Sobaa fi Dhugaa",
  mythBtn: "Soba",
  realityBtn: "Dhugaa",
  teenPeerSpaceTab: "Iddoo Hiriyaa",
  teenBadgesTab: "Badhaasawwan",
  visitCommunity: "Hawaasa Daawwadhu →",
  discreetHelpDesc: "Gargaarsa iccitii fi qajeelfama deeggarsa mirkanaa'aa",
  teenMythStatement: "Namni tokko yoo callise ykn yoo hin lolle, kun akka hayyamaatti lakkaa'ama.",
  teenMythExplanation:
    "Soba! Hayyamni bilisummaadhaan fi ifatti kennamuu qaba. Callisuun, sodaachuun ykn shakkun gonkumaa hayyama miti — namni kamuu yeroo barbaadetti yaada isaa jijjiiruu danda'a.",
  childMinLabel: "daq",
  childDismiss: "Cufi",
  ofConnector: "keessaa",
};

export function getExtraUi(locale: LocaleCode): ExtraUiDictionary {
  switch (locale) {
    case "am":
      return AM_EXTRA;
    case "so":
      return SO_EXTRA;
    case "ti":
      return TI_EXTRA;
    case "om":
      return OM_EXTRA;
    default:
      return EN_EXTRA;
  }
}
