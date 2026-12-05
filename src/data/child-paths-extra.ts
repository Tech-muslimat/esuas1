import { LessonItem, PictureId, SafetyTopicFlag } from "@/types/dashboard";

function makeChildLesson(cfg: {
  id: string;
  order: number;
  moduleId: string;
  moduleTitle: string;
  learningPathScope: "girls" | "boys";
  settingTag: string;
  title: string;
  shortDescription: string;
  moduleTag: string;
  illustrationType: LessonItem["illustrationType"];
  learningObjectives: string[];
  slides: LessonItem["slides"];
  activity: LessonItem["activity"];
  transcript: string;
  rememberTakeaway: string;
  safeActionSteps: string[];
  verificationNote?: string;
  quiz: {
    id: string;
    safetyTopic: SafetyTopicFlag;
    question: string;
    options: [string, string, string];
    optionPictures: [PictureId, PictureId, PictureId];
    correctIndex: number;
    explanation: string;
  }[];
}): LessonItem {
  return {
    ...cfg,
    durationMinutes: 6,
    xpReward: 130,
    candyReward: 1,
    status: "locked",
    progressPercent: 0,
    offlineReady: true,
  };
}

export const EXTRA_GIRLS_LESSONS: LessonItem[] = [
  makeChildLesson({
    id: "girl-7",
    order: 11,
    moduleId: "girls-body-feelings",
    moduleTitle: "Girls' Module 7: My Body, Visitors & Feelings",
    learningPathScope: "girls",
    settingTag: "Home & Coffee Ceremony",
    title: "My Body Is Mine: Polite 'No' at Family Visits",
    shortDescription:
      "Learn with Almaz how to say 'No' politely to unwanted kisses or hugs at a coffee ceremony, and practise Say NO, Go Away, Tell.",
    moduleTag: "Girls' Path • Body Autonomy",
    illustrationType: "boundaries",
    learningObjectives: [
      "Know that you never have to kiss or hug visitors if you feel uncomfortable.",
      "Practise Selam's three steps: Say NO, Go Away, Tell a safe adult.",
    ],
    slides: [
      {
        title: "1. Story: Almaz at the coffee ceremony",
        body: "At a family coffee ceremony, a visitor bends down for a kiss on Almaz's cheek. Almaz feels shy and prefers a wave. Her mother smiles and says: 'Almaz can wave hello—her body belongs to her!'",
        simpleBody: "Almaz learns she can wave hello politely instead of kissing a visitor.",
        keyTakeaway: "Saying a polite 'No' to hugs or kisses is always okay.",
      },
      {
        title: "2. Learn: Say NO, Go Away, Tell",
        body: "Whenever any greeting or touch feels uncomfortable, Selam teaches three steps: 1) Say NO clearly, 2) Go away to a safe room or grown-up, 3) Tell a trusted adult.",
        simpleBody: "Say NO clearly, move away to a safe person, and tell a trusted grown-up.",
        keyTakeaway: "NO, GO, TELL works in every setting—at home or away.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Coffee Ceremony Greeting",
      prompt: "A guest asks for a hug when you only want to wave hello. What can you do?",
      choices: [
        {
          label: "Step back politely, wave hello, and stand near Mom or Dad",
          feedback: "Great job! A polite wave respects both kindness and your body boundaries.",
        },
        {
          label: "Force yourself to hug even though you feel uncomfortable",
          feedback: "You never have to accept a hug or kiss that makes you uneasy.",
        },
      ],
    },
    transcript:
      "Selam: My body is mine! Just like Almaz at the coffee ceremony, you can wave hello politely and use Say NO, Go Away, Tell anytime.",
    rememberTakeaway: "My body belongs to me—I can wave hello and use NO, GO, TELL.",
    safeActionSteps: [
      "Offer a friendly wave when you do not want a hug or kiss.",
      "Move right over to a parent or trusted adult if anyone keeps pushing.",
    ],
    quiz: [
      {
        id: "g7-q1",
        safetyTopic: "body_autonomy",
        question: "If Almaz does not want to kiss a visitor at the coffee ceremony, what can she do?",
        options: [
          "Politely say 'No thank you' and wave hello instead",
          "Think she has no choice",
          "Stay silent and feel scared",
        ],
        optionPictures: ["wave", "stop", "secret"],
        correctIndex: 0,
        explanation: "Children decide how they greet others; waving hello politely is always okay.",
      },
      {
        id: "g7-q2",
        safetyTopic: "saying_no",
        question: "What are Selam's three safety steps?",
        options: [
          "Say NO, Go Away, Tell a trusted adult",
          "Keep quiet, stay there, forget it",
          "Hide alone without telling anyone",
        ],
        optionPictures: ["shield", "secret", "stop"],
        correctIndex: 0,
        explanation: "Saying NO, moving away, and telling a trusted grown-up keeps you safe.",
      },
    ],
  }),
  makeChildLesson({
    id: "girl-8",
    order: 12,
    moduleId: "girls-body-feelings",
    moduleTitle: "Girls' Module 7: My Body, Visitors & Feelings",
    learningPathScope: "girls",
    settingTag: "Market & Emotions",
    title: "Feelings Colours & Body Clues",
    shortDescription:
      "Use simple colours to name happy, calm, scared, or confused feelings—and listen to your inner safety bell.",
    moduleTag: "Girls' Path • Feelings",
    illustrationType: "story",
    learningObjectives: [
      "Name happy, calm, worried, scared, and confused feelings.",
      "Use yellow and red warning feelings as cues to check in with a safe grown-up.",
    ],
    slides: [
      {
        title: "1. Story: Busy colours at the Saturday market",
        body: "Walking past colourful spice baskets, Hana feels bright green happy with Grandmother, then yellow-confused when the crowd gets noisy. Naming each feeling with a colour helps her ask Grandmother to hold her hand.",
        simpleBody: "Naming feelings with colours helps Hana tell Grandmother when she needs help.",
        keyTakeaway: "Every feeling—happy, worried, or confused—has an important message.",
      },
      {
        title: "2. Learn: Traffic-light safety clues",
        body: "Green feelings mean safe, kind, and calm. Yellow means uneasy or unsure—pause and check. Red means stop, unsafe, or scary—move away and tell a safe adult immediately.",
        simpleBody: "Green is safe, yellow means check in, and red means stop and tell an adult.",
        keyTakeaway: "Your body clues help tell you when something needs adult help.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Match the Safety Colour",
      prompt: "A stranger asks you to follow them for sweets without telling your family. Which colour clue is that?",
      choices: [
        {
          label: "Red — Stop, say NO, move closer to family, and tell immediately",
          feedback: "Spot on! Secret offers from strangers are always red-light warning signs.",
        },
        {
          label: "Green — Safe to go alone",
          feedback: "Never leave with someone without your safe grown-up knowing.",
        },
      ],
    },
    transcript:
      "Selam: Feelings colours help you share what is inside. Green is calm and safe, yellow means check in, and red means move away and tell!",
    rememberTakeaway: "Listen to your feelings colours—talk to a safe adult whenever something feels yellow or red.",
    safeActionSteps: [
      "Share your feeling colour ('I feel worried' or 'I feel confused') with a trusted adult.",
      "Move toward a safe adult whenever a situation feels red or scary.",
    ],
    quiz: [
      {
        id: "g8-q1",
        safetyTopic: "body_autonomy",
        question: "What does a yellow or red warning feeling in your tummy tell you?",
        options: [
          "Move to safety and tell a trusted grown-up how you feel",
          "Keep the worry hidden",
          "Ignore your feelings",
        ],
        optionPictures: ["help", "secret", "stop"],
        correctIndex: 0,
        explanation: "Warning feelings help us pause, stay close to safe adults, and ask for help.",
      },
      {
        id: "g8-q2",
        safetyTopic: "respect_protector",
        question: "Is it okay for girls to feel scared or confused sometimes?",
        options: [
          "Yes—all feelings are normal and safe adults are ready to listen",
          "No—only happy feelings are allowed",
          "Only grown-ups have feelings",
        ],
        optionPictures: ["respect", "stop", "secret"],
        correctIndex: 0,
        explanation: "All feelings are normal; naming them helps safe adults support us.",
      },
    ],
  }),
  makeChildLesson({
    id: "girl-9",
    order: 13,
    moduleId: "girls-abuse-care",
    moduleTitle: "Girls' Module 8: Kind Words, Safe Rules & Care",
    learningPathScope: "girls",
    settingTag: "School & Home",
    title: "Hurtful Words & Hitting That Hurts",
    shortDescription:
      "Learn that teasing and insults at school hurt too, and that hitting that hurts or scares children is never okay.",
    moduleTag: "Girls' Path • Safe Rules",
    illustrationType: "peer",
    learningObjectives: [
      "Distinguish fair family/school rules from hurtful hitting or cruel teasing.",
      "Know you can always tell a trusted adult if words or hitting hurt or scare you.",
    ],
    slides: [
      {
        title: "1. Words can hurt feelings too",
        body: "Mocking someone's clothes, hair, or height at school leaves invisible hurt. Kind classmates use gentle words and tell a teacher when teasing continues.",
        simpleBody: "Teasing and mean words hurt feelings; tell a teacher if someone keeps mocking you.",
        keyTakeaway: "Hands and words are both meant for kindness, never cruelty.",
      },
      {
        title: "2. Rules help us stay safe—hurting does not",
        body: "Rules like washing hands or finishing homework keep us healthy. Hitting, slapping, or threatening in a way that hurts your body or makes you scared is never okay—tell a safe adult right away.",
        simpleBody: "Fair rules are helpful, but hitting that hurts or scares you is never okay.",
        keyTakeaway: "No one should hurt or frighten a child—always tell someone you trust.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Fair Rule vs. Hurtful Harm",
      prompt: "Which one is a fair rule, and which one needs a trusted helper?",
      choices: [
        {
          label: "Bedtime and homework are fair rules; hitting that hurts or cruel teasing must be told to a safe adult",
          feedback: "Exact match! Rules guide us safely without hurting or scaring us.",
        },
        {
          label: "Children just have to accept being hit or insulted",
          feedback: "Every child deserves safety from hurt and cruel words.",
        },
      ],
    },
    transcript:
      "Selam: Fair rules keep you healthy. Hitting that hurts or scares you and cruel teasing at school are never okay—tell a trusted adult.",
    rememberTakeaway: "Fair rules protect us; hurtful words or hitting that scares you should always be told.",
    safeActionSteps: [
      "Tell your teacher or parent if anyone teases you cruelly or hits you.",
      "Use kind words with classmates at school.",
    ],
    quiz: [
      {
        id: "g9-q1",
        safetyTopic: "respect_protector",
        question: "What should you do if someone hits you in a way that hurts or makes you feel scared?",
        options: [
          "Tell a trusted adult such as a teacher, grandparent, or nurse",
          "Think it is your fault",
          "Hide quietly and tell nobody",
        ],
        optionPictures: ["help", "secret", "stop"],
        correctIndex: 0,
        explanation: "Hurting or frightening a child is never okay; safe adults want to help.",
      },
      {
        id: "g9-q2",
        safetyTopic: "respect_protector",
        question: "Do hurtful words and teasing at school matter?",
        options: [
          "Yes—cruel words hurt feelings and should be reported kindly to a teacher",
          "No—words never hurt anyone",
          "Only physical pushes matter",
        ],
        optionPictures: ["respect", "stop", "secret"],
        correctIndex: 0,
        explanation: "Emotional safety matters just as much as physical safety.",
      },
    ],
  }),
  makeChildLesson({
    id: "girl-10",
    order: 14,
    moduleId: "girls-abuse-care",
    moduleTitle: "Girls' Module 8: Kind Words, Safe Rules & Care",
    learningPathScope: "girls",
    settingTag: "Home & School",
    title: "Care, Health & Fair Chores (Hirut's Story)",
    shortDescription:
      "Follow Hirut's story to learn that adults must care for hungry or sick children, and heavy work should never replace school.",
    moduleTag: "Girls' Path • Child Care",
    illustrationType: "support",
    learningObjectives: [
      "Understand that grown-ups have a duty to feed, heal, and send children to school.",
      "Distinguish light, helpful chores from heavy loads or missing school.",
    ],
    slides: [
      {
        title: "1. Story: Hirut deserves care and medicine",
        body: "Hirut had a fever and was left hungry while others hurried out, and her older cousin carried heavy water jerrycans instead of going to class. Neighbour Auntie Tigist noticed and helped them reach the health post and school.",
        simpleBody: "Adults must make sure children eat, see a health worker when sick, and go to school.",
        keyTakeaway: "Neglecting a child's food, health, or schooling is never okay.",
      },
      {
        title: "2. Learn: Helping at home vs. too much work",
        body: "Sweeping a small mat or rinsing your own cup builds teamwork. Carrying heavy loads that hurt your back or missing school for work is too much work for a child ages 5–10.",
        simpleBody: "Light chores are helpful, while heavy loads or skipping school for work is harmful.",
        keyTakeaway: "School, safe rest, and care come first for every child.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Fair Chores Check",
      prompt: "A 9-year-old girl is told to miss school every day to carry heavy sacks at the market. What is right?",
      choices: [
        {
          label: "Speak to a teacher, school principal, or trusted elder so she can return to school safely",
          feedback: "Yes! Every child has the right to education, food, and health care.",
        },
        {
          label: "Carry the heavy sacks instead of studying",
          feedback: "Heavy labour that replaces school harms a child's growth and rights.",
        },
      ],
    },
    transcript:
      "Selam: Grown-ups must care for children's food, health, and schooling. Light chores are great, but heavy loads never replace school.",
    rememberTakeaway: "Adults must care for children; light chores are fine, heavy work instead of school is not.",
    safeActionSteps: [
      "Tell a teacher, health worker, or safe neighbour if you or a friend goes hungry, sick without care, or misses school.",
    ],
    quiz: [
      {
        id: "g10-q1",
        safetyTopic: "respect_protector",
        question: "What if a child is sick or hungry and no grown-up is helping?",
        options: [
          "Tell a teacher, health worker, or trusted neighbour—adults must care for children",
          "Stay hungry in silence",
          "Skip school forever",
        ],
        optionPictures: ["help", "secret", "stop"],
        correctIndex: 0,
        explanation: "Every child deserves food, medical care, and safe adults looking after them.",
      },
      {
        id: "g10-q2",
        safetyTopic: "respect_protector",
        question: "Which chore is fair for a 7-year-old child?",
        options: [
          "Tidying schoolbooks or washing your cup after homework",
          "Carrying heavy adult sacks all day instead of school",
          "Working late at a market stall",
        ],
        optionPictures: ["respect", "stop", "secret"],
        correctIndex: 0,
        explanation: "Age-appropriate chores fit around school, play, and rest.",
      },
    ],
  }),
  makeChildLesson({
    id: "girl-11",
    order: 15,
    moduleId: "girls-places-trust",
    moduleTitle: "Girls' Module 9: Circle of Trust, Visitors & Festivals",
    learningPathScope: "girls",
    settingTag: "Community & Home",
    title: "My Circle of Trust & Safe with Visitors",
    shortDescription:
      "Map five trusted adults on your hand—and know you never have to stay alone with any visitor who makes you uneasy.",
    moduleTag: "Girls' Path • Circle of Trust",
    illustrationType: "support",
    learningObjectives: [
      "Name five safe helpers across family, school, elders, faith leaders, and neighbours.",
      "Leave closed rooms promptly if any visitor makes you feel uncomfortable.",
    ],
    slides: [
      {
        title: "1. Five fingers: My Circle of Trust",
        body: "Count five safe helpers on your hand: 1) Safe family (Mom, Dad, Grandmother), 2) Your school teacher, 3) A respectful community elder, 4) A trusted priest/sheikh/faith leader, and 5) A safe neighbour you know well.",
        simpleBody: "Map five safe helpers on your fingers: family, teacher, elder, faith leader, and neighbour.",
        keyTakeaway: "You always have more than one trusted adult you can go to.",
      },
      {
        title: "2. Safe at home when visitors arrive",
        body: "Even inside your own home, you do not have to sit alone in a closed room with a guest who makes you uneasy. Walk into the yard or kitchen where other family members are.",
        simpleBody: "Never stay alone in a closed room with anyone who makes you feel uneasy.",
        keyTakeaway: "Stay in open, shared spaces around safe adults you trust.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Visitor Safety Check",
      prompt: "A guest asks you to come into a back room and close the door so nobody sees. What do you do?",
      choices: [
        {
          label: "Say 'No', walk straight out to Mom or Grandmother in the main room, and tell them",
          feedback: "Smart and brave! Closed-door secret requests are never safe.",
        },
        {
          label: "Go inside to be polite",
          feedback: "Safety always comes before politeness with closed doors.",
        },
      ],
    },
    transcript:
      "Selam: Hold up five fingers for your Circle of Trust—family, teacher, elder, faith leader, and neighbour. Stay in open spaces with visitors!",
    rememberTakeaway: "Keep five trusted adults in mind and never stay alone behind closed doors with an uneasy guest.",
    safeActionSteps: [
      "Practice naming all five Circle of Trust helpers with a parent.",
      "Move back to open shared family areas immediately if a visitor makes you uncomfortable.",
    ],
    quiz: [
      {
        id: "g11-q1",
        safetyTopic: "respect_protector",
        question: "Who belongs in your five-finger Circle of Trust?",
        options: [
          "Safe family, teacher, community elder, faith leader, and trusted neighbour",
          "Strangers met online",
          "Anyone who offers gifts for secrets",
        ],
        optionPictures: ["adult", "stop", "gift"],
        correctIndex: 0,
        explanation: "Having five trusted adults in different spaces ensures someone will always listen.",
      },
      {
        id: "g11-q2",
        safetyTopic: "saying_no",
        question: "What if a house guest makes you feel uncomfortable?",
        options: [
          "Leave the room right away and stay near safe family members",
          "Stay alone to look polite",
          "Lock the door",
        ],
        optionPictures: ["help", "stop", "secret"],
        correctIndex: 0,
        explanation: "You never have to stay alone with anyone who makes you uneasy.",
      },
    ],
  }),
  makeChildLesson({
    id: "girl-12",
    order: 16,
    moduleId: "girls-places-trust",
    moduleTitle: "Girls' Module 9: Circle of Trust, Visitors & Festivals",
    learningPathScope: "girls",
    settingTag: "Festivals, Water & Games",
    title: "Safe at Meskel, Timkat, Water & Games",
    shortDescription:
      "Practise staying close to family at Meskel and Timkat celebrations, fetching water safely, and spotting online stranger tricks.",
    moduleTag: "Girls' Path • Public & Online",
    illustrationType: "cyber",
    learningObjectives: [
      "Remember your family lost-child meeting plan during large festivals like Meskel or Timkat.",
      "Fetch water in safe daytime groups and tell an adult about online game strangers.",
    ],
    slides: [
      {
        title: "1. Staying safe during Meskel and Timkat",
        body: "Big celebrations bring music and crowds. Hold hands with family, know your parent's first name and neighbourhood, and agree on one bright meeting tree or gate before walking in.",
        simpleBody: "Hold hands in crowds, know your parent's name, and agree on a meeting spot.",
        keyTakeaway: "A lost-child plan keeps celebrations joyful and safe.",
      },
      {
        title: "2. Fetching water & online game safety",
        body: "Fetch water in daylight with friends or adults, and on family phones or games never share your photo, school name, or secret chats with strangers.",
        simpleBody: "Walk with friends for water in daylight, and tell an adult if an online stranger chats with you.",
        keyTakeaway: "Shared rules keep you safe both outside and on screens.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Festival & Phone Safety",
      prompt: "In a crowded Timkat celebration you lose sight of Grandmother for a moment. What is safest?",
      choices: [
        {
          label: "Stop, stay near a safe mother with children or festival steward, and never wander away with strangers",
          feedback: "Great thinking! Staying put near trusted helpers helps family find you quickly.",
        },
        {
          label: "Walk away with someone who says they will drive you home",
          feedback: "Never leave with anyone your family did not agree on.",
        },
      ],
    },
    transcript:
      "Selam: Plan ahead at Meskel and Timkat, fetch water in bright daylight with companions, and hand phones to an adult if strangers ask for secrets.",
    rememberTakeaway: "Stay close in crowds, fetch water with companions, and tell an adult about phone strangers.",
    safeActionSteps: [
      "Agree on one family meeting point before entering any market or festival.",
      "Show your parent right away if a game user asks for a photo or secret.",
    ],
    quiz: [
      {
        id: "g12-q1",
        safetyTopic: "saying_no",
        question: "What keeps you safe when fetching water or walking near the market?",
        options: [
          "Walking in bright daylight with trusted friends or family",
          "Walking alone in dark quiet alleys",
          "Following a stranger for sweets",
        ],
        optionPictures: ["respect", "stop", "gift"],
        correctIndex: 0,
        explanation: "Daytime group walks and trusted adults protect every child.",
      },
    ],
  }),
  makeChildLesson({
    id: "girl-13",
    order: 17,
    moduleId: "girls-fairness-help",
    moduleTitle: "Girls' Module 10: Fairness, Helping Friends & Help",
    learningPathScope: "girls",
    settingTag: "Rights & Family",
    title: "Equal Rights & Marriage Is for Grown-Ups",
    shortDescription:
      "Celebrate that girls and boys share equal rights to learn, play, and be heard—and understand gently that marriage is strictly for adults (18+).",
    moduleTag: "Girls' Path • Equal Futures",
    illustrationType: "rights",
    learningObjectives: [
      "Know that both girls and boys deserve school, play, safety, and equal voice.",
      "Understand in a gentle, age-appropriate way that marriage is for adults 18 and older.",
    ],
    slides: [
      {
        title: "1. Girls and boys belong in school equally",
        body: "At classroom desks and at home, girls and boys deserve equal time to study, play football or jump rope, share light chores fairly, and speak up safely.",
        simpleBody: "Girls and boys have the same rights to school, play, safety, and being heard.",
        keyTakeaway: "Every child has the right to be safe, learn, play, and be heard.",
      },
      {
        title: "2. A gentle story: Cousin Marta stays in school",
        body: "Young Mekdes saw her older cousin Marta packing school notebooks proudly instead of rushing into adult life. Grandmother smiled and said: 'School and growing safely come first—in Ethiopia, the minimum legal age for marriage is 18, for grown-ups!'",
        simpleBody: "Childhood is for school and growing safely; marriage is only for adults 18+.",
        keyTakeaway: "Marriage is strictly for adults—children belong in school.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Fairness for Every Child",
      prompt: "Who deserves to stay in school, play safely, and decide marriage only as an adult (18+)?",
      choices: [
        {
          label: "Both girls and boys equally",
          feedback: "Yes! Every child deserves education, safety, and an adult future by free choice.",
        },
        {
          label: "Only some children",
          feedback: "Every child has equal rights regardless of being a girl or boy.",
        },
      ],
    },
    transcript:
      "Selam: Girls and boys have equal rights to safety, learning, and play. Marriage is strictly for grown-ups age 18 and older!",
    rememberTakeaway: "I have the right to learn, play, and be heard—marriage is for grown-ups (18+).",
    safeActionSteps: [
      "Tell your teacher or a safe adult right away if anyone talks about taking a child out of school.",
    ],
    quiz: [
      {
        id: "g13-q1",
        safetyTopic: "respect_protector",
        question: "What is the minimum legal age for marriage discussed gently for adults?",
        options: [
          "18 years old—marriage is strictly for grown-ups",
          "9 years old",
          "12 years old",
        ],
        optionPictures: ["adult", "stop", "secret"],
        correctIndex: 0,
        explanation: "Childhood is for school, play, and growing safely; marriage is for adults 18+.",
      },
    ],
  }),
  makeChildLesson({
    id: "girl-14",
    order: 18,
    moduleId: "girls-fairness-help",
    moduleTitle: "Girls' Module 10: Fairness, Helping Friends & Help",
    learningPathScope: "girls",
    settingTag: "Trusted Support",
    title: "Helping a Friend & Where to Find Help",
    shortDescription:
      "Listen kindly to a worried friend without promising secrecy, and walk together to safe adults—remembering it is never the child's fault.",
    moduleTag: "Girls' Path • Finding Help",
    illustrationType: "support",
    learningObjectives: [
      "Support a worried friend by listening and telling a safe adult together.",
      "Know safe community helpers including teachers, health workers, elders, and Police Women & Children Units.",
    ],
    slides: [
      {
        title: "1. Helping a friend who feels scared",
        body: "If a classmate whispers that someone is hurting them or making them keep a scary secret, say: 'I believe you. I cannot keep an unsafe secret—let us tell our teacher or Auntie together!'",
        simpleBody: "Listen kindly, never promise to keep an unsafe secret, and tell a trusted adult together.",
        keyTakeaway: "Helping a friend means bringing safe grown-ups in right away.",
      },
      {
        title: "2. Where to find help—keep telling until someone listens",
        body: "Safe helpers include school teachers, clinic health workers, respectful community elders, Police Women & Children Units, and child helplines (local verified helpline numbers to be added — Pending Legal Review). Remember: it is NEVER the child's fault.",
        simpleBody: "Ask teachers, nurses, elders, or Police Women & Children Units—keep telling until someone listens.",
        keyTakeaway: "It is never the child's fault; keep telling safe adults until you get help.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Supporting a Friend Safely",
      prompt: "Your best friend says someone at the market scared her and begs you to promise never to tell an adult. What is best?",
      choices: [
        {
          label: "Listen gently, explain that unsafe secrets cannot be kept, and walk together to a trusted teacher or parent",
          feedback: "Compassionate and wise! Telling a safe adult together protects your friend.",
        },
        {
          label: "Keep the secret alone forever",
          feedback: "Keeping scary secrets keeps children unsafe; always get adult help.",
        },
      ],
    },
    transcript:
      "Selam: Never keep an unsafe secret for a friend—walk together to a teacher, health worker, or Police Women & Children Unit. It is never your fault!",
    rememberTakeaway: "Never keep unsafe secrets; it is never the child's fault—keep telling until someone listens.",
    safeActionSteps: [
      "Walk with your friend to a teacher, nurse, or trusted parent if they feel scared.",
      "Tell another trusted adult right away if the first person is too busy to listen.",
    ],
    verificationNote:
      "Draft — Pending Legal Review: Local child helpline numbers to be verified and added before public launch.",
    quiz: [
      {
        id: "g14-q1",
        safetyTopic: "unsafe_secrets",
        question: "If a friend shares a scary secret about being hurt, what should you do?",
        options: [
          "Listen kindly, do not promise secrecy, and tell a trusted adult together",
          "Promise to keep it a secret forever",
          "Laugh about it",
        ],
        optionPictures: ["help", "secret", "stop"],
        correctIndex: 0,
        explanation: "Unsafe secrets must always be shared with a safe grown-up so children stay protected.",
      },
      {
        id: "g14-q2",
        safetyTopic: "respect_protector",
        question: "Whose fault is it if an older person hurts or scares a child?",
        options: [
          "Never the child's fault—always keep telling safe adults until someone listens",
          "The child's fault",
          "Nobody can help",
        ],
        optionPictures: ["shield", "stop", "secret"],
        correctIndex: 0,
        explanation: "Children are never to blame for unsafe adult behavior.",
      },
    ],
  }),
];

export const EXTRA_BOYS_LESSONS: LessonItem[] = [
  makeChildLesson({
    id: "boy-8",
    order: 12,
    moduleId: "boys-body-feelings",
    moduleTitle: "Boys' Module 8: Polite 'No', NO-GO-TELL & Feelings",
    learningPathScope: "boys",
    settingTag: "Home & Coffee Ceremony",
    title: "My Body Is Mine & Say NO, Go Away, Tell",
    shortDescription:
      "Practise waving hello politely when you prefer space at family visits, and learn Selam's NO, GO, TELL steps.",
    moduleTag: "Boys' Path • Body Autonomy",
    illustrationType: "boundaries",
    learningObjectives: [
      "Know boys can politely decline unwanted kisses, rough tickles, or hugs.",
      "Practise Say NO, Go Away, Tell a trusted adult.",
    ],
    slides: [
      {
        title: "1. Polite boundaries at coffee ceremonies",
        body: "Just like Almaz and Dawit at family gatherings, boys also decide when they prefer a polite handshake or wave instead of hugs or kisses from visitors.",
        simpleBody: "Boys can politely offer a wave or handshake when they prefer personal space.",
        keyTakeaway: "Your body belongs to you—polite 'No' is respectful and brave.",
      },
      {
        title: "2. Three steps: Say NO, Go Away, Tell",
        body: "If any touch, wrestle, or game ever crosses your comfort line, use Selam's three steps: Say NO clearly, Go away to a safe room, and Tell a trusted grown-up.",
        simpleBody: "Say NO firmly, move away to a safe adult, and tell what happened.",
        keyTakeaway: "NO, GO, TELL keeps boys safe at home, school, and play.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Setting Space Politely",
      prompt: "Someone keeps tickling you after you already said stop. What is the next step?",
      choices: [
        {
          label: "Say NO firmly, walk away to Mom, Dad, or a teacher, and tell them",
          feedback: "Great choice! Moving away and telling gets adults to enforce safe boundaries.",
        },
        {
          label: "Keep quiet so people think you are tough",
          feedback: "Real toughness includes protecting your body boundaries.",
        },
      ],
    },
    transcript:
      "Selam: Boys decide their own greeting boundaries too! Use a polite wave and remember Say NO, Go Away, Tell anytime.",
    rememberTakeaway: "My body belongs to me—use NO, GO, TELL whenever touch feels wrong.",
    safeActionSteps: [
      "Say 'No thank you' or wave hello when you prefer space.",
      "Walk straight to a safe grown-up and tell them if anyone ignores your 'No'.",
    ],
    quiz: [
      {
        id: "b8-q1",
        safetyTopic: "body_autonomy",
        question: "Can a boy say 'No thank you' to a hug or rough game he dislikes?",
        options: [
          "Yes—every boy's body belongs to him and polite 'No' is always okay",
          "No—boys must accept rough touches",
          "Only adults can say no",
        ],
        optionPictures: ["wave", "stop", "secret"],
        correctIndex: 0,
        explanation: "Every child—boy or girl—owns their body boundaries.",
      },
    ],
  }),
  makeChildLesson({
    id: "boy-9",
    order: 13,
    moduleId: "boys-body-feelings",
    moduleTitle: "Boys' Module 8: Polite 'No', NO-GO-TELL & Feelings",
    learningPathScope: "boys",
    settingTag: "Market & Emotions",
    title: "Chala's Feelings Colours at the Market",
    shortDescription:
      "Join Chala at the market to use colours to name happy, scared, or confused feelings—and turn worry into calm help.",
    moduleTag: "Boys' Path • Feelings",
    illustrationType: "story",
    learningObjectives: [
      "Use green, yellow, and red feelings colours to check emotional and body safety.",
      "Share big feelings openly with trusted grown-ups.",
    ],
    slides: [
      {
        title: "1. Story: Chala names his feelings at the market",
        body: "At the busy livestock and grain market, Chala feels green-happy holding his uncle's hand, then yellow-confused when loud horns honk. Using colour words helps Chala explain what he needs calmly.",
        simpleBody: "Chala names happy, scared, and confused feelings with simple colours.",
        keyTakeaway: "Naming feelings with colours helps boys speak up clearly.",
      },
      {
        title: "2. Learn: Green, yellow, and red safety signals",
        body: "Green = safe and kind. Yellow = confused or unsure—ask a trusted adult. Red = scared or unsafe—stop, move away, and tell right away.",
        simpleBody: "Use green, yellow, and red cards to notice safe vs. unsafe moments.",
        keyTakeaway: "Red feelings mean move to safety and tell a safe grown-up.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Chala's Colour Check",
      prompt: "An older youth corners Chala behind a market stall and tells him to keep a secret. Which safety colour is this?",
      choices: [
        {
          label: "Red — Unsafe! Move quickly back to Uncle or a shopkeeper and tell them",
          feedback: "Exact answer! Scary secrets are always red warning moments.",
        },
        {
          label: "Green — Safe",
          feedback: "Never keep scary or pressured secrets.",
        },
      ],
    },
    transcript:
      "Selam: Feelings colours help Chala share when he feels green-calm, yellow-unsure, or red-scared.",
    rememberTakeaway: "Use colour clues to name your feelings and tell a safe adult when anything feels yellow or red.",
    safeActionSteps: [
      "Tell your parent or teacher your feeling colour today.",
    ],
    quiz: [
      {
        id: "b9-q1",
        safetyTopic: "body_autonomy",
        question: "Why does Chala use colours like green, yellow, and red at the market?",
        options: [
          "To name feelings like happy, confused, or scared and get help quickly",
          "To hide his feelings",
          "To count fruit",
        ],
        optionPictures: ["help", "secret", "stop"],
        correctIndex: 0,
        explanation: "Naming emotions helps boys recognize danger early and reach safe adults.",
      },
    ],
  }),
  makeChildLesson({
    id: "boy-10",
    order: 14,
    moduleId: "boys-care-safety",
    moduleTitle: "Boys' Module 9: Hurtful Words, Hitting & Fair Work",
    learningPathScope: "boys",
    settingTag: "School & Home",
    title: "Hurtful Words & Hitting That Hurts",
    shortDescription:
      "Learn that cruel teasing hurts boys too, and hitting that hurts or scares a child is never acceptable.",
    moduleTag: "Boys' Path • Safe Rules",
    illustrationType: "peer",
    learningObjectives: [
      "Know teasing, name-calling, and hurting hits are forms of harm—not harmless jokes.",
      "Tell a safe adult whenever words or hitting scare or hurt you.",
    ],
    slides: [
      {
        title: "1. Hurtful words and teasing at school",
        body: "Insults about a boy's voice, clothes, or crying hurt deeply. Strong friends never mock classmates and always get a teacher when teasing continues.",
        simpleBody: "Teasing hurts feelings too; strong friends speak kindly and ask teachers for help.",
        keyTakeaway: "True strength protects others' dignity instead of mocking them.",
      },
      {
        title: "2. Hitting that hurts is never okay",
        body: "Fair rules—like washing hands or waiting your turn—help everyone. Being hit, slapped, or threatened in a way that hurts or scares you is not okay; you always deserve to tell someone.",
        simpleBody: "Helpful rules guide us gently; hitting that hurts or scares is never okay.",
        keyTakeaway: "Always tell a safe adult if someone hits or frightens you.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Helping vs. Hurting",
      prompt: "Someone says 'boys don't feel pain' after hurting or teasing you at school. What is true?",
      choices: [
        {
          label: "Boys DO have feelings and deserve safety—tell a teacher, parent, or trusted adult",
          feedback: "100% right! Asking for help protects your body and feelings.",
        },
        {
          label: "Suffer quietly without telling",
          feedback: "Silence protects bullies; telling safe adults keeps everyone safe.",
        },
      ],
    },
    transcript:
      "Selam: Hurtful words and hitting that hurts or scares boys are never okay. Tell a parent, teacher, or trusted adult.",
    rememberTakeaway: "Hurtful words and hitting that hurts are wrong—boys deserve kindness and safety.",
    safeActionSteps: [
      "Report ongoing teasing or hitting to a trusted teacher or parent.",
    ],
    quiz: [
      {
        id: "b10-q1",
        safetyTopic: "respect_protector",
        question: "What should a boy do if someone hits him in a way that hurts or scares him?",
        options: [
          "Tell a parent, teacher, or trusted community adult",
          "Stay silent forever",
          "Hit someone smaller",
        ],
        optionPictures: ["help", "secret", "stop"],
        correctIndex: 0,
        explanation: "Every child has the right to live free from hurt and fear.",
      },
    ],
  }),
  makeChildLesson({
    id: "boy-11",
    order: 15,
    moduleId: "boys-care-safety",
    moduleTitle: "Boys' Module 9: Hurtful Words, Hitting & Fair Work",
    learningPathScope: "boys",
    settingTag: "Pastoral & Rural Life",
    title: "Care, Health & Safe Chores (Dawit's Story)",
    shortDescription:
      "Follow shepherd boy Dawit and friend Hirut to learn adults must feed and care for children, and heavy work never replaces school.",
    moduleTag: "Boys' Path • Care & Work",
    illustrationType: "support",
    learningObjectives: [
      "Understand adults must care for hungry or sick boys and girls.",
      "Know heavy loads or full-time herding/work instead of school is unfair for kids.",
    ],
    slides: [
      {
        title: "1. Story: Dawit asks for help while herding",
        body: "Young Dawit once tried carrying heavy water containers alone when his foot was injured because he thought boys shouldn't complain. A kind elder reminded him: 'Even strong lions travel in prides—asking for help shows wisdom!'",
        simpleBody: "Dawit learns asking a safe adult for care when sick or overloaded is smart strength.",
        keyTakeaway: "Boys deserve food, health care, rest, and school just as much as girls.",
      },
      {
        title: "2. Learn: Helping vs. too much work",
        body: "Helping feed chickens or tidy shoes after homework teaches responsibility. Missing school for heavy sacks, all-day herding, or market hauling is too much work.",
        simpleBody: "School comes first; light chores help, heavy work that replaces school does not.",
        keyTakeaway: "Every child has the right to learn and be cared for.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Dawit's Heavy Load",
      prompt: "A 9-year-old boy is told he cannot go to school because he must lift heavy loads all day. What helps?",
      choices: [
        {
          label: "Tell a respected elder, teacher, or safe relative so his school time is protected",
          feedback: "Well done! Community elders and teachers protect children's right to learn.",
        },
        {
          label: "Accept never learning to read",
          feedback: "Every child has the right to school and safe growth.",
        },
      ],
    },
    transcript:
      "Selam: Like Dawit, remember that real strength includes asking for help when hurt, hungry, or kept away from school.",
    rememberTakeaway: "Real strength asks for help; adults must care for children and protect their school time.",
    safeActionSteps: [
      "Tell a teacher, elder, or nurse if you or a friend is sick without care or kept out of school.",
    ],
    quiz: [
      {
        id: "b11-q1",
        safetyTopic: "respect_protector",
        question: "What does Dawit the shepherd boy learn about asking for help?",
        options: [
          "Asking a safe adult for help when hurt or overloaded shows strength and wisdom",
          "Only weak kids ask for help",
          "Boys should never speak up",
        ],
        optionPictures: ["help", "stop", "secret"],
        correctIndex: 0,
        explanation: "Asking for help keeps children safe, healthy, and able to stay in school.",
      },
    ],
  }),
  makeChildLesson({
    id: "boy-12",
    order: 16,
    moduleId: "boys-trust-places",
    moduleTitle: "Boys' Module 10: Circle of Trust, Visitors & Festivals",
    learningPathScope: "boys",
    settingTag: "Community & Home",
    title: "My Circle of Trust & Safe with Visitors",
    shortDescription:
      "Map your five-finger Circle of Trust—family, teacher, elder, faith leader, neighbour—and stay in open spaces with visitors.",
    moduleTag: "Boys' Path • Circle of Trust",
    illustrationType: "support",
    learningObjectives: [
      "Identify five trusted helpers in your daily life.",
      "Move out of closed rooms immediately if a visitor makes you feel uncomfortable.",
    ],
    slides: [
      {
        title: "1. Five trusted adults on your hand",
        body: "Tap each finger for a safe helper: 1) Safe family, 2) Teacher, 3) Community elder, 4) Faith leader, 5) Trusted neighbour. Having five helpers means you are never stuck without support.",
        simpleBody: "Remember five safe helpers: family, teacher, elder, faith leader, and neighbour.",
        keyTakeaway: "Safe adults are always ready to listen and help.",
      },
      {
        title: "2. Staying safe with visitors at home",
        body: "Whether a guest visits your home or calls you aside at a compound, you do not have to stay alone with anyone who makes you feel uneasy or pressures you for secrets.",
        simpleBody: "Walk into shared rooms with safe family if any guest makes you uneasy.",
        keyTakeaway: "Open spaces with family keep everyone safe.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Closed-Door Request",
      prompt: "A visitor asks you to come into a private shed to look at something secret on his phone. What do you do?",
      choices: [
        {
          label: "Say 'No', run back to Mom, Dad, or Grandmother right away, and tell them",
          feedback: "Great instinct! Never go into private spaces for phone secrets.",
        },
        {
          label: "Go inside to see",
          feedback: "Always refuse secret invitations and alert a parent.",
        },
      ],
    },
    transcript:
      "Selam: Remember your five-finger Circle of Trust and stay in open family areas whenever visitors arrive.",
    rememberTakeaway: "Know your five trusted helpers and never stay alone in closed spaces with an uneasy visitor.",
    safeActionSteps: [
      "Name five safe helpers on your fingers with a parent.",
    ],
    quiz: [
      {
        id: "b12-q1",
        safetyTopic: "respect_protector",
        question: "What should you do if a visitor asks you to stay alone with them and keep a secret?",
        options: [
          "Leave immediately, go to safe family members, and tell them",
          "Obey to be polite",
          "Say nothing",
        ],
        optionPictures: ["help", "stop", "secret"],
        correctIndex: 0,
        explanation: "Children never need to stay alone with anyone who makes them uneasy.",
      },
    ],
  }),
  makeChildLesson({
    id: "boy-13",
    order: 17,
    moduleId: "boys-trust-places",
    moduleTitle: "Boys' Module 10: Circle of Trust, Visitors & Festivals",
    learningPathScope: "boys",
    settingTag: "Festivals & Online",
    title: "Safe at Meskel, Timkat, Water & Games",
    shortDescription:
      "Stay safe with family at big festivals like Meskel and Timkat, fetch water safely, and tell adults about game or phone strangers.",
    moduleTag: "Boys' Path • Public & Online",
    illustrationType: "cyber",
    learningObjectives: [
      "Remember your family meeting plan at Meskel, Timkat, and busy markets.",
      "Tell an adult right away if an online stranger asks for private photos or secrets.",
    ],
    slides: [
      {
        title: "1. Crowds, Meskel, Timkat & fetching water",
        body: "Keep close to family during Meskel bonfires and Timkat processions. Memorize a trusted adult's phone number or home area, and fetch water only in daylight with friends.",
        simpleBody: "Stay close to family at festivals and fetch water with friends in daylight.",
        keyTakeaway: "Plans and companions keep public spaces fun and safe.",
      },
      {
        title: "2. Phones, football games & online strangers",
        body: "If someone playing an online game asks where you live, asks for a photo, or asks to chat in secret, pause the game and hand the phone to Mom or Dad right away.",
        simpleBody: "Never share private photos or secret chats online—show a safe adult right away.",
        keyTakeaway: "Safe adults help handle online strangers.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Smart Public & Game Choice",
      prompt: "An online game player promises free coins if you send a photo of yourself in your uniform. What do you do?",
      choices: [
        {
          label: "Say NO, close the chat, and show your parent or guardian immediately",
          feedback: "Smart move! Free coins are a classic trick—never send personal photos.",
        },
        {
          label: "Send the photo quietly",
          feedback: "Never share photos or personal details with online strangers.",
        },
      ],
    },
    transcript:
      "Selam: Stay with family at Meskel and Timkat, fetch water in daylight groups, and tell adults right away about phone strangers.",
    rememberTakeaway: "Stay close in crowds and never share photos, secrets, or locations online.",
    safeActionSteps: [
      "Check festival meeting spots with family before celebrations start.",
    ],
    quiz: [
      {
        id: "b13-q1",
        safetyTopic: "saying_no",
        question: "What should you do if an online game stranger asks you to keep a chat secret?",
        options: [
          "Stop playing and show a parent or trusted adult right away",
          "Keep chatting in secret",
          "Share your school address",
        ],
        optionPictures: ["help", "secret", "stop"],
        correctIndex: 0,
        explanation: "Trusted adults keep online spaces safe by blocking strangers.",
      },
    ],
  }),
  makeChildLesson({
    id: "boy-14",
    order: 18,
    moduleId: "boys-help-allies",
    moduleTitle: "Boys' Module 11: Helping Friends & Where to Find Help",
    learningPathScope: "boys",
    settingTag: "Trusted Support",
    title: "Helping a Friend & Where to Find Help",
    shortDescription:
      "Stand up safely for a friend without promising harmful secrecy, and learn where every child—boy or girl—can find real adult help.",
    moduleTag: "Boys' Path • Finding Help",
    illustrationType: "support",
    learningObjectives: [
      "Support a friend by listening kindly and telling a safe adult together.",
      "Know where to find help (teachers, clinics, elders, Police Women & Children Units) and keep telling until someone listens.",
    ],
    slides: [
      {
        title: "1. Helping a friend without keeping unsafe secrets",
        body: "If a friend tells you they are being bullied, beaten, or scared, listen calmly. Say: 'Thank you for telling me. We will not keep an unsafe secret—let's tell our teacher or elder together.'",
        simpleBody: "Listen to your friend, never keep an unsafe secret, and tell a safe adult together.",
        keyTakeaway: "True friendship brings trusted adults into scary problems.",
      },
      {
        title: "2. Where to find help—it is never your fault",
        body: "Helpers include teachers, health workers, respectful elders, Police Women & Children Units, and child helplines (local verified numbers to be added — Pending Legal Review). Remember: abuse is NEVER the child's fault. If one grown-up does not listen, keep telling until someone does.",
        simpleBody: "Ask teachers, nurses, elders, or Police Women & Children Units—keep telling until someone listens.",
        keyTakeaway: "Never give up asking for help; it is never the child's fault.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Being a Safe Helper Friend",
      prompt: "A classmate says an older youth threatened him on the way home and told him never to speak. What helps?",
      choices: [
        {
          label: "Listen with respect and walk together to tell a teacher, parent, or school principal",
          feedback: "Awesome teamwork! Getting safe adults stops threats safely.",
        },
        {
          label: "Keep quiet or go confront the older youth alone",
          feedback: "Never confront danger alone or keep dangerous secrets.",
        },
      ],
    },
    transcript:
      "Selam: Help friends by listening and bringing safe grown-ups in together. It is never a child's fault—keep telling until someone listens!",
    rememberTakeaway: "Listen to friends, skip unsafe secrets, and keep telling safe adults until someone listens.",
    safeActionSteps: [
      "Walk with your friend to tell a parent, teacher, or school counselor.",
      "Keep telling another safe adult if the first adult is busy.",
    ],
    verificationNote:
      "Draft — Pending Legal Review: Local child helpline numbers to be verified and added before public launch.",
    quiz: [
      {
        id: "b14-q1",
        safetyTopic: "respect_protector",
        question: "If the first grown-up you tell is busy and does not listen right away, what should you do?",
        options: [
          "Keep telling another trusted adult from your Circle of Trust until someone listens",
          "Give up and stay silent",
          "Blame yourself",
        ],
        optionPictures: ["help", "stop", "secret"],
        correctIndex: 0,
        explanation: "Never give up—keep telling safe helpers until you are heard and protected.",
      },
    ],
  }),
];
