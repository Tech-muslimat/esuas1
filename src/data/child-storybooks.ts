import { ChildLearningPath, LessonItem } from "@/types/dashboard";

export type StorybookSection = "shared" | ChildLearningPath;

export interface StorybookPage {
  pageNumber: number;
  chapterTitle: string;
  body: string;
  keyLesson: string;
  illustrationType: LessonItem["illustrationType"];
}

export interface ChildStorybook {
  id: string;
  title: string;
  subtitle: string;
  section: StorybookSection;
  ageRange: string;
  readingMinutes: number;
  coverTone: "plum" | "teal" | "coral";
  description: string;
  trustedAdultPrompt: string;
  pages: StorybookPage[];
}

export const CHILD_STORYBOOKS: ChildStorybook[] = [
  {
    id: "book-body-safety",
    title: "My Body Belongs to Me",
    subtitle: "Textbook 1 • Body Boundaries & Saying No",
    section: "shared",
    ageRange: "Ages 8–10",
    readingMinutes: 4,
    coverTone: "plum",
    description:
      "Learn about personal space, safe and unsafe touch, and your right to say 'No' loudly when something makes you uncomfortable.",
    trustedAdultPrompt:
      "Ask a parent, teacher, or trusted elder: Who are the 3 safe grown-ups I can always talk to?",
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "Chapter 1: You Are the Boss of Your Body",
        body: "From the top of your head to the tips of your toes, your body belongs to you. Just like your schoolbag or your favorite notebook, nobody is allowed to touch your private parts without a safe health reason with your parent or guardian present.",
        keyLesson: "My body belongs to me, and my feelings matter.",
        illustrationType: "boundaries",
      },
      {
        pageNumber: 2,
        chapterTitle: "Chapter 2: Safe Touch and Unsafe Touch",
        body: "A safe touch helps you feel cared for, healthy, and protected—like a high-five from a friend, a warm hug you want from family, or a doctor checkup while your parent is right beside you. An unsafe touch hurts your body, scares you, or breaks your private-parts rule.",
        keyLesson: "Safe touches feel kind and respectful. Unsafe touches never have to be kept secret.",
        illustrationType: "consent",
      },
      {
        pageNumber: 3,
        chapterTitle: "Chapter 3: Listen to Your Warning Bell",
        body: "Sometimes your body gives you smart clues before words come out. Your heart might beat fast, your tummy might feel tight, or you might suddenly want to step back. That inner warning bell is telling you to pause and move to safety.",
        keyLesson: "Trust your tummy warning bell—if something feels wrong, step away.",
        illustrationType: "story",
      },
      {
        pageNumber: 4,
        chapterTitle: "Chapter 4: Three Strong Words",
        body: "You can practice three brave steps anytime someone crosses your boundary: Say 'NO!' clearly, MOVE away to a bright place where other people are, and TELL a safe grown-up what happened right away.",
        keyLesson: "Say No, Move Away, and Tell a Safe Grown-Up.",
        illustrationType: "support",
      },
      {
        pageNumber: 5,
        chapterTitle: "Chapter 5: It Is Never Your Fault",
        body: "Even if someone is older, bigger, or someone your family knows, breaking a body safety rule is never a child's fault. Keep telling trusted adults—a parent, teacher, aunt, or school counselor—until someone listens and helps you.",
        keyLesson: "If someone breaks a safety rule, it is never your fault. Keep telling until you get help.",
        illustrationType: "rights",
      },
    ],
  },
  {
    id: "book-safe-secrets",
    title: "The Brave Voice of Selam & Dawit",
    subtitle: "Textbook 2 • Safe Surprises vs. Unsafe Secrets",
    section: "shared",
    ageRange: "Ages 8–10",
    readingMinutes: 4,
    coverTone: "teal",
    description:
      "Join Selam and Dawit as they discover the difference between happy birthday surprises and unsafe secrets that should always be shared.",
    trustedAdultPrompt:
      "Talk together at home: What is an example of a fun surprise, and what is a secret we must never keep?",
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "Chapter 1: Grandmother's Surprise Scarf",
        body: "Selam and Dawit were excited. Their mother had woven a colorful scarf for Grandmother's celebration on Sunday. 'Let us keep this a happy surprise until Sunday afternoon!' Mother smiled. Everyone felt joyful because the surprise would soon make Grandmother smile.",
        keyLesson: "A safe surprise is happy, temporary, and meant to be shared soon.",
        illustrationType: "story",
      },
      {
        pageNumber: 2,
        chapterTitle: "Chapter 2: When a Secret Feels Heavy",
        body: "Later that week, Dawit noticed that a secret that makes you feel scared, worried, or guilty is very different from a birthday surprise. If anyone says, 'Do not tell your parents or you will get in trouble,' that is an unsafe secret.",
        keyLesson: "Safe adults never ask children to keep scary or hurtful secrets from parents.",
        illustrationType: "boundaries",
      },
      {
        pageNumber: 3,
        chapterTitle: "Chapter 3: Gifts and Tricks",
        body: "Selam remembered what her teacher taught in class: nobody should offer sweets, money, phone gifts, or rides in exchange for keeping a secret or going somewhere alone. Real kindness never comes with a hidden rule to stay silent.",
        keyLesson: "Never trade your safety or silence for gifts, treats, or favors.",
        illustrationType: "consent",
      },
      {
        pageNumber: 4,
        chapterTitle: "Chapter 4: Who Is in Your Safety Circle?",
        body: "Every child can build a Safety Circle of five trusted helpers: parents or guardians, a school teacher, a school counselor, an older relative you trust, and community child helplines like 936.",
        keyLesson: "Know your Safety Circle so you always know who to tell.",
        illustrationType: "support",
      },
      {
        pageNumber: 5,
        chapterTitle: "Chapter 5: Speaking Up Helps Everyone",
        body: "When children speak up about unsafe secrets, they protect themselves and their friends too. Your voice is strong, honest, and deserves to be heard every single time.",
        keyLesson: "Breaking an unsafe secret is brave and keeps children safe.",
        illustrationType: "rights",
      },
    ],
  },
  {
    id: "book-walk-safe",
    title: "Walk Safe to School",
    subtitle: "Textbook 3 • School Walk & Community Safety",
    section: "shared",
    ageRange: "Ages 8–10",
    readingMinutes: 4,
    coverTone: "coral",
    description:
      "Practical daily habits for walking to and from school with friends, spotting unsafe situations, and finding help in the neighborhood.",
    trustedAdultPrompt:
      "Walk your school route with a grown-up and point out two bright, safe places where you can stop if you need help.",
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "Chapter 1: Walking Together",
        body: "Every morning at 7:30, Mekdes, Dawit, and their neighbors meet at the corner shop before walking to school. Walking in a group makes the trip fun and helps everyone watch out for one another.",
        keyLesson: "Walking with friends or trusted adults is always safer than walking alone.",
        illustrationType: "peer",
      },
      {
        pageNumber: 2,
        chapterTitle: "Chapter 2: Bright and Busy Paths",
        body: "Even when a narrow shortcut looks faster, staying on bright, familiar streets with open shops and neighbors keeps you visible and safe. Always tell your family which path you take to school and home.",
        keyLesson: "Stick to bright, open, familiar paths—skip dark or empty shortcuts.",
        illustrationType: "boundaries",
      },
      {
        pageNumber: 3,
        chapterTitle: "Chapter 3: What to Do If Someone Follows You",
        body: "If someone follows you, calls you over to a quiet spot, or grabs your arm, do not freeze or feel shy. Shout loudly, run toward a busy shop, a parent, or the school gate, and tell an adult immediately.",
        keyLesson: "Make noise, run toward safe people, and tell a grown-up right away.",
        illustrationType: "support",
      },
      {
        pageNumber: 4,
        chapterTitle: "Chapter 4: Helping a Friend in Trouble",
        body: "If you see a classmate being teased, bullied, or bothered on the way to school, stand beside your friend and walk together to a teacher or guard. Standing together shows true courage.",
        keyLesson: "Safe friends stick together and bring trusted adults to help.",
        illustrationType: "peer",
      },
      {
        pageNumber: 5,
        chapterTitle: "Chapter 5: Safe Arrival Check",
        body: "When you arrive at school or return home, let your parent or teacher know you arrived safely. Safe routines give you and your family peace of mind every day.",
        keyLesson: "Share your route and check in when you arrive safely.",
        illustrationType: "rights",
      },
    ],
  },
  {
    id: "book-hanna-future",
    title: "Hanna's Big Future",
    subtitle: "Textbook 4 • Girls' Confidence, Rights & Staying in School",
    section: "girls",
    ageRange: "Ages 8–10",
    readingMinutes: 4,
    coverTone: "plum",
    description:
      "Follow Hanna as she dreams of becoming an engineer, learns about girls' equal right to education, and discovers how trusted adults protect her dreams.",
    trustedAdultPrompt:
      "Share one big dream you have for school and ask your family how you can protect your study time.",
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "Chapter 1: Dreams Made of Stars",
        body: "Nine-year-old Hanna loved building tiny bridges out of sticks and clay after finishing her math homework. Her teacher told the class, 'Girls and boys have equal minds and equal rights to learn, lead, and dream big!'",
        keyLesson: "Every girl has an equal right to stay in school and chase big dreams.",
        illustrationType: "rights",
      },
      {
        pageNumber: 2,
        chapterTitle: "Chapter 2: Saying No to Unfair Pressure",
        body: "One day, an older neighbor teased Hanna and said girls did not need science books. Hanna felt upset, so she talked to her mother and her aunt. They reminded her that her education is protected by Ethiopian law and her community.",
        keyLesson: "Speak up when anyone tries to discourage your education or rights.",
        illustrationType: "consent",
      },
      {
        pageNumber: 3,
        chapterTitle: "Chapter 3: Protecting My Space",
        body: "Hanna also learned that being polite never means letting someone touch her or make her uncomfortable. She practiced standing tall, looking ahead, and saying, 'Stop, I do not like that,' in a firm, clear voice.",
        keyLesson: "Politeness never comes before your safety and personal boundaries.",
        illustrationType: "boundaries",
      },
      {
        pageNumber: 4,
        chapterTitle: "Chapter 4: Girls' Club Helpers",
        body: "At school, Hanna joined the Girls' Reading & Safety Club led by Teacher Tigist. Together, the girls practiced what to do if someone bothers them, how to support classmates, and how to reach the school counselor.",
        keyLesson: "Girls supporting girls builds confidence and safer schools.",
        illustrationType: "peer",
      },
      {
        pageNumber: 5,
        chapterTitle: "Chapter 5: Building Tomorrow",
        body: "With her books in her bag and supportive adults behind her, Hanna walked into class smiling. Knowing her rights helped her protect her voice, her body, and her bright future.",
        keyLesson: "Your voice, your safety, and your education belong to you.",
        illustrationType: "support",
      },
    ],
  },
  {
    id: "book-yonas-strength",
    title: "Yonas's Kind Strength",
    subtitle: "Textbook 5 • Boys' Feelings, Respect & Empathy",
    section: "boys",
    ageRange: "Ages 8–10",
    readingMinutes: 4,
    coverTone: "teal",
    description:
      "Discover how Yonas learns that real strength means being kind, sharing feelings honestly, respecting others' boundaries, and asking for help.",
    trustedAdultPrompt:
      "Ask a trusted grown-up: What does it mean to be both strong and gentle at school and at home?",
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "Chapter 1: Feelings Are for Everyone",
        body: "Sometimes people say boys should never cry or talk when they feel sad or scared. Yonas's father taught him something wiser: 'Noticing your feelings and talking about them takes real courage.'",
        keyLesson: "Boys have every right to express sadness, worry, and fear safely.",
        illustrationType: "story",
      },
      {
        pageNumber: 2,
        chapterTitle: "Chapter 2: Respecting Every 'No'",
        body: "During football practice, Yonas noticed a younger student looked tired and asked to stop playing tag. Yonas stopped right away and offered water. Listening the first time someone says 'Stop' or 'No' shows true leadership.",
        keyLesson: "Real strength means respecting everyone's 'No' immediately.",
        illustrationType: "consent",
      },
      {
        pageNumber: 3,
        chapterTitle: "Chapter 3: Body Safety Rules Protect Boys Too",
        body: "Yonas learned in class that body boundaries protect boys just as much as girls. Nobody—older student, neighbor, or stranger—is allowed to hit, humiliate, or touch a boy's private parts or force him to keep hurtful secrets.",
        keyLesson: "Boys deserve full protection from harm, bullying, and unsafe touch.",
        illustrationType: "boundaries",
      },
      {
        pageNumber: 4,
        chapterTitle: "Chapter 4: Standing Up Against Bullying",
        body: "When some older boys teased a classmate for carrying his sister's books, Yonas calmly stood beside his friend and walked with him to the teacher's office. Standing up kindly stops bullying before it grows.",
        keyLesson: "Be an ally: stand beside friends and bring a safe adult when bullying happens.",
        illustrationType: "peer",
      },
      {
        pageNumber: 5,
        chapterTitle: "Chapter 5: Asking for Help Is Smart",
        body: "Whenever Yonas feels confused, pressured, or unsafe, he knows asking a parent, coach, or teacher for help is never weakness—it is how smart people stay safe and help others.",
        keyLesson: "Kindness, respect, and asking for help are signs of true strength.",
        illustrationType: "support",
      },
    ],
  },
  {
    id: "book-safe-screens",
    title: "Safe Screens & Kind Words",
    subtitle: "Textbook 6 • Phone, Tablet & Online Safety",
    section: "shared",
    ageRange: "Ages 8–10",
    readingMinutes: 4,
    coverTone: "coral",
    description:
      "Simple rules for using phones, watching videos, or playing games safely—protecting your name, photos, and feelings online.",
    trustedAdultPrompt:
      "Show your parent or guardian the apps or videos you watch, and agree on screen rules together.",
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "Chapter 1: Keep Personal Clues Private",
        body: "When using a phone or tablet, never share your real full name, school name, home address, or photos of yourself with strangers online. Use fun nicknames just like we do here!",
        keyLesson: "Never share real names, photos, schools, or locations online.",
        illustrationType: "cyber",
      },
      {
        pageNumber: 2,
        chapterTitle: "Chapter 2: Strangers Behind Screens",
        body: "Someone messaging you in a game or video app might pretend to be a kid your age even if they are not. Never agree to meet someone from the internet or move to a private chat without your parent.",
        keyLesson: "Keep online chats visible to your parent or guardian—never meet online strangers.",
        illustrationType: "boundaries",
      },
      {
        pageNumber: 3,
        chapterTitle: "Chapter 3: If You See Something Scary",
        body: "If a scary picture, mean message, or strange video pops up on a screen, do not feel ashamed. Close the screen right away and bring the device to a parent or trusted adult so they can block it.",
        keyLesson: "Close scary content right away and tell a grown-up—you will not be blamed.",
        illustrationType: "support",
      },
      {
        pageNumber: 4,
        chapterTitle: "Chapter 4: Kind Words Everywhere",
        body: "Whether we talk in the schoolyard or type a message on a phone, kind words build safe friendships. Never tease, share embarrassing photos of classmates, or forward hurtful rumors.",
        keyLesson: "Use kind words online and offline, and protect friends' privacy.",
        illustrationType: "peer",
      },
      {
        pageNumber: 5,
        chapterTitle: "Chapter 5: Screen-Free Rest Time",
        body: "Remember to put phones away before bedtime and spend time reading, playing outside, and talking with family. Balanced screens keep your mind happy and safe.",
        keyLesson: "Ask a grown-up before downloading apps and enjoy screen-free family time.",
        illustrationType: "rights",
      },
    ],
  },
];
