import { LessonItem } from "@/types/dashboard";

const TEEN_DRAFT_REVIEW =
  "Draft — Pending Legal Review: Specific Ethiopian statutory articles, local health/education office names, and verified regional helplines must be confirmed by qualified Ethiopian legal and child-protection reviewers before public launch.";

export const EXTRA_TEEN_LESSONS: LessonItem[] = [
  {
    id: "teen-digital-2",
    order: 17,
    moduleId: "teen-mod-4",
    moduleTitle: "Module 4: Digital Life",
    settingTag: "Social Apps & Accounts",
    title: "Sharing, Privacy Settings & Content Takedowns",
    shortDescription:
      "Learn what never to post, how to lock down Telegram/TikTok/social privacy settings, and how to request harmful content removal.",
    moduleTag: "Digital Privacy",
    durationMinutes: 9,
    xpReward: 150,
    status: "locked",
    progressPercent: 0,
    illustrationType: "cyber",
    offlineReady: true,
    verificationNote: TEEN_DRAFT_REVIEW,
    learningObjectives: [
      "Identify personal details and photos that should stay off public or group feeds.",
      "Configure two-step verification, group-invite locks, and takedown reporting.",
    ],
    slides: [
      {
        title: "1. Scenario: The class Telegram invite leak",
        body: "Hana joins a large study channel where strangers can see her phone number and profile photos. Suddenly an unknown account messages her with fake school announcements asking for her home kebele and uniform photo.",
        simpleBody: "Open Telegram groups can expose your phone number and photos to strangers unless privacy is locked.",
        keyTakeaway: "Keep your phone number, location, and personal photos hidden from strangers.",
      },
      {
        title: "2. Learn: Locking down settings & requesting takedowns",
        body: "Set 'Who can see my phone number' and 'Who can add me to groups' to 'My Contacts' or 'Nobody', turn on Two-Step Verification, and use platform report-and-takedown tools immediately if someone posts your image without permission.",
        simpleBody: "Restrict phone visibility, block unwanted group invites, enable 2-step login, and report unauthorized posts.",
        keyTakeaway: "Strong privacy settings stop harassment before it spreads.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Safe Privacy Check",
      prompt: "Which account setting keeps your identity safest in school study chats?",
      choices: [
        {
          label: "Hide phone number from non-contacts, disable auto-add to random groups, and enable two-step verification",
          feedback: "Smart! Locking group invites and phone visibility prevents strangers from contacting or impersonating you.",
        },
        {
          label: "Keep your phone number and location public so anyone can message",
          feedback: "Public numbers and locations make grooming, harassment, and fake-account scams much easier.",
        },
      ],
    },
    transcript:
      "Kora: Never post school IDs, home addresses, or private photos online. Lock privacy settings to contacts-only and report non-consensual posts right away.",
    safeActionCard: {
      title: "3-Minute Privacy Checklist",
      steps: [
        "Set Phone Number, Last Seen, and Group Invites to 'My Contacts' or 'Nobody'.",
        "Enable a Two-Step Verification PIN on Telegram, TikTok, or email accounts.",
        "Use in-app 'Report -> Non-consensual / Harassment' and tell a trusted adult if someone posts your photo.",
      ],
      helpGuidance: TEEN_DRAFT_REVIEW,
    },
    quiz: [
      {
        id: "tdig2-q1",
        question: "If someone posts an embarrassing or private photo of you online without consent, what is your first smart move?",
        options: [
          "Save proof without forwarding, block the poster, use the platform takedown report, and tell a trusted adult",
          "Share it to your own followers to explain",
          "Delete your account silently without reporting the post",
        ],
        correctIndex: 0,
        explanation: "Saving proof calmly, blocking, using platform takedown tools, and informing a trusted adult helps remove harm faster.",
      },
    ],
  },
  {
    id: "teen-media-5",
    order: 22,
    moduleId: "teen-mod-media",
    moduleTitle: "Extra Module: Pornography, Media and Your Safety",
    settingTag: "Healthy Relationships",
    title: "2. Effects on Thinking, Body Image & Real Relationships",
    shortDescription:
      "Understand how commercial media distorts body image, consent, and intimacy—and why real care rests on mutual respect.",
    moduleTag: "Media Literacy",
    durationMinutes: 9,
    xpReward: 150,
    status: "locked",
    progressPercent: 0,
    illustrationType: "consent",
    offlineReady: true,
    verificationNote: TEEN_DRAFT_REVIEW,
    learningObjectives: [
      "Spot unrealistic body ideals and distorted consent expectations in explicit media.",
      "Compare performative media with real respect, communication, and patience.",
    ],
    slides: [
      {
        title: "1. Staged media vs. real bodies and respect",
        body: "Explicit clips use angles, lighting, editing, and scripted acting that create unfair worries about how bodies should look and push unrealistic expectations that pressure peers.",
        simpleBody: "Explicit clips are acted and edited; real human relationships grow through respect and clear communication.",
        keyTakeaway: "Real intimacy is built on consent, comfort, and communication—not performance.",
      },
      {
        title: "2. How unhealthy media can harm friendships",
        body: "Repeated exposure can make pressure, rough treatment, or ignoring a partner's hesitation seem normal. Pausing, asking honest questions, and focusing on respectful friendships protects your wellbeing.",
        simpleBody: "Real friendships never pressure anyone or ignore hesitation.",
        keyTakeaway: "Respect means checking in and stopping whenever someone feels uncomfortable.",
      },
    ],
    activity: {
      type: "sorting",
      title: "Real Respect vs. Media Distortion",
      prompt: "Which idea belongs in healthy real-life relationships?",
      choices: [
        {
          label: "Mutual respect, honest listening, and respecting 'No' right away",
          feedback: "Correct. Real relationships value dignity, patience, and genuine consent.",
        },
        {
          label: "Pressuring someone because videos make pressure look normal",
          feedback: "Videos are scripted performance; pressure in real life violates consent.",
        },
      ],
    },
    transcript:
      "Kora: Explicit media is acted and edited. Real human closeness is built on mutual respect, honest talk, and clear consent.",
    safeActionCard: {
      title: "Healthy Perspective Steps",
      steps: [
        "Notice when edited images or clips cause stress about your body or relationships.",
        "Speak with a trusted school counselor or youth-friendly health worker if you have questions.",
      ],
      helpGuidance: TEEN_DRAFT_REVIEW,
    },
    quiz: [
      {
        id: "tmed5-q1",
        question: "What builds healthy real-life relationships according to Safe Steps?",
        options: [
          "Respect, clear communication, and mutual consent",
          "Copying scripted scenes seen online",
          "Ignoring a friend's discomfort",
        ],
        correctIndex: 0,
        explanation: "Real closeness grows from respect, honesty, and freely given consent.",
      },
    ],
  },
  {
    id: "teen-media-6",
    order: 23,
    moduleId: "teen-mod-media",
    moduleTitle: "Extra Module: Pornography, Media and Your Safety",
    settingTag: "Accidental Exposure",
    title: "3. If You See It by Accident: Calm First Steps",
    shortDescription:
      "Know what to do if explicit pop-ups, links, or shared clips appear unexpectedly—close calmly, do not forward, and ask questions without fear.",
    moduleTag: "Zero-Shame Safety",
    durationMinutes: 8,
    xpReward: 140,
    status: "locked",
    progressPercent: 0,
    illustrationType: "cyber",
    offlineReady: true,
    verificationNote: TEEN_DRAFT_REVIEW,
    learningObjectives: [
      "Understand accidental exposure is never your fault.",
      "Practise closing, avoiding forwarding, and asking a trusted adult calmly.",
    ],
    slides: [
      {
        title: "1. Not your fault: Pop-ups, mislabeled links & shared chats",
        body: "Sometimes a mislabeled TikTok link, pirated movie site, or class chat sends explicit content out of nowhere. Feeling startled or embarrassed is normal—you did nothing wrong.",
        simpleBody: "Seeing unexpected adult content through a tricked link or group chat is never your fault.",
        keyTakeaway: "Accidental exposure brings zero shame: close it immediately.",
      },
      {
        title: "2. Close, don't share, ask safely",
        body: "1) Close the tab or leave the group chat immediately, 2) Never forward it—even to ask 'what is this?', and 3) Tell a trusted parent, teacher, or school health worker so they can block the source.",
        simpleBody: "Close it right away, never forward it, and tell a trusted adult without fear.",
        keyTakeaway: "Not forwarding protects both you and younger classmates.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Unexpected Link Pop-Up",
      prompt: "You tap a link for football highlights and an adult page opens automatically. What should you do?",
      choices: [
        {
          label: "Close the tab right away, do not share the link, and let a parent or trusted adult know if needed",
          feedback: "Exact right response! Zero shame—closing quickly and not forwarding keeps you safe.",
        },
        {
          label: "Send the link to a friend to check if it happens on their phone too",
          feedback: "Sharing the link spreads unwanted exposure to friends.",
        },
      ],
    },
    transcript:
      "Kora: If you see explicit content by accident, it is not your fault. Close it, never share it, and ask a trusted adult without fear.",
    safeActionCard: {
      title: "3-Step Accidental Exposure Plan",
      steps: [
        "Close the window/app immediately.",
        "Do not screenshot, save, or forward the link to anyone.",
        "Tell a parent, teacher, or counselor calmly if you feel shaken or want help blocking a sender.",
      ],
      helpGuidance: TEEN_DRAFT_REVIEW,
    },
    quiz: [
      {
        id: "tmed6-q1",
        question: "If a classmate sends an explicit clip by mistake or trick in a chat, what is the right move?",
        options: [
          "Close it immediately, never forward it, and inform a trusted adult",
          "Forward it to ask friends about it",
          "Blame yourself for opening the message",
        ],
        correctIndex: 0,
        explanation: "Accidental exposure is never your fault; closing and not sharing keeps everyone safe.",
      },
    ],
  },
  {
    id: "teen-media-7",
    order: 26,
    moduleId: "teen-mod-media",
    moduleTitle: "Extra Module: Pornography, Media and Your Safety",
    settingTag: "Cybercrime & Reporting",
    title: "6. Sextortion, Blackmail & Police Cybercrime Support",
    shortDescription:
      "Never pay money or send more images to a blackmailer; preserve proof safely, block, and report to trusted adults and cybercrime police.",
    moduleTag: "Anti-Sextortion",
    durationMinutes: 10,
    xpReward: 160,
    status: "locked",
    progressPercent: 0,
    illustrationType: "cyber",
    offlineReady: true,
    verificationNote: TEEN_DRAFT_REVIEW,
    learningObjectives: [
      "Understand that blackmailers keep demanding more if paid.",
      "Know the exact person breaking the law is the blackmailer—never the teen.",
    ],
    slides: [
      {
        title: "1. Why paying or obeying a blackmailer never works",
        body: "When an online threat demands mobile money or another image to 'stay quiet,' paying once almost always leads to bigger threats tomorrow. Breaking silence with a trusted adult takes their power away.",
        simpleBody: "Never pay or send another photo—blackmailers keep demanding more until stopped by safe adults.",
        keyTakeaway: "The blackmailer is breaking the law, not you.",
      },
      {
        title: "2. Preserve proof, block & report",
        body: "Take safe screenshots of the chat threats and profile URL/username (never save explicit photos), block the account, report on the platform, and go with a trusted adult to school protection officers or police cybercrime units (Draft — Pending Legal Review).",
        simpleBody: "Screenshot threat texts/usernames safely, block the sender, and tell a trusted adult and police cybercrime unit.",
        keyTakeaway: "Support teams help stop extortion while protecting your privacy.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Breaking Sextortion Pressure",
      prompt: "An online stranger threatens to message your school friends unless you transfer 500 Birr by tonight. What do you do?",
      choices: [
        {
          label: "Do NOT pay or send anything; save threat screenshots, block them, and tell a trusted parent/teacher immediately",
          feedback: "Strong, protective move. Paying feeds extortion, while adult support + blocking stops it.",
        },
        {
          label: "Send the money quietly hoping they will delete everything",
          feedback: "Blackmailers rarely delete anything after payment; they ask for more money later.",
        },
      ],
    },
    transcript:
      "Kora: Never pay a blackmailer or send more images. Save threat proof, block, and report with a trusted adult—you are not at fault.",
    safeActionCard: {
      title: "Anti-Sextortion Response",
      steps: [
        "Do not send money, phone cards, or extra photos.",
        "Save screenshots of threats and usernames cleanly (without forwarding private images).",
        "Block the account, tell a trusted adult, and report to the platform & cybercrime police (verify local desk).",
      ],
      helpGuidance: TEEN_DRAFT_REVIEW,
    },
    quiz: [
      {
        id: "tmed7-q1",
        question: "In an online blackmail or sextortion attempt against a student under 18, who is breaking the law?",
        options: [
          "The blackmailer making threats and coercing the student",
          "The student who asked a teacher for help",
          "Nobody online",
        ],
        correctIndex: 0,
        explanation: "Extortion and possession/sharing of sexual images of minors are serious crimes by the perpetrator.",
      },
    ],
  },
  {
    id: "teen-media-8",
    order: 28,
    moduleId: "teen-mod-media",
    moduleTitle: "Extra Module: Pornography, Media and Your Safety",
    settingTag: "Wellbeing & Habits",
    title: "8. Unhealthy Habits & Getting Support Without Punishment",
    shortDescription:
      "Spot signs that screen or adult-media habits are hurting sleep or focus—and get calm counselor or medical support without shame.",
    moduleTag: "Self-Care & Support",
    durationMinutes: 9,
    xpReward: 150,
    status: "locked",
    progressPercent: 0,
    illustrationType: "support",
    offlineReady: true,
    verificationNote: TEEN_DRAFT_REVIEW,
    learningObjectives: [
      "Recognize signs when media habits disrupt sleep, studies, mood, or real friendships.",
      "Know practical boundary steps and shame-free counselor or clinic help.",
    ],
    slides: [
      {
        title: "1. Noticing when a habit becomes heavy",
        body: "Staying awake late hiding a phone, feeling anxious about schoolwork, or feeling unable to stop checking risky links are signals that your mind needs healthier routines and support—not self-hatred.",
        simpleBody: "Losing sleep, missing homework, or feeling anxious are signs to adjust phone habits and ask for support.",
        keyTakeaway: "Spotting a habit early is healthy self-awareness.",
      },
      {
        title: "2. Practical resets & non-punitive counseling",
        body: "Practical steps: charge your phone outside the bedroom, leave unsafe Telegram groups, spend study/sports hours offline with peers, and speak openly with a school counselor or clinic health worker—they help without shaming or punishing you.",
        simpleBody: "Charge phones outside your bed, replace screen time with friends/study, and ask a counselor without fear.",
        keyTakeaway: "Counselors and health workers support teens with respect and confidentiality.",
      },
    ],
    activity: {
      type: "reflection",
      title: "Healthy Phone Routine",
      prompt: "What is one simple phone boundary (like charging outside your sleeping area or muting late-night groups) that protects your sleep and focus?",
      reflectionPrompt: "Example: 'Plug phone in the living room by 9:30 PM and play football after school.'",
    },
    transcript:
      "Kora: If media habits start hurting your sleep or mood, change your screen routine and talk to a counselor or doctor—help is shame-free.",
    safeActionCard: {
      title: "Practical Digital Reset",
      steps: [
        "Leave groups or unfollow channels that keep tempting or stressful links.",
        "Keep devices out of bedrooms overnight.",
        "Reach out to a school counselor or youth-friendly health worker if you want supportive advice.",
      ],
      helpGuidance: TEEN_DRAFT_REVIEW,
    },
    quiz: [
      {
        id: "tmed8-q1",
        question: "How do school counselors and clinic health workers respond when teens ask for help with stressful media habits?",
        options: [
          "With practical guidance, privacy, and support—without shame or punishment",
          "By mocking the teen in class",
          "Only adults are allowed to ask questions",
        ],
        correctIndex: 0,
        explanation: "Health workers and counselors support young people constructively without judgment.",
      },
    ],
  },
  {
    id: "teen-media-9",
    order: 29,
    moduleId: "teen-mod-media",
    moduleTitle: "Extra Module: Pornography, Media and Your Safety",
    settingTag: "Trusted Conversation",
    title: "9. Talking to a Trusted Adult: Real Practice Scripts",
    shortDescription:
      "Practice clear ways to start tough conversations with parents, teachers, or health extension workers—even if home talk feels awkward.",
    moduleTag: "Help-Seeking Scripts",
    durationMinutes: 9,
    xpReward: 160,
    status: "locked",
    progressPercent: 0,
    illustrationType: "support",
    offlineReady: true,
    verificationNote: TEEN_DRAFT_REVIEW,
    learningObjectives: [
      "Use natural, respectful conversation openers in your own language.",
      "Know where to go (counselor, health extension worker, girls'/youth club leader) if a first adult brushes you off.",
    ],
    slides: [
      {
        title: "1. Breaking family silence with calm openers",
        body: "Many Ethiopian families rarely discuss online media or harassment openly, making teens feel awkward starting. Simple openers help: 'Teacher, a classmate sent an unsafe link in our group—can you help me handle it safely?'",
        simpleBody: "Use a simple opener with a teacher, parent, or club leader so you don't carry worry alone.",
        keyTakeaway: "Prepared sentences make asking for help much easier.",
      },
      {
        title: "2. What if the first adult doesn't listen—or home isn't safe?",
        body: "If the first adult feels too busy or dismissive, go to another trusted helper: a school counselor, girls'/youth club patron, or local health extension worker. Keep going until someone listens and protects you.",
        simpleBody: "If one adult won't listen or home isn't safe, go to a counselor, health extension worker, or club leader.",
        keyTakeaway: "You always have backup trusted adults ready to support you.",
      },
    ],
    activity: {
      type: "scenario",
      title: "Backup Helper Choice",
      prompt: "You try talking to an older relative about online blackmail, and they tell you 'just ignore it.' What is your next step?",
      choices: [
        {
          label: "Go right away to your school counselor, gender-club teacher, or local health extension worker",
          feedback: "Yes! Never stop at one dismissive answer—reach trained school or health helpers.",
        },
        {
          label: "Keep quiet and face the blackmailer alone",
          feedback: "Always move to a second trusted adult when the first fails to help.",
        },
      ],
    },
    transcript:
      "Kora: Practice a calm opener in your own language—and if the first adult does not listen or home feels unsafe, speak to a school counselor, health extension worker, or club leader.",
    safeActionCard: {
      title: "Practice Scripts & Backup Helpers",
      steps: [
        "Script: 'Can I speak with you privately? Something unsafe was shared/happened and I need adult advice.'",
        "Backup helpers if home is unsafe: school counselor, girls'/youth club leader, health extension worker, or Women & Children Affairs office.",
      ],
      helpGuidance: TEEN_DRAFT_REVIEW,
    },
    quiz: [
      {
        id: "tmed9-q1",
        question: "If home is not safe or the first adult you tell does not listen, who can you turn to next?",
        options: [
          "A school counselor, health extension worker, or school club leader",
          "Nobody — give up asking for help",
          "The person harassing you",
        ],
        correctIndex: 0,
        explanation: "School counselors, club patrons, and health workers provide safe alternate support.",
      },
    ],
  },
];
