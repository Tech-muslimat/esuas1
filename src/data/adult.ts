import { AdultTrack, AgeGroupProfile, LessonItem } from "@/types/dashboard";
import { ETHIOPIA_HELP_CENTERS } from "./help-centers";
import { ADULT_MARRIED_LESSONS, ADULT_UNMARRIED_LESSONS } from "./adult-tracks";

export function organizeAdultLessonsForTrack(
  lessons: LessonItem[],
  track: AdultTrack
): LessonItem[] {
  return lessons
    .filter((l) => {
      const scope = l.adultTrackScope ?? "shared";
      return scope === "shared" || scope === track;
    })
    .sort((a, b) => a.order - b.order);
}

export const adultProfileData: AgeGroupProfile = {
  ageGroup: "adult",
  ageRangeLabel: "Ages 18+",
  displayName: "Adult Learner",
  learnerFirstName: "Learner",
  avatarInitials: "AL",
  level: 6,
  levelTitle: "Community Advocate",
  xpTotal: 1120,
  xpToNextLevel: 1400,
  streakDays: 9,
  dailyGoalMinutes: 20,
  dailyCompletedMinutes: 0,
  mascotName: "Selam",
  mascotGreeting:
    "Explore practical Ethiopian legal rights, safety strategies, and support pathways.",
  tutorRoleDescription:
    "Provides grounded, mature explanations on GBV prevention, Ethiopian constitutional, labour & family law summaries, and survivor-centered referrals.",
  tutorSamplePrompts: [
    "Summarize Article 35 of the Ethiopian Constitution regarding women's rights.",
    "How do I report sexual harassment at a university or workplace?",
    "What should a domestic safety plan include?",
  ],
  lessons: [...ADULT_UNMARRIED_LESSONS, ...ADULT_MARRIED_LESSONS],
  badges: [
    {
      id: "ab-1",
      title: "First Module Complete",
      description: "Completed Module 1 in your Adult track.",
      earned: false,
      iconName: "sparkles",
      xpBonus: 50,
    },
    {
      id: "ab-2",
      title: "Legal Literacy",
      description: "Completed Modules 2 & 3 on rights and protections.",
      earned: false,
      iconName: "shield",
      xpBonus: 100,
    },
    {
      id: "ab-3",
      title: "Digital & Family Safety",
      description: "Completed Module 4.",
      earned: false,
      iconName: "book",
      xpBonus: 120,
    },
    {
      id: "ab-4",
      title: "Community Ally",
      description: "Completed all 20 lessons in your Adult track.",
      earned: false,
      iconName: "users",
      xpBonus: 150,
    },
  ],
  communityPosts: [
    {
      id: "ap-1",
      anonymousAuthor: "AdvocateBirch24",
      avatarColor: "bg-primary",
      category: "Community Prevention",
      content:
        "Hosting a weekend neighborhood reading circle using the offline summary of Article 35 helped spark thoughtful dialogue among both men and women.",
      reactions: 42,
      userReacted: true,
      commentCount: 1,
      timestamp: "3h ago",
      moderationStatus: "approved",
      comments: [
        {
          id: "ac-1",
          author: "CivicOlive12",
          text: "Engaging both men and elders respectfully in prevention discussions makes such a lasting impact.",
          timestamp: "2h ago",
        },
      ],
    },
  ],
  rightsResources: [
    {
      id: "ar-1",
      title: "FDRE Constitution — Rights of Women",
      legalBasis: "Constitution of the Federal Democratic Republic of Ethiopia (1995)",
      articleOrProvision: "Article 35",
      lastReviewedDate: "2026-11-22",
      verificationStatus: "Verified Educational Summary",
      summary:
        "Establishes full equality in marriage, property acquisition and inheritance, employment, and explicit state duty to eliminate harmful laws and customs.",
      keyProtections: [
        "Equal rights in entering, during, and dissolving marriage.",
        "Protection from laws, customs, and practices that oppress or cause bodily/mental harm.",
        "Equal right to acquire, administer, control, and inherit property.",
      ],
      supportPathway: "Public legal aid centers, Women & Social Affairs offices, and regional bar legal clinics.",
      category: "Constitutional",
    },
    {
      id: "ar-2",
      title: "Criminal Code Protections Against GBV & HTPs",
      legalBasis: "Criminal Code of Ethiopia (Proclamation No. 414/2004)",
      articleOrProvision: "Article 564 & Related HTP Provisions",
      lastReviewedDate: "2026-11-22",
      verificationStatus: "Verified Educational Summary",
      summary:
        "Penalizes domestic violence between spouses or partners, sexual assault, abduction for marriage, early marriage, and harmful traditional practices (HTPs) including FGM.",
      keyProtections: [
        "Explicit criminalization of violence against a marriage partner or person living in an irregular union (Art. 564).",
        "Prohibition of FGM and harmful traditional practices.",
        "Criminal penalties for abduction and coercion.",
      ],
      supportPathway: "Public hospital One-Stop Centers for medical care and documentation, plus local police Women & Child Protection desks.",
      category: "Criminal Law",
    },
    {
      id: "ar-3",
      title: "Revised Family Code Safeguards",
      legalBasis: "Revised Family Code (Proclamation No. 213/2000)",
      articleOrProvision: "Articles 6–7 (Consent & Minimum Age)",
      lastReviewedDate: "2026-11-22",
      verificationStatus: "Verified Educational Summary",
      summary:
        "Mandates free and full consent of both spouses, minimum marriage age of 18, and joint administration of common marital property.",
      keyProtections: [
        "Minimum legal marriage age of 18 for both men and women.",
        "Prohibition of marriage under coercion or violence.",
        "Equal parental responsibility and protection of children.",
      ],
      supportPathway: "First-instance family courts and regional legal-aid desks.",
      category: "Family & Youth",
    },
  ],
  events: [
    {
      id: "ae-1",
      title: "Community Legal Literacy & Bystander Roundtable",
      dateLabel: "Dec 14 • 2:00 PM",
      location: "Hawassa Community Hall & Offline Audio",
      format: "Online & Community",
      description:
        "Practical session with community mediators on Ethiopian family law, survivor-centered referrals, and prevention campaigns.",
      rsvped: true,
    },
  ],
  supportResources: ETHIOPIA_HELP_CENTERS,
  voluntarySupportRequests: [],
  privateReflections: [],
  notifications: [
    {
      id: "an-1",
      title: "Track Ready",
      description: "Start Module 1 of your Adult learning path.",
      timeAgo: "Just now",
      read: false,
      type: "lesson",
    },
  ],
};
