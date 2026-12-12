import { AgeGroupProfile, LessonItem } from "@/types/dashboard";
import { ETHIOPIA_HELP_CENTERS } from "./help-centers";

interface ChildLessonSeed {
  id: string;
  order: number;
  moduleId: string;
  moduleTitle: string;
  moduleTag: string;
  title: string;
  shortDescription: string;
  storyTitle: string;
  storyBody: string;
  keyRule: string;
  actionSteps: [string, string];
  illustrationType: LessonItem["illustrationType"];
  question: string;
  options: [string, string, string];
  correctIndex: number;
  explanation: string;
}

function buildChildLesson(seed: ChildLessonSeed): LessonItem {
  return {
    id: seed.id,
    order: seed.order,
    moduleId: seed.moduleId,
    moduleTitle: seed.moduleTitle,
    learningPathScope: "shared",
    title: seed.title,
    shortDescription: seed.shortDescription,
    moduleTag: seed.moduleTag,
    durationMinutes: 5,
    xpReward: 100,
    candyReward: 1,
    rememberTakeaway: seed.keyRule,
    safeActionSteps: seed.actionSteps,
    status: seed.order === 1 ? "current" : "locked",
    progressPercent: seed.order === 1 ? 10 : 0,
    illustrationType: seed.illustrationType,
    offlineReady: true,
    learningObjectives: [seed.shortDescription, seed.keyRule],
    slides: [
      {
        title: seed.storyTitle,
        body: seed.storyBody,
        simpleBody: seed.shortDescription,
        keyTakeaway: seed.keyRule,
      },
      {
        title: "Remember the Rule with Selam",
        body: `${seed.keyRule} ${seed.actionSteps[0]} ${seed.actionSteps[1]}`,
        simpleBody: seed.keyRule,
        keyTakeaway: seed.keyRule,
      },
    ],
    activity: {
      type: "scenario",
      title: "Practice with Selam",
      prompt: seed.question,
      choices: seed.options.map((opt, idx) => ({
        label: opt,
        feedback:
          idx === seed.correctIndex
            ? `Great choice! ${seed.explanation}`
            : `Not quite. ${seed.explanation}`,
      })),
    },
    quiz: [
      {
        id: `${seed.id}-q1`,
        question: seed.question,
        options: seed.options,
        correctIndex: seed.correctIndex,
        explanation: seed.explanation,
      },
    ],
    transcript: `${seed.storyTitle}. ${seed.storyBody} ${seed.keyRule}`,
  };
}

const CHILD_LESSONS: LessonItem[] = [
  // Module 1: Me and my body
  buildChildLesson({
    id: "child-1",
    order: 1,
    moduleId: "child-mod-1",
    moduleTitle: "Module 1: Me and my body",
    moduleTag: "Me & My Body",
    title: "1. My body is mine",
    shortDescription:
      "Almaz does not want to kiss a visitor at the coffee ceremony and learns she can say no politely.",
    storyTitle: "Almaz at the Coffee Ceremony",
    storyBody:
      "A visitor asks Almaz for a kiss at the family coffee ceremony. Almaz feels shy and uncomfortable. Selam reminds her that she can smile, wave, and say 'No thank you' politely.",
    keyRule: "Your body belongs to you, and you can choose comfortable greetings.",
    actionSteps: [
      "Offer a wave, fist bump, or polite greeting instead of a hug or kiss.",
      "Tell a safe grown-up if anyone does not respect your 'No'.",
    ],
    illustrationType: "boundaries",
    question: "If Almaz does not want to kiss a visitor, what can she do?",
    options: [
      "Say 'No thank you' politely and wave instead",
      "Stay quiet even if she feels uncomfortable",
      "Run away without telling anyone",
    ],
    correctIndex: 0,
    explanation: "Your body is yours. You can always choose a comfortable greeting.",
  }),
  buildChildLesson({
    id: "child-2",
    order: 2,
    moduleId: "child-mod-1",
    moduleTitle: "Module 1: Me and my body",
    moduleTag: "Me & My Body",
    title: "2. My feelings",
    shortDescription:
      "Chala feels happy, scared or confused at the market. Colours help him name feelings.",
    storyTitle: "Chala's Colour Feelings",
    storyBody:
      "At the busy market, Chala feels yellow-happy near the fruit stall, then red-scared when he loses sight of his auntie. Naming his feelings with colours helps him ask for help calmly.",
    keyRule: "Every feeling is a clue—name it and share it with a trusted adult.",
    actionSteps: [
      "Notice if your tummy feels tight or scared.",
      "Tell a trusted adult how you feel right away.",
    ],
    illustrationType: "story",
    question: "Why does naming our feelings help us stay safe?",
    options: [
      "It helps us notice warning signs and ask for help",
      "It means we must hide our feelings",
      "Only adults are allowed to have feelings",
    ],
    correctIndex: 0,
    explanation: "Naming feelings helps children notice warning signs and talk to safe adults.",
  }),
  buildChildLesson({
    id: "child-3",
    order: 3,
    moduleId: "child-mod-1",
    moduleTitle: "Module 1: Me and my body",
    moduleTag: "Me & My Body",
    title: "3. Safe and unsafe touch",
    shortDescription:
      "The parts covered by underwear are private. A doctor may check with a parent present.",
    storyTitle: "The Underwear Rule",
    storyBody:
      "Selam teaches that the parts of your body covered by underwear are private. Nobody should touch or ask to see them, except a doctor or nurse when your parent or guardian is present.",
    keyRule: "Private parts are covered by underwear—say NO and tell if anyone breaks this rule.",
    actionSteps: [
      "Remember the underwear rule for private parts.",
      "Only let a doctor check you when your parent or guardian is with you.",
    ],
    illustrationType: "boundaries",
    question: "Who is allowed to check your private parts if you are sick?",
    options: [
      "A doctor or nurse while your parent or guardian is present",
      "Any older neighbor who asks",
      "Someone who tells you to keep it a secret",
    ],
    correctIndex: 0,
    explanation: "Only a doctor or nurse with a parent/guardian present may check for health.",
  }),
  buildChildLesson({
    id: "child-4",
    order: 4,
    moduleId: "child-mod-1",
    moduleTitle: "Module 1: Me and my body",
    moduleTag: "Me & My Body",
    title: "4. Good secrets and bad secrets",
    shortDescription:
      "A surprise for Mama's birthday is fine. A secret that hurts or scares you must be told.",
    storyTitle: "Mama's Birthday Surprise",
    storyBody:
      "Hana helps hide a small birthday gift for Mama—that is a happy surprise shared soon. Later, someone tells her to keep a scary secret. Selam explains bad secrets must never be kept.",
    keyRule: "Happy surprises are okay; secrets that hurt or scare you must always be told.",
    actionSteps: [
      "Never keep a secret that makes you feel scared, sad, or confused.",
      "Tell a trusted adult even if someone told you not to.",
    ],
    illustrationType: "story",
    question: "Which secret should you tell a trusted adult right away?",
    options: [
      "A secret that hurts, scares, or makes you feel unsafe",
      "A surprise birthday card for Mama",
      "A fun game you are planning for recess",
    ],
    correctIndex: 0,
    explanation: "Bad secrets that hurt or scare you should always be shared with a safe adult.",
  }),
  buildChildLesson({
    id: "child-5",
    order: 5,
    moduleId: "child-mod-1",
    moduleTitle: "Module 1: Me and my body",
    moduleTag: "Me & My Body",
    title: "5. Say NO, go away, tell",
    shortDescription: "Children practise three steps with Selam.",
    storyTitle: "Three Safety Steps",
    storyBody:
      "Selam practices three clear steps: 1) Say NO in a strong voice, 2) Go away to a safe place, and 3) Tell a trusted adult what happened.",
    keyRule: "Say NO, Go away to a safe place, and Tell a trusted adult.",
    actionSteps: [
      "Say 'NO!' clearly and firmly.",
      "Move away fast and tell a trusted adult.",
    ],
    illustrationType: "support",
    question: "What are the three steps Selam teaches if someone makes you unsafe?",
    options: [
      "Say NO, go away, and tell a trusted adult",
      "Stay quiet and wait",
      "Promise to keep it a secret",
    ],
    correctIndex: 0,
    explanation: "Saying NO, going away, and telling a trusted adult keeps you safe.",
  }),

  // Module 2: Kinds of abuse
  buildChildLesson({
    id: "child-6",
    order: 6,
    moduleId: "child-mod-2",
    moduleTitle: "Module 2: Kinds of abuse",
    moduleTag: "Kinds of Abuse",
    title: "6. Hurtful words",
    shortDescription: "Teasing and insults at school hurt too.",
    storyTitle: "Words Can Hurt Inside",
    storyBody:
      "At break time, some older kids tease Bekele and call him cruel names. Selam reminds him that hurtful words are not funny—they hurt feelings, and you can tell a teacher.",
    keyRule: "Cruel teasing and insults are not okay—speak kindly and tell an adult if it happens.",
    actionSteps: [
      "Use kind words with classmates.",
      "Tell a teacher or parent if someone keeps insulting or teasing you.",
    ],
    illustrationType: "peer",
    question: "What should you do if someone keeps using hurtful words at school?",
    options: [
      "Walk away and tell a teacher or trusted adult",
      "Hit them back",
      "Believe the mean words are true",
    ],
    correctIndex: 0,
    explanation: "Hurtful words are a form of harm; telling a teacher or parent helps stop it.",
  }),
  buildChildLesson({
    id: "child-7",
    order: 7,
    moduleId: "child-mod-2",
    moduleTitle: "Module 2: Kinds of abuse",
    moduleTag: "Kinds of Abuse",
    title: "7. Hitting that hurts",
    shortDescription:
      "Rules are fine. Hitting that hurts or scares you is not okay, and you can tell someone.",
    storyTitle: "Safe Rules vs. Hurting",
    storyBody:
      "Family and school rules help keep everyone safe. But hitting, kicking, or beating that hurts your body or makes you afraid is never okay. You can tell a safe adult.",
    keyRule: "Rules keep us safe, but hitting that hurts or scares you is never okay.",
    actionSteps: [
      "Know that no one should hurt your body.",
      "Tell a trusted teacher, elder, or family member if you are being hurt.",
    ],
    illustrationType: "boundaries",
    question: "Is hitting that hurts or scares a child okay?",
    options: [
      "No, hitting that hurts or scares you is never okay",
      "Yes, if someone is angry",
      "Yes, and you must never tell anyone",
    ],
    correctIndex: 0,
    explanation: "Children have the right to be safe from hitting and harm.",
  }),
  buildChildLesson({
    id: "child-8",
    order: 8,
    moduleId: "child-mod-2",
    moduleTitle: "Module 2: Kinds of abuse",
    moduleTag: "Kinds of Abuse",
    title: "8. Not being cared for",
    shortDescription:
      "Hirut is hungry, sick or kept out of school with no one helping. Adults must care for children.",
    storyTitle: "Hirut Needs Care",
    storyBody:
      "Hirut has a fever and has missed school for days without food or medicine. Her teacher notices and connects her family with community support. Children deserve care, food, and school.",
    keyRule: "Adults must care for children—food, health care, and school are your rights.",
    actionSteps: [
      "Tell a teacher, health worker, or elder if you are hungry, sick, or kept from school.",
      "Remember that asking for care is always right.",
    ],
    illustrationType: "support",
    question: "What should happen if a child is sick, hungry, or kept out of school?",
    options: [
      "Trusted adults and helpers should step in to care for the child",
      "The child should stay silent and miss school forever",
      "Nobody is responsible for helping children",
    ],
    correctIndex: 0,
    explanation: "Adults must care for children's food, health, and schooling.",
  }),
  buildChildLesson({
    id: "child-9",
    order: 9,
    moduleId: "child-mod-2",
    moduleTitle: "Module 2: Kinds of abuse",
    moduleTag: "Kinds of Abuse",
    title: "9. Too much work",
    shortDescription: "Helping at home is good. Heavy loads or work instead of school is not.",
    storyTitle: "Helping vs. Heavy Work",
    storyBody:
      "Helping sweep or set the table is great teamwork. Carrying heavy loads all day or working instead of going to school hurts a child's body and future.",
    keyRule: "Light chores are fine, but heavy work instead of school is not okay.",
    actionSteps: [
      "Share safe, age-appropriate chores at home.",
      "Tell a teacher or elder if heavy work keeps you from school.",
    ],
    illustrationType: "rights",
    question: "Which kind of work is NOT okay for children aged 5–10?",
    options: [
      "Carrying heavy loads or working instead of going to school",
      "Tidying your books after homework",
      "Helping wash small cups at home",
    ],
    correctIndex: 0,
    explanation: "Helping lightly is good, but heavy labor or missing school is harmful.",
  }),
  buildChildLesson({
    id: "child-10",
    order: 10,
    moduleId: "child-mod-2",
    moduleTitle: "Module 2: Kinds of abuse",
    moduleTag: "Kinds of Abuse",
    title: "10. Boys can be hurt too",
    shortDescription:
      "Dawit, a shepherd boy, learns that being strong includes asking for help.",
    storyTitle: "Dawit Speaks Up",
    storyBody:
      "Dawit herds goats after school. An older boy bullies him and takes his food. Dawit thought boys should never cry or tell, but Selam shows him that asking for help is true bravery.",
    keyRule: "Boys can be hurt too—real strength means speaking up and asking for help.",
    actionSteps: [
      "Never hide harm because someone says 'boys don't cry'.",
      "Tell a trusted adult whenever anyone hurts or bullies you.",
    ],
    illustrationType: "peer",
    question: "What does Dawit learn about being strong?",
    options: [
      "Real strength includes speaking up and asking a trusted adult for help",
      "Boys should never tell anyone if they are hurt",
      "Only girls need protection",
    ],
    correctIndex: 0,
    explanation: "Both boys and girls deserve protection and should always ask for help.",
  }),

  // Module 3: People and places
  buildChildLesson({
    id: "child-11",
    order: 11,
    moduleId: "child-mod-3",
    moduleTitle: "Module 3: People and places",
    moduleTag: "People & Places",
    title: "11. My circle of trust",
    shortDescription:
      "Children map five trusted people: family, a teacher, an elder, a religious leader and a neighbour.",
    storyTitle: "Five Trusted Fingers",
    storyBody:
      "Selam helps you trace your hand and name five trusted people in your circle of trust: family, a teacher, an elder, a religious leader, and a safe neighbour.",
    keyRule: "Know your five trusted people so you always know who to turn to.",
    actionSteps: [
      "Name five safe adults in your circle of trust.",
      "If one person does not listen, tell another person on your hand.",
    ],
    illustrationType: "support",
    question: "Why do we map five trusted people in our circle of trust?",
    options: [
      "So we always have safe adults to talk to if something feels wrong",
      "So we never talk to teachers",
      "To keep scary secrets with friends",
    ],
    correctIndex: 0,
    explanation: "Having five trusted adults ensures you always have someone who will listen.",
  }),
  buildChildLesson({
    id: "child-12",
    order: 12,
    moduleId: "child-mod-3",
    moduleTitle: "Module 3: People and places",
    moduleTag: "People & Places",
    title: "12. Safe at school and on the way",
    shortDescription:
      "Walking in a group, and what to do about an older student or adult who bothers you.",
    storyTitle: "Walking Together to School",
    storyBody:
      "Marta and her classmates walk to school together on bright roads. When an older student blocks their path, they stay together, walk quickly to the school gate, and tell a teacher.",
    keyRule: "Walk in a group, stay on safe paths, and tell a teacher if anyone bothers you.",
    actionSteps: [
      "Walk to and from school with friends or trusted adults.",
      "Report anyone who bothers you to your teacher or parent.",
    ],
    illustrationType: "peer",
    question: "What is the safest way to walk to school?",
    options: [
      "Walk in a group on familiar paths and tell a teacher if bothered",
      "Walk alone in dark shortcuts",
      "Accept rides from strangers",
    ],
    correctIndex: 0,
    explanation: "Walking in a group and reporting trouble to teachers keeps you safe.",
  }),
  buildChildLesson({
    id: "child-13",
    order: 13,
    moduleId: "child-mod-3",
    moduleTitle: "Module 3: People and places",
    moduleTag: "People & Places",
    title: "13. Safe at home and with visitors",
    shortDescription: "You do not have to be alone with someone who makes you uneasy.",
    storyTitle: "Listening to Your Warning Bell",
    storyBody:
      "If a visitor or someone at home makes you feel uneasy, you can step into a room where other family members are and tell your parent or trusted adult.",
    keyRule: "You never have to stay alone with someone who makes you uneasy.",
    actionSteps: [
      "Move to a shared room near other trusted family members.",
      "Tell a parent or safe adult if someone makes you uncomfortable.",
    ],
    illustrationType: "boundaries",
    question: "If a visitor makes you feel uneasy, what should you do?",
    options: [
      "Leave the room, stay near safe family members, and tell a trusted adult",
      "Stay alone with them to be polite",
      "Keep it a secret",
    ],
    correctIndex: 0,
    explanation: "Your safety comes first—you do not have to be alone with anyone who makes you uneasy.",
  }),
  buildChildLesson({
    id: "child-14",
    order: 14,
    moduleId: "child-mod-3",
    moduleTitle: "Module 3: People and places",
    moduleTag: "People & Places",
    title: "14. Safe in crowds, at the market and at festivals",
    shortDescription:
      "Staying close at Meskel or Timkat, a lost-child plan and fetching water safely.",
    storyTitle: "Meskel & Market Safety Plan",
    storyBody:
      "During busy Meskel celebrations and market days, children hold hands with their family and agree on a meeting spot. When fetching water, go with friends or adults during daylight.",
    keyRule: "Stay close in crowds, know your meeting spot, and fetch water with others.",
    actionSteps: [
      "Agree on a safe meeting point before entering crowds or markets.",
      "If lost, stay in one visible place and ask a uniformed officer or parent with children.",
    ],
    illustrationType: "story",
    question: "What helps keep children safe at busy markets or festivals like Meskel?",
    options: [
      "Staying close to family and having a clear lost-child meeting plan",
      "Wandering off alone into the crowd",
      "Going with someone you just met",
    ],
    correctIndex: 0,
    explanation: "Staying close and having a meeting plan prevents getting lost.",
  }),
  buildChildLesson({
    id: "child-15",
    order: 15,
    moduleId: "child-mod-3",
    moduleTitle: "Module 3: People and places",
    moduleTag: "People & Places",
    title: "15. Safe with phones and games",
    shortDescription:
      "Strangers online, private photos and telling a grown-up about requests for secrets.",
    storyTitle: "Phone & Game Rules",
    storyBody:
      "While playing a game on a phone, a stranger asks for a photo and says 'keep this secret.' Selam says: never send private photos, do not chat with strangers, and show a grown-up right away.",
    keyRule: "Never share photos or secrets with strangers on phones or games—tell a grown-up.",
    actionSteps: [
      "Never send photos or personal details to strangers online.",
      "Show your parent or guardian immediately if someone asks for secrets.",
    ],
    illustrationType: "cyber",
    question: "What should you do if someone in a phone game asks for a photo or a secret?",
    options: [
      "Stop replying and show a parent or trusted grown-up right away",
      "Send a quick photo so they stop asking",
      "Keep it a secret from your family",
    ],
    correctIndex: 0,
    explanation: "Tell a grown-up immediately whenever someone online asks for photos or secrets.",
  }),

  // Module 4: Rights and fairness
  buildChildLesson({
    id: "child-16",
    order: 16,
    moduleId: "child-mod-4",
    moduleTitle: "Module 4: Rights and fairness",
    moduleTag: "Rights & Fairness",
    title: "16. Girls and boys are equal",
    shortDescription: "Both go to school and share chores.",
    storyTitle: "Fairness at Home and School",
    storyBody:
      "Liya and her brother Yonatan both do homework, play soccer, and share washing dishes. Selam celebrates that girls and boys have equal value, equal chores, and equal dreams.",
    keyRule: "Girls and boys are equal—both deserve school, play, and shared chores.",
    actionSteps: [
      "Share chores fairly between brothers and sisters.",
      "Encourage every girl and boy to stay in school.",
    ],
    illustrationType: "rights",
    question: "Which statement is true about girls and boys?",
    options: [
      "Both girls and boys are equal and deserve school and shared chores",
      "Only boys should go to school",
      "Only girls should do chores",
    ],
    correctIndex: 0,
    explanation: "Girls and boys have equal rights to learn, play, and share responsibilities.",
  }),
  buildChildLesson({
    id: "child-17",
    order: 17,
    moduleId: "child-mod-4",
    moduleTitle: "Module 4: Rights and fairness",
    moduleTag: "Rights & Fairness",
    title: "17. I have rights",
    shortDescription: "The right to be safe, to learn, to play and to be heard.",
    storyTitle: "Every Child's Rights",
    storyBody:
      "Every child in Ethiopia has important rights: the right to be safe from harm, the right to learn at school, the right to play, and the right to be heard by caring adults.",
    keyRule: "You have the right to be safe, to learn, to play, and to be heard.",
    actionSteps: [
      "Speak up respectfully when something affects your safety.",
      "Remember your rights belong to every child everywhere.",
    ],
    illustrationType: "rights",
    question: "Which of these are rights every child has?",
    options: [
      "The right to be safe, learn, play, and be heard",
      "The right to never go to school",
      "Only adults have rights",
    ],
    correctIndex: 0,
    explanation: "Every child has the right to safety, education, play, and being heard.",
  }),
  buildChildLesson({
    id: "child-18",
    order: 18,
    moduleId: "child-mod-4",
    moduleTitle: "Module 4: Rights and fairness",
    moduleTag: "Rights & Fairness",
    title: "18. Marriage is for grown-ups",
    shortDescription:
      "A gentle story about a cousin who stays in school. The legal minimum age is 18.",
    storyTitle: "Staying in School Until 18+",
    storyBody:
      "Aster's older cousin wants to finish high school before thinking about marriage. Her family agrees because Ethiopian law says marriage is for grown-ups aged 18 and older.",
    keyRule: "Marriage is for grown-ups (18+); children belong in school.",
    actionSteps: [
      "Know that children have the right to finish school.",
      "Tell a teacher or trusted community leader if a child is pressured to marry early.",
    ],
    illustrationType: "rights",
    question: "What is the legal minimum age for marriage in Ethiopia?",
    options: ["18 years old (for grown-ups)", "12 years old", "15 years old"],
    correctIndex: 0,
    explanation: "Ethiopian law sets the minimum marriage age at 18 so children can grow and learn.",
  }),

  // Module 5: Getting help
  buildChildLesson({
    id: "child-19",
    order: 19,
    moduleId: "child-mod-5",
    moduleTitle: "Module 5: Getting help",
    moduleTag: "Getting Help",
    title: "19. Helping a friend",
    shortDescription: "Listen, do not promise to keep it secret, and tell a trusted adult together.",
    storyTitle: "Being a Safe Friend",
    storyBody:
      "When a friend whispers that someone is hurting them and asks you to keep it secret, listen kindly, never promise to keep an unsafe secret, and go together to tell a trusted adult.",
    keyRule: "Listen kindly, never keep an unsafe secret, and tell a trusted adult together.",
    actionSteps: [
      "Tell your friend: 'I care about you, let's tell a safe adult together.'",
      "Never blame a friend who is being hurt.",
    ],
    illustrationType: "peer",
    question: "If a friend tells you someone is hurting them, what should you do?",
    options: [
      "Listen, do not keep it secret, and tell a trusted adult together",
      "Promise never to tell anyone",
      "Ignore them",
    ],
    correctIndex: 0,
    explanation: "Helping a friend means bringing a trusted adult in to keep them safe.",
  }),
  buildChildLesson({
    id: "child-20",
    order: 20,
    moduleId: "child-mod-5",
    moduleTitle: "Module 5: Getting help",
    moduleTag: "Getting Help",
    title: "20. Where to find help",
    shortDescription:
      "Teachers, health workers, elders, the police women and children unit and a child helpline. It is never the child's fault.",
    storyTitle: "Helpers Everywhere",
    storyBody:
      "Many people can help: teachers, health workers, elders, the police women and children unit, and child helplines (936 / 911). Remember: it is never the child's fault. Keep telling until someone listens.",
    keyRule: "It is never your fault—keep telling trusted helpers until someone listens.",
    actionSteps: [
      "Reach out to teachers, health workers, elders, police units, or helpline 936.",
      "If the first adult doesn't listen, tell another trusted adult.",
    ],
    illustrationType: "support",
    question: "What should you do if the first adult you tell does not listen?",
    options: [
      "Keep telling another trusted adult or helper until someone listens",
      "Give up and stay silent",
      "Blame yourself",
    ],
    correctIndex: 0,
    explanation: "It is never the child's fault. Keep telling trusted helpers until you get help.",
  }),
];

export const childProfileData: AgeGroupProfile = {
  ageGroup: "child",
  ageRangeLabel: "Ages 5–10",
  displayName: "Little Learner",
  learnerFirstName: "Explorer",
  avatarInitials: "LL",
  level: 2,
  levelTitle: "Brave Star",
  xpTotal: 290,
  xpToNextLevel: 400,
  streakDays: 4,
  dailyGoalMinutes: 10,
  dailyCompletedMinutes: 7,
  mascotName: "Lumi",
  mascotGreeting: "Hi Explorer! Let's read a fun safety story with Lumi today!",
  tutorRoleDescription:
    "Speaks in gentle, simple words with friendly Ethiopian story examples for ages 5–10. Always encourages talking to safe grown-ups.",
  tutorSamplePrompts: [
    "Who are the 5 people in my circle of trust?",
    "What is the difference between a good secret and a bad secret?",
    "What are the three steps: Say NO, go away, tell?",
  ],
  lessons: CHILD_LESSONS,
  badges: [
    {
      id: "cb-1",
      title: "Module 1: Me & My Body",
      description: "Completed all 5 lessons in Me and my body.",
      earned: false,
      iconName: "sparkles",
      xpBonus: 50,
    },
    {
      id: "cb-2",
      title: "Module 2: Spotting Harm",
      description: "Completed all 5 lessons in Kinds of abuse.",
      earned: false,
      iconName: "shield",
      xpBonus: 75,
    },
    {
      id: "cb-3",
      title: "Module 3: Safe Places",
      description: "Completed all 5 lessons in People and places.",
      earned: false,
      iconName: "users",
      xpBonus: 100,
    },
    {
      id: "cb-4",
      title: "Rights & Helpers Champion",
      description: "Completed Modules 4 & 5 and earned all 20 candies!",
      earned: false,
      iconName: "flame",
      xpBonus: 150,
    },
  ],
  communityPosts: [
    {
      id: "cp-1",
      anonymousAuthor: "SunnyLion5",
      avatarColor: "bg-eswas-coral",
      category: "Personal Safety",
      content:
        "Today I drew my 5-finger Circle of Trust hand with my mom and dad and put it on our wall!",
      reactions: 19,
      userReacted: true,
      commentCount: 1,
      timestamp: "3h ago",
      moderationStatus: "approved",
      comments: [
        {
          id: "cc-1",
          author: "StarOwl9",
          text: "My dad and I practiced saying NO, go away, and tell!",
          timestamp: "2h ago",
        },
      ],
    },
  ],
  rightsResources: [
    {
      id: "cr-1",
      title: "Every Child Has the Right to Be Safe",
      legalBasis: "FDRE Constitution (Art. 36) — Child-Friendly Overview",
      articleOrProvision: "Article 36 (Rights of Children)",
      lastReviewedDate: "2026-11-15",
      verificationStatus: "Verified Educational Summary",
      summary:
        "Ethiopian law affirms that children must be protected from physical harm, neglect, and exploitation, and have the right to learn and grow safely.",
      keyProtections: [
        "Right to life, safety, and protection from hurtful punishment.",
        "Right to be heard and cared for by safe adults.",
        "Right to safe schooling and play.",
      ],
      supportPathway: "Talk to your parent, guardian, or school teacher anytime you feel unsafe.",
      category: "Family & Youth",
    },
  ],
  events: [
    {
      id: "ce-1",
      title: "Family Safety Story Hour",
      dateLabel: "Dec 14 • 10:00 AM",
      location: "Community Library & Offline Audio Pack",
      format: "In-person",
      description:
        "A joyful read-aloud morning for children ages 5–10 and their parents featuring Selam's Safety Stories.",
      rsvped: true,
    },
  ],
  supportResources: [
    {
      id: "cs-1",
      name: "Ask Your Safe Grown-Up",
      role: "For Children Ages 5–10",
      category: "Child & Youth",
      location: "Home & School",
      description:
        "If someone hurts you, scares you, or asks you to keep a bad secret, tell your mom, dad, guardian, or teacher right away.",
      contactLabel: "Go to a parent, guardian, or school teacher",
      availability: "Always",
    },
    ...ETHIOPIA_HELP_CENTERS,
  ],
  voluntarySupportRequests: [],
  privateReflections: [],
  notifications: [
    {
      id: "cn-1",
      title: "Lesson 1 Ready!",
      description: "Play Module 1: My body is mine with Selam.",
      timeAgo: "Just now",
      read: false,
      type: "lesson",
    },
  ],
};
