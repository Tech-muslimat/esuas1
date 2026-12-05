import { LessonItem } from "@/types/dashboard";

const ADULT_DRAFT_REVIEW =
  "Draft — Pending Legal Review: Specific Ethiopian labor proclamations, Criminal Code articles, campus senate policies, and local help office contacts must be verified by qualified legal-aid professionals before launch.";

function makeAdultLesson(cfg: {
  id: string;
  order: number;
  moduleId: string;
  moduleTitle: string;
  adultTrackScope: "campus-work" | "home-family";
  settingTag: string;
  title: string;
  shortDescription: string;
  moduleTag: string;
  illustrationType: LessonItem["illustrationType"];
  scenarioTitle: string;
  scenarioBody: string;
  scenarioSimple: string;
  scenarioTakeaway: string;
  rightsTitle: string;
  rightsBody: string;
  rightsSimple: string;
  rightsTakeaway: string;
  activity: LessonItem["activity"];
  actionSteps: string[];
  rememberTakeaway: string;
  quizId: string;
  quizQuestion: string;
  quizOptions: [string, string, string];
  quizExplanation: string;
  xpReward?: number;
}): LessonItem {
  return {
    id: cfg.id,
    order: cfg.order,
    moduleId: cfg.moduleId,
    moduleTitle: cfg.moduleTitle,
    adultTrackScope: cfg.adultTrackScope,
    settingTag: cfg.settingTag,
    title: cfg.title,
    shortDescription: cfg.shortDescription,
    moduleTag: cfg.moduleTag,
    durationMinutes: 12,
    xpReward: cfg.xpReward ?? 200,
    status: "locked",
    progressPercent: 0,
    illustrationType: cfg.illustrationType,
    offlineReady: true,
    verificationNote: ADULT_DRAFT_REVIEW,
    learningObjectives: [cfg.scenarioTakeaway, cfg.rightsTakeaway],
    slides: [
      {
        title: cfg.scenarioTitle,
        body: cfg.scenarioBody,
        simpleBody: cfg.scenarioSimple,
        keyTakeaway: cfg.scenarioTakeaway,
      },
      {
        title: cfg.rightsTitle,
        body: cfg.rightsBody,
        simpleBody: cfg.rightsSimple,
        keyTakeaway: cfg.rightsTakeaway,
      },
    ],
    activity: cfg.activity,
    transcript: `Selam: ${cfg.rememberTakeaway}`,
    safeActionCard: {
      title: "Practical Action Steps",
      steps: cfg.actionSteps,
      helpGuidance: ADULT_DRAFT_REVIEW,
    },
    rememberTakeaway: cfg.rememberTakeaway,
    quiz: [
      {
        id: cfg.quizId,
        question: cfg.quizQuestion,
        options: cfg.quizOptions,
        correctIndex: 0,
        explanation: cfg.quizExplanation,
      },
    ],
  };
}

/* -------------------------------------------------------------------------- */
/* EXTRA CAMPUS & WORK LESSONS (adult-cw-5..17 -> Total 20 with shared+cw1-4) */
/* -------------------------------------------------------------------------- */
export const EXTRA_CAMPUS_WORK_LESSONS: LessonItem[] = [
  makeAdultLesson({
    id: "adult-cw-5",
    order: 2,
    moduleId: "adult-mod-cw-1",
    moduleTitle: "Module 1: Campus Life and Relationships",
    adultTrackScope: "campus-work",
    settingTag: "Campus & Dormitories",
    title: "Consent Between Adults",
    shortDescription:
      "Apply free, clear, ongoing, and reversible consent in university dorm parties and adult social life.",
    moduleTag: "Campus • Consent",
    illustrationType: "consent",
    scenarioTitle: "1. Scenario: Dorm party expectations",
    scenarioBody:
      "After an end-of-semester dorm gathering, a student says yes to walking back together, then decides at the corridor door they want to call it a night. Pressure such as 'You already walked with me' ignores how consent works.",
    scenarioSimple: "Agreeing to hang out or walk together does not obligate any physical intimacy.",
    scenarioTakeaway: "Consent is free, clear, ongoing, and can be withdrawn at any moment.",
    rightsTitle: "2. Rights & responsibilities",
    rightsBody:
      "Respecting a stopped or hesitant 'No' is every adult's responsibility. Silence, awkward laughter, or fear never signals agreement.",
    rightsSimple: "Only enthusiastic agreement counts; stopping when asked is mandatory.",
    rightsTakeaway: "Free consent can never be pressured or assumed from past closeness.",
    activity: {
      type: "scenario",
      title: "Withdrawing Consent Respectfully",
      prompt: "Someone agreed to hang out earlier in the evening, then asks to stop and go home. What respects adult consent?",
      choices: [
        {
          label: "Stop immediately without guilt-tripping and respect their choice to leave",
          feedback: "Correct. Consent is ongoing and reversible at any point.",
        },
        {
          label: "Argue that changing their mind is unfair",
          feedback: "Pressuring someone after they say stop violates consent.",
        },
      ],
    },
    actionSteps: [
      "Check in verbally and stop right away if a peer seems hesitant or uncomfortable.",
      "Share rides and buddy checks with trusted friends leaving campus events.",
    ],
    rememberTakeaway: "Adult consent is free, clear, ongoing, and always reversible.",
    quizId: "acw5-q1",
    quizQuestion: "Which statement accurately describes adult consent?",
    quizOptions: [
      "It must be free, clear, ongoing, and can be withdrawn anytime",
      "Once someone agrees to sit together, they cannot change their mind",
      "Silence counts as agreement",
    ],
    quizExplanation: "Ongoing, freely given agreement is required at every stage.",
  }),
  makeAdultLesson({
    id: "adult-cw-6",
    order: 3,
    moduleId: "adult-mod-cw-1",
    moduleTitle: "Module 1: Campus Life and Relationships",
    adultTrackScope: "campus-work",
    settingTag: "Social Safety",
    title: "Alcohol, Khat and Consent",
    shortDescription:
      "Recognize why intoxicated or sleeping people cannot consent, spot drink tampering risks, and protect friends safely.",
    moduleTag: "Campus • Alcohol & Khat",
    illustrationType: "boundaries",
    scenarioTitle: "1. Scenario: Unattended drinks off-campus",
    scenarioBody:
      "At an off-campus lounge, Bekele notices someone offering his tired friend repeated spiked drinks and offering khat after she already slurs her words. Stepping in early prevents harm.",
    scenarioSimple: "Someone who is drunk, high on khat, or asleep cannot give legal or ethical consent.",
    scenarioTakeaway: "Intoxication removes the ability to consent.",
    rightsTitle: "2. Rights & responsibilities",
    rightsBody:
      "Looking out for friends—never leaving a dizzy peer behind with strangers, keeping drinks attended, and arranging trusted rides—prevents assault.",
    rightsSimple: "Stay with dizzy friends, watch open drinks, and arrange safe transport.",
    rightsTakeaway: "Bystander care saves friends when judgment is impaired.",
    activity: {
      type: "sorting",
      title: "Friend Safety Decision",
      prompt: "A classmate had too much to drink and someone unfamiliar tries to lead them outside alone. What helps?",
      choices: [
        {
          label: "Step in calmly with another friend, stay with your classmate, and get them safely back to their dorm/family",
          feedback: "Smart! Stepping in prevents harm when someone cannot safely decide.",
        },
        {
          label: "Assume they consented by walking out",
          feedback: "An intoxicated person cannot give meaningful consent.",
        },
      ],
    },
    actionSteps: [
      "Never leave drinks unattended at cafés or parties.",
      "Use a buddy system so friends always return safely together.",
    ],
    rememberTakeaway: "An intoxicated, high, or sleeping person cannot consent—look out for friends.",
    quizId: "acw6-q1",
    quizQuestion: "Can someone who is drunk, high on khat, or asleep give free consent?",
    quizOptions: [
      "No — impaired or unconscious people cannot give consent",
      "Yes if they smiled earlier",
      "Yes if nobody objected aloud",
    ],
    quizExplanation: "Clear awareness and capacity are essential for valid consent.",
  }),
  makeAdultLesson({
    id: "adult-cw-7",
    order: 4,
    moduleId: "adult-mod-cw-1",
    moduleTitle: "Module 1: Campus Life and Relationships",
    adultTrackScope: "campus-work",
    settingTag: "Dating & Independence",
    title: "Dating Red Flags & Transactional Relationships",
    shortDescription:
      "Spot controlling surveillance and anger early, and safely exit pressure tied to gifts, money, or housing.",
    moduleTag: "Campus • Red Flags",
    illustrationType: "boundaries",
    scenarioTitle: "1. Scenario: Gifts with strings attached",
    scenarioBody:
      "Mekdes accepts phone credit and lunch help from an older acquaintance while struggling with rent. Weeks later he demands private visits and threatens to 'tell everyone you owe me.'",
    scenarioSimple: "Gifts, money, or rent help never buy control over another person's body or time.",
    scenarioTakeaway: "Coercive control and transactional pressure are abuse, not generosity.",
    rightsTitle: "2. Rights & responsibilities",
    rightsBody:
      "Tracking phones, isolating you from classmates, explosive anger, and demanding favors for financial help are classic control patterns. Exiting safely with friend or counselor support preserves autonomy.",
    rightsSimple: "Phone tracking, isolation, and gift-debt threats are warning signs—seek trusted support to exit safely.",
    rightsTakeaway: "Financial or material help never gives anyone ownership over you.",
    activity: {
      type: "scenario",
      title: "Recognizing Coercive Control",
      prompt: "Which behavior signals controlling abuse in dating?",
      choices: [
        {
          label: "Checking your call log, isolating you from friends, and using gifts to demand obedience",
          feedback: "Correct. Surveillance, isolation, and financial coercion are red flags of abuse.",
        },
        {
          label: "Supporting your exam schedule and respecting personal space",
          feedback: "Mutual support respects your independence and time.",
        },
      ],
    },
    actionSteps: [
      "Notice early phone-checking, jealousy, and gift-debt threats before dependency deepens.",
      "Consult university student services or women's associations if housing pressure threatens your safety.",
    ],
    rememberTakeaway: "Control is abuse; gifts or money never remove your right to say No and walk away.",
    quizId: "acw7-q1",
    quizQuestion: "What if someone gives money or gifts and then demands intimate favors in return?",
    quizOptions: [
      "You retain full right to refuse and seek safe support to exit the pressure",
      "You owe compliance because of the gifts",
      "Control without hitting does not count as harm",
    ],
    quizExplanation: "Gifts never create sexual entitlement; coercive control is abuse.",
  }),
  makeAdultLesson({
    id: "adult-cw-8",
    order: 5,
    moduleId: "adult-mod-cw-1",
    moduleTitle: "Module 1: Campus Life and Relationships",
    adultTrackScope: "campus-work",
    settingTag: "Support for Men",
    title: "Men and Boys as Survivors",
    shortDescription:
      "Challenge the myth that 'men cannot be victims' and build shame-free medical, legal, and peer support pathways.",
    moduleTag: "Campus • Breaking Stigma",
    illustrationType: "support",
    scenarioTitle: "1. Scenario: Breaking silence on campus",
    scenarioBody:
      "After facing unwanted coercion from an older acquaintance, Samuel hesitates to visit the clinic because friends joke that 'men don't complain.' A peer advisor reassures him that dignity belongs to everyone.",
    scenarioSimple: "Men and boys can experience abuse too—asking for help takes courage, not shame.",
    scenarioTakeaway: "Anyone can experience coercion or assault regardless of gender.",
    rightsTitle: "2. Rights & responsibilities",
    rightsBody:
      "Health clinics, counselors, and legal-aid services serve male survivors confidentially. Mocking male survivors protects perpetrators and deepens isolation.",
    rightsSimple: "Confidential medical care and counseling are available to men without judgment.",
    rightsTakeaway: "No survivor should stay silent out of gender stigma.",
    activity: {
      type: "sorting",
      title: "Myth vs. Reality",
      prompt: "A friend confides that someone coerced him, then worries nobody will believe a man. How should peers respond?",
      choices: [
        {
          label: "Listen calmly, affirm that it is not his fault, and support him in accessing confidential health/counseling care",
          feedback: "Supportive and accurate—breaking stigma saves lives and promotes justice.",
        },
        {
          label: "Tell him men should just laugh it off",
          feedback: "Minimizing harm silences survivors and prevents medical and emotional care.",
        },
      ],
    },
    actionSteps: [
      "Reject jokes that claim men cannot experience harassment or assault.",
      "Seek confidential care within 72 hours at clinics when needed.",
    ],
    rememberTakeaway: "Men and boys deserve empathy, medical care, and justice just like women and girls.",
    quizId: "acw8-q1",
    quizQuestion: "Why is the myth 'men cannot be victims of GBV' harmful?",
    quizOptions: [
      "It shames male survivors into silence and delays medical and legal support",
      "It protects campus safety",
      "It is supported by Ethiopian law",
    ],
    quizExplanation: "Stigma stops survivors from seeking urgent health care and support.",
  }),
  makeAdultLesson({
    id: "adult-cw-9",
    order: 7,
    moduleId: "adult-mod-cw-2",
    moduleTitle: "Module 2: Power and Harassment at University",
    adultTrackScope: "campus-work",
    settingTag: "Campus Walkways & Chats",
    title: "Harassment by Peers and Groups",
    shortDescription:
      "Respond safely to catcalling, unwanted touching, stalking, and degrading campus group chats.",
    moduleTag: "Campus • Peer Harassment",
    illustrationType: "peer",
    scenarioTitle: "1. Scenario: Walkway mocking and group chats",
    scenarioBody:
      "Female first-year students crossing the library plaza face whistling, comments about their bodies, and degrading screenshots shared inside an unofficial student Telegram channel.",
    scenarioSimple: "Catcalling, unwanted touching, stalking, and humiliating group chats are harassment, not 'harmless jokes'.",
    scenarioTakeaway: "Hostile campus environments violate every student's right to learn safely.",
    rightsTitle: "2. Rights & responsibilities",
    rightsBody:
      "University codes of conduct forbid sexualized teasing, stalking, and online humiliation. Documenting chat IDs, walking in groups, and alerting campus gender desks holds groups accountable.",
    rightsSimple: "Save group screenshots safely and report repeated peer harassment to campus student/gender offices.",
    rightsTakeaway: "Collective peer bystanders change hostile campus norms.",
    activity: {
      type: "scenario",
      title: "Peer Group Chat Harassment",
      prompt: "Classmates post degrading rumors and edited photos of a female peer in a large department Telegram group. What is helpful?",
      choices: [
        {
          label: "Do not forward, capture chat evidence safely, speak up or report to group admins & the campus gender office",
          feedback: "Strong allyship! Refusing to laugh along and reporting protects campus dignity.",
        },
        {
          label: "Share laughing emojis so you don't stand out",
          feedback: "Joining in amplifies humiliation and harassment.",
        },
      ],
    },
    actionSteps: [
      "Avoid participating in or forwarding humiliating student chats.",
      "Document persistent stalking or group harassment for campus disciplinary offices.",
    ],
    rememberTakeaway: "Catcalling, stalking, and humiliating group chats are unacceptable campus harassment.",
    quizId: "acw9-q1",
    quizQuestion: "How should peers treat degrading jokes or non-consensual photos in a campus group chat?",
    quizOptions: [
      "Avoid forwarding, preserve evidence if needed, report, and support the targeted student safely",
      "Laugh along because it is 'just student culture'",
      "Blame the person being mocked",
    ],
    quizExplanation: "Hostile group culture stops when bystanders refuse to validate it and report safely.",
  }),
  makeAdultLesson({
    id: "adult-cw-10",
    order: 8,
    moduleId: "adult-mod-cw-2",
    moduleTitle: "Module 2: Power and Harassment at University",
    adultTrackScope: "campus-work",
    settingTag: "Dorms & Reporting",
    title: "Campus Reporting, Dorms & Housing Safety",
    shortDescription:
      "Navigate campus gender offices, disciplinary records, dorm/rental landlord pressure, and night travel safety plans.",
    moduleTag: "Campus • Housing & Reporting",
    illustrationType: "support",
    scenarioTitle: "1. Scenario: Off-campus rent pressure & night walks",
    scenarioBody:
      "Renting a shared room near campus after dorm crowding, Abebe's sister faces repeated late visits from the landlord demanding 'special favors' to overlook a 3-day rent delay, plus unlit walks back from evening library study.",
    scenarioSimple: "Landlord intimidation and unsafe night walks put independent students at high risk.",
    scenarioTakeaway: "Keep rent receipts, travel with buddies at night, and know campus gender-office procedures.",
    rightsTitle: "2. Rights & responsibilities",
    rightsBody:
      "Campus Gender Directorates and Women's Affairs units handle internal reports and disciplinary follow-up, while private rentals should use written agreements, buddy visits, and backup trusted contacts (Draft — Pending Legal Review).",
    rightsSimple: "Use campus gender offices for campus complaints and written leases + safety buddies for off-campus housing.",
    rightsTakeaway: "Preparation and records protect independent students.",
    activity: {
      type: "sorting",
      title: "Night Travel & Housing Plan",
      prompt: "Which practice reduces risk for students studying late or renting rooms?",
      choices: [
        {
          label: "Get written rent receipts, avoid meeting landlords alone behind closed doors, and share evening library walks with peers",
          feedback: "Smart! Clear documentation and buddy safety reduce landlord leverage and night risks.",
        },
        {
          label: "Meet a pressuring landlord late at night without telling roommates",
          feedback: "Isolated meetings increase coercion risk.",
        },
      ],
    },
    actionSteps: [
      "Save contact numbers for campus security, the Gender Office, and two trusted roommates.",
      "Request witnesses or written receipts for all landlord/rent discussions.",
    ],
    rememberTakeaway: "Use campus gender offices, written housing records, and evening buddy travel plans.",
    quizId: "acw10-q1",
    quizQuestion: "When preparing an internal campus harassment complaint, what helps protect your case?",
    quizOptions: [
      "Keeping dated notes, saved messages, and consulting the campus gender or women's affairs unit",
      "Deleting every message beforehand",
      "Handling everything alone without witnesses",
    ],
    quizExplanation: "Dated logs and institutional gender units establish clear records.",
  }),
  makeAdultLesson({
    id: "adult-cw-11",
    order: 9,
    moduleId: "adult-mod-cw-2",
    moduleTitle: "Module 2: Power and Harassment at University",
    adultTrackScope: "campus-work",
    settingTag: "Internships & Research",
    title: "Scholarships, Internships & Thesis Supervision",
    shortDescription:
      "Recognize leverage over recommendations, internships, and graduation clearances—document early and seek institutional backup.",
    moduleTag: "Campus • Academic Power",
    illustrationType: "rights",
    scenarioTitle: "1. Scenario: Supervisor holding recommendation hostage",
    scenarioBody:
      "While applying for a competitive scholarship, a graduate intern's supervisor hints that signing her evaluation form depends on joining him on a private weekend trip.",
    scenarioSimple: "Using scholarship approvals, internships, or thesis sign-offs as personal leverage is coercion.",
    scenarioTakeaway: "Academic/career gatekeepers hold strict ethical duties; power leverage is abuse.",
    rightsTitle: "2. Rights & responsibilities",
    rightsBody:
      "Keep all thesis drafts, feedback emails, and submitted reports backed up outside institutional accounts, request co-supervisors or departmental review panels, and consult the university gender office early (Draft — Pending Legal Review).",
    rightsSimple: "Back up all academic work independently and request departmental co-supervisors or gender-office support.",
    rightsTakeaway: "Independent paper trails protect your academic future.",
    activity: {
      type: "scenario",
      title: "Protecting Career Gateways",
      prompt: "Your internship manager says you will fail placement unless you accept private late-night dinner invitations. What protects you?",
      choices: [
        {
          label: "Keep saved messages & task logs, avoid private off-hours meetings, and report to the department coordinator / gender office",
          feedback: "Effective and safe. Institutional oversight can reassign supervisors without punishing your grade.",
        },
        {
          label: "Accept the late-night dinner out of fear of losing credit",
          feedback: "Isolation increases danger; department/gender channels can protect your academic credit.",
        },
      ],
    },
    actionSteps: [
      "Keep copies of every internship log, thesis draft, and email approval.",
      "Ask the department head or gender directorate about alternate supervision options.",
    ],
    rememberTakeaway: "Document academic supervision professionally and request institutional protection when power is abused.",
    quizId: "acw11-q1",
    quizQuestion: "Why should you back up thesis drafts and email feedback privately when facing supervisor pressure?",
    quizOptions: [
      "To preserve objective proof of your completed work if retaliation or grade withholding occurs",
      "To share your supervisor's private info publicly",
      "Paperwork is unimportant",
    ],
    quizExplanation: "Independent records prove academic merit if a supervisor abuses authority.",
  }),
  makeAdultLesson({
    id: "adult-cw-12",
    order: 10,
    moduleId: "adult-mod-cw-3",
    moduleTitle: "Module 3: Workplace Rights and Safety",
    adultTrackScope: "campus-work",
    settingTag: "Ethiopian Workplaces",
    title: "Your Rights at Work",
    shortDescription:
      "Learn core Ethiopian workplace fairness protections against harassment, unlawful dismissal, and unsafe conditions.",
    moduleTag: "Workplace • Labour Rights",
    illustrationType: "rights",
    scenarioTitle: "1. Scenario: Fair treatment on the job",
    scenarioBody:
      "Starting her first hospitality job in Hawassa, Tigist hears a supervisor joke that probation workers 'have no rights and must smile through any comment.' Understanding Ethiopian labour law helps her know her rights.",
    scenarioSimple: "Even probationary and contract workers deserve dignity and harassment-free workplaces.",
    scenarioTakeaway: "Ethiopian labour protections forbid workplace abuse and unfair retaliation.",
    rightsTitle: "2. Rights & responsibilities",
    rightsBody:
      "Ethiopian Labour Proclamation provisions protect safe working conditions, fair wages, and dignity (exact proclamation and article citations — Draft — Pending Legal Review with qualified Ethiopian legal counsel).",
    rightsSimple: "Workers have legal rights to dignity, wages, and safe workplaces (verify exact Labour Law articles with counsel).",
    rightsTakeaway: "Knowledge of workplace rights counters employer intimidation.",
    activity: {
      type: "sorting",
      title: "Workplace Fairness Check",
      prompt: "Does probationary or contract status remove a worker's right to be free from sexual harassment?",
      choices: [
        {
          label: "No — every worker deserves safety, fair pay, and dignity from day one",
          feedback: "Correct. Harassment is never an acceptable job requirement.",
        },
        {
          label: "Yes — new staff must tolerate insults during probation",
          feedback: "Probation evaluates job skills, never tolerance for abuse.",
        },
      ],
    },
    actionSteps: [
      "Keep copies of employment contracts, offer messages, and attendance records.",
      "Verify exact labour-law protections through official Labour Offices or legal-aid clinics.",
    ],
    rememberTakeaway: "Every worker holds rights to dignity, fair treatment, and a safe workplace.",
    quizId: "acw12-q1",
    quizQuestion: "Who has the right to a harassment-free workplace in Ethiopia?",
    quizOptions: [
      "All workers, including trainees, probationary staff, and contract employees",
      "Only senior managers",
      "Only workers after 5 years of service",
    ],
    quizExplanation: "Every worker deserves dignity and protection from workplace abuse.",
  }),
  makeAdultLesson({
    id: "adult-cw-13",
    order: 13,
    moduleId: "adult-mod-cw-3",
    moduleTitle: "Module 3: Workplace Rights and Safety",
    adultTrackScope: "campus-work",
    settingTag: "Informal & Domestic Work",
    title: "Domestic and Informal Work Protections",
    shortDescription:
      "Recognize wage theft, confinement, phone isolation, and abuse in household and informal employment—and plan safe exits.",
    moduleTag: "Workplace • Domestic Work",
    illustrationType: "support",
    scenarioTitle: "1. Scenario: Locked gates and withheld pay",
    scenarioBody:
      "Hired as a live-in household worker in the city, Selam's employer locks the compound gate during errands, holds her kebele ID 'for safekeeping,' and delays salary for three months.",
    scenarioSimple: "Holding a worker's ID, locking doors, or refusing earned pay are severe exploitation abuses.",
    scenarioTakeaway: "No employer may confiscate IDs, lock workers inside, or withhold wages.",
    rightsTitle: "2. Rights & responsibilities",
    rightsBody:
      "Keep emergency contact numbers written safely, store copies of IDs with a trusted relative, and reach local women's associations, police units, or labour offices if trapped or unpaid (Draft — Pending Legal Review).",
    rightsSimple: "Always keep copies of IDs with trusted contacts and seek women's/labour/police support if confined or unpaid.",
    rightsTakeaway: "Freedom of movement and timely pay are fundamental worker rights.",
    activity: {
      type: "scenario",
      title: "Protecting Domestic Workers",
      prompt: "An employer takes a domestic worker's phone and refuses to pay wages for four months. What is happening?",
      choices: [
        {
          label: "Wage theft and coercive exploitation — she should discreetly reach a trusted contact, women's association, or labour/police desk",
          feedback: "Accurate. Confiscating communication and withholding wages are clear abuse indicators.",
        },
        {
          label: "Normal household savings",
          feedback: "Employers have no right to seize IDs, isolate workers, or withhold pay.",
        },
      ],
    },
    actionSteps: [
      "Share employer address and phone details with two family members before starting live-in work.",
      "Memorize at least two trusted support numbers in case a phone is taken.",
    ],
    rememberTakeaway: "Domestic and informal workers keep full rights to their IDs, wages, phone contact, and freedom.",
    quizId: "acw13-q1",
    quizQuestion: "Which sign indicates serious exploitation in domestic or informal work?",
    quizOptions: [
      "Employer confiscates ID/phone, restricts leaving, or refuses to pay earned wages",
      "Paying agreed salary on time each month",
      "Giving weekly rest days",
    ],
    quizExplanation: "Document confiscation, confinement, and wage withholding are exploitation abuses.",
  }),
  makeAdultLesson({
    id: "adult-cw-14",
    order: 14,
    moduleId: "adult-mod-cw-3",
    moduleTitle: "Module 3: Workplace Rights and Safety",
    adultTrackScope: "campus-work",
    settingTag: "Reporting Channels",
    title: "Reporting at Work & Preventing Retaliation",
    shortDescription:
      "Use HR, unions, labour offices, legal aid, and police pathways safely while protecting against workplace retaliation.",
    moduleTag: "Workplace • Reporting",
    illustrationType: "rights",
    scenarioTitle: "1. Scenario: Escalating past a complicit supervisor",
    scenarioBody:
      "When a shift manager ignores complaints about a regular customer's harassment, Dawit helps his colleague document timestamps and escalate to HR, a worker representative, and the local labour office.",
    scenarioSimple: "If a direct manager ignores harassment, escalate cleanly with dated logs to HR, unions, or labour offices.",
    scenarioTakeaway: "Written incident records protect workers when reporting higher up.",
    rightsTitle: "2. Rights & responsibilities",
    rightsBody:
      "Reporting options include Human Resources, trade unions, local Labour & Social Affairs offices, legal-aid clinics, and police units. Preserving performance reviews beforehand helps counter unfair retaliation (Draft — Pending Legal Review).",
    rightsSimple: "Save performance records alongside incident logs and consult HR, unions, labour offices, or legal aid.",
    rightsTakeaway: "Never face workplace retaliation without records and allies.",
    activity: {
      type: "sorting",
      title: "Building a Retaliation Shield",
      prompt: "Before submitting a formal workplace harassment complaint, what smart preparation protects you?",
      choices: [
        {
          label: "Back up dated incident logs, messages, and prior positive work reviews in a private personal account",
          feedback: "Smart! Backing up performance history prevents false claims about your work quality.",
        },
        {
          label: "Store all evidence only on your office computer",
          feedback: "Company access can be revoked quickly—keep private backups safely.",
        },
      ],
    },
    actionSteps: [
      "Keep copies of work performance evaluations privately alongside incident timelines.",
      "Consult union reps, labour offices, or legal aid if retaliation follows a complaint.",
    ],
    rememberTakeaway: "Escalate through HR, unions, labour offices, or legal aid with private backups ready.",
    quizId: "acw14-q1",
    quizQuestion: "Where can an employee seek support if their immediate supervisor ignores workplace harassment?",
    quizOptions: [
      "HR, a trade union, the local Labour Office, legal-aid clinic, or police",
      "Nowhere — the supervisor's word is final",
      "Post accusations anonymously on office bulletin boards",
    ],
    quizExplanation: "Multiple internal and external institutions oversee workplace rights.",
  }),
  makeAdultLesson({
    id: "adult-cw-15",
    order: 17,
    moduleId: "adult-mod-cw-4",
    moduleTitle: "Module 4: Digital Safety",
    adultTrackScope: "campus-work",
    settingTag: "Consent & Privacy",
    title: "Private Photos Between Adults",
    shortDescription:
      "Understand clear digital boundaries: consenting to share a private photo with one partner never gives permission to forward or show others.",
    moduleTag: "Digital • Consent Boundaries",
    illustrationType: "cyber",
    scenarioTitle: "1. Scenario: Trust broken after a breakup",
    scenarioBody:
      "During a relationship, two adults exchanged private messages and photos. After breaking up, one partner forwards screenshots to workplace colleagues. That forwarding violates consent.",
    scenarioSimple: "Consent to share a private photo with one person is NEVER consent to forward it to anyone else.",
    scenarioTakeaway: "Non-consensual sharing ('revenge sharing') is digital abuse.",
    rightsTitle: "2. Rights & responsibilities",
    rightsBody:
      "Save evidence safely (URLs, chat headers, witnesses), use platform takedowns immediately, block offenders, and report to cybercrime/police desks (exact statutory articles — Draft — Pending Legal Review).",
    rightsSimple: "Preserve evidence of threats/leaks, request immediate platform takedown, and seek legal/police help.",
    rightsTakeaway: "Responsibility always lies with the person who shared without consent.",
    activity: {
      type: "sorting",
      title: "Consent to Share vs. Forward",
      prompt: "If an adult consented to send a photo privately to one partner, does that partner have permission to show friends?",
      choices: [
        {
          label: "Never — consent to one person in private is not consent to forward or publish",
          feedback: "Exact answer. Sharing private images beyond the intended recipient is digital abuse.",
        },
        {
          label: "Yes once they break up",
          feedback: "Breakups never cancel privacy or consent.",
        },
      ],
    },
    actionSteps: [
      "Capture threat screenshots/URLs without forwarding explicit media.",
      "Report non-consensual intimate image sharing immediately via platform forms and police/legal aid.",
    ],
    rememberTakeaway: "Consent to share privately is never consent to forward.",
    quizId: "acw15-q1",
    quizQuestion: "If someone shares an ex-partner's private photo without permission, who violated trust and safety?",
    quizOptions: [
      "The person who shared or threatened to share the image without consent",
      "The person who originally trusted their partner",
      "Both equally",
    ],
    quizExplanation: "Distributing private images without consent is entirely the perpetrator's responsibility.",
  }),
  makeAdultLesson({
    id: "adult-cw-16",
    order: 18,
    moduleId: "adult-mod-cw-4",
    moduleTitle: "Module 4: Digital Safety",
    adultTrackScope: "campus-work",
    settingTag: "Healthy Relationships",
    title: "Pornography and Healthy Adult Expectations",
    shortDescription:
      "A calm, non-explicit look at respect, mutual consent, realistic communication, and confidential support when media affects relationships.",
    moduleTag: "Digital • Healthy Expectations",
    illustrationType: "consent",
    scenarioTitle: "1. Beyond scripted performance",
    scenarioBody:
      "Commercial explicit media depicts scripted dominance and zero verbal check-ins. Carrying those expectations into real adult dating creates pressure, silence, and hurt.",
    scenarioSimple: "Real intimacy relies on verbal check-ins, comfort, and mutual care—not scripted videos.",
    scenarioTakeaway: "Healthy adult intimacy centers comfort, honesty, and consent.",
    rightsTitle: "2. Getting support when needed",
    rightsBody:
      "If stress, compulsive viewing, or media expectations hurt your peace or relationship, confidential counseling and health services offer supportive, judgment-free tools.",
    rightsSimple: "Speak confidentially with a counselor or health worker if media habits create relationship stress.",
    rightsTakeaway: "Respectful communication replaces media pressure.",
    activity: {
      type: "reflection",
      title: "Communication Over Assumptions",
      prompt: "What is one healthy way adults can communicate comfort and boundaries honestly?",
      reflectionPrompt: "Saved privately on your device only.",
    },
    actionSteps: [
      "Check in openly about boundaries instead of assuming media tropes apply.",
      "Consult a confidential counselor if viewing habits affect wellbeing or sleep.",
    ],
    rememberTakeaway: "Respect, clear consent, and honest communication define healthy adult intimacy.",
    quizId: "acw16-q1",
    quizQuestion: "What separates healthy adult relationships from scripted explicit media?",
    quizOptions: [
      "Mutual respect, verbal check-ins, and freely chosen consent",
      "Assuming silence means yes",
      "Pressuring a partner to copy online scenes",
    ],
    quizExplanation: "Genuine adult closeness requires mutual respect and ongoing consent.",
  }),
  makeAdultLesson({
    id: "adult-cw-17",
    order: 20,
    moduleId: "adult-mod-cw-5",
    moduleTitle: "Module 5: Justice, Support and Being an Ally",
    adultTrackScope: "campus-work",
    settingTag: "Medical & Post-Assault",
    title: "After an Assault: Urgent Care, Evidence & Choice",
    shortDescription:
      "Prioritize physical safety, seek confidential medical care quickly (within 72 hours for time-sensitive care), preserve proof, and keep decisions survivor-led.",
    moduleTag: "Support • Post-Assault Care",
    illustrationType: "support",
    scenarioTitle: "1. Scenario: Supporting urgent care after harm",
    scenarioBody:
      "Immediately after an assault, many survivors feel shocked and wash away clothing or wait days out of fear. Reaching a public hospital One-Stop Center or health clinic quickly opens critical care options.",
    scenarioSimple: "Get somewhere safe, seek clinic care quickly (some preventive treatments work best within 72 hours), and decide reporting at your own pace.",
    scenarioTakeaway: "Medical safety comes first, and the survivor is never at fault.",
    rightsTitle: "2. Evidence & survivor choice",
    rightsBody:
      "Try keeping unwashed clothes in a paper (not plastic) bag and saving texts/call logs if considering reporting, while remembering **all medical and legal choices belong strictly to the survivor** (Draft — Pending Legal Review).",
    rightsSimple: "Keep unwashed clothes in paper if safe, save threat messages, and honor the survivor's own pace and choice.",
    rightsTakeaway: "None of it is the survivor's fault; healing and reporting choices belong to them.",
    activity: {
      type: "sorting",
      title: "Time-Sensitive Care Window",
      prompt: "Why do health workers urge survivors to seek medical evaluation as soon as possible after sexual assault?",
      choices: [
        {
          label: "Some preventive medications (such as HIV PEP and emergency care) work best when started within 72 hours",
          feedback: "Vital knowledge! Urgent clinic care protects health even if the survivor is unsure about police reporting.",
        },
        {
          label: "You must file a court case before seeing a doctor",
          feedback: "Health care should come immediately—medical help does not require deciding legal steps first.",
        },
      ],
    },
    actionSteps: [
      "Go to a safe location and trusted person right away.",
      "Visit the nearest health center or hospital One-Stop Center as soon as possible (ideally within 72 hours).",
      "Keep decisions survivor-centered—no friend or elder should pressure your choice.",
    ],
    rememberTakeaway: "Get safe, get urgent medical care (best within 72h), preserve proof if safe, and remember the survivor chooses.",
    quizId: "acw17-q1",
    quizQuestion: "Which statement is true about post-assault support?",
    quizOptions: [
      "Get safe, seek medical care rapidly (critical treatments work best within 72 hours), and honor survivor choice",
      "Wait several weeks before visiting a clinic",
      "Pressure the survivor into whatever family prefers",
    ],
    quizExplanation: "Immediate health care saves wellbeing, and survivor agency guides every next step.",
  }),
];

/* -------------------------------------------------------------------------- */
/* EXTRA HOME & FAMILY LESSONS (adult-hf-5..16 -> Total 20 with shared+4+hf1-4) */
/* -------------------------------------------------------------------------- */
export const EXTRA_HOME_FAMILY_LESSONS: LessonItem[] = [
  makeAdultLesson({
    id: "adult-hf-5",
    order: 4,
    moduleId: "adult-mod-hf-1",
    moduleTitle: "Module 1: Healthy Marriage and Equality",
    adultTrackScope: "home-family",
    settingTag: "Marriage & Wellbeing",
    title: "Consent and Intimacy in Marriage",
    shortDescription:
      "Frame marital intimacy around mutual kindness, communication, health, and dignity—never pressure or force.",
    moduleTag: "Marriage • Consent & Care",
    illustrationType: "consent",
    scenarioTitle: "1. Care, health & mutual agreement",
    scenarioBody:
      "When one spouse is exhausted, unwell, or stressed after childbirth or heavy work, gentle communication and respecting 'not tonight' strengthens trust rather than resentment.",
    scenarioSimple: "Intimacy inside marriage belongs to mutual care, communication, and wellbeing—never force.",
    scenarioTakeaway: "Respecting a spouse's health, rest, and boundaries builds lasting trust.",
    rightsTitle: "2. Legal & ethical context",
    rightsBody:
      "Coercing a spouse harms physical and emotional health. Note: how Ethiopia's Criminal Code treats marital sexual coercion must be confirmed by qualified legal counsel (Draft — Pending Legal Review).",
    rightsSimple: "Healthy marriage always honors bodily respect and gentle communication (legal framing: Pending Legal Review).",
    rightsTakeaway: "Love and faith values honor kindness and consent.",
    activity: {
      type: "reflection",
      title: "Gentle Communication Check",
      prompt: "How can spouses express care and tired boundaries kindly without guilt or hostility?",
      reflectionPrompt: "Saved privately on your device only.",
    },
    actionSteps: [
      "Check in gently about rest, illness, and comfort rather than assuming duty overrides wellbeing.",
      "Consult trusted marriage health counselors if communication feels strained.",
    ],
    rememberTakeaway: "Healthy marriage builds intimacy through mutual respect, empathy, and wellbeing.",
    quizId: "ahf5-q1",
    quizQuestion: "What strengthens healthy intimacy inside marriage?",
    quizOptions: [
      "Mutual kindness, communication, and respecting when a spouse needs rest or says no",
      "Demanding compliance regardless of illness or distress",
      "Using silence or anger as punishment",
    ],
    quizExplanation: "Respect and care keep marriage emotionally and physically safe.",
  }),
  makeAdultLesson({
    id: "adult-hf-6",
    order: 5,
    moduleId: "adult-mod-hf-1",
    moduleTitle: "Module 1: Healthy Marriage and Equality",
    adultTrackScope: "home-family",
    settingTag: "Norms & Marriage Age",
    title: "Gender Roles, Stereotypes & Minimum Age 18",
    shortDescription:
      "Replace myths like 'a good wife endures abuse' or 'a real man is the boss'—and uphold Ethiopia's age-18 free-consent marriage law.",
    moduleTag: "Marriage • Equality & Age",
    illustrationType: "rights",
    scenarioTitle: "1. Challenging harmful sayings",
    scenarioBody:
      "Harmful proverbs tell women to suffer quietly or tell husbands that control proves manhood. Respectful Ethiopian homes honor shared partnership and protect daughters until adulthood (18+).",
    scenarioSimple: "'Enduring abuse' and 'bossing a home' are harmful myths—and marriage requires age 18 and free consent.",
    scenarioTakeaway: "Faith and dignity never ask anyone to endure violence.",
    rightsTitle: "2. Revised Family Code safeguards",
    rightsBody:
      "Ethiopia's Revised Family Code sets 18 as the legal minimum age for marriage and requires full, free consent of both spouses, banning coerced or child marriage.",
    rightsSimple: "Both spouses must be at least 18 and enter marriage by free consent.",
    rightsTakeaway: "Reject harmful stereotypes and protect girls from underage marriage.",
    activity: {
      type: "sorting",
      title: "Myth vs. Equal Partnership",
      prompt: "Which belief supports safe, dignified marriages?",
      choices: [
        {
          label: "Shared partnership, mutual respect, zero violence, and marriage strictly at 18+ with free consent",
          feedback: "Correct. Respect and free consent strengthen homes and communities.",
        },
        {
          label: "A good spouse stays silent through abuse",
          feedback: "Enduring violence endangers spouses and children.",
        },
      ],
    },
    actionSteps: [
      "Speak against proverbs that excuse humiliation or force in family gatherings.",
      "Support girls finishing school before marriage.",
    ],
    rememberTakeaway: "Harmful stereotypes cause harm; Ethiopia sets minimum marriage age at 18 with free consent.",
    quizId: "ahf6-q1",
    quizQuestion: "What does Ethiopian law require for a valid marriage?",
    quizOptions: [
      "Both spouses are at least 18 years old and give free consent",
      "Family agreement alone at age 15",
      "Enduring abuse quietly",
    ],
    quizExplanation: "Age 18 minimum and free mutual consent protect health and rights.",
  }),
  makeAdultLesson({
    id: "adult-hf-7",
    order: 7,
    moduleId: "adult-mod-hf-2",
    moduleTitle: "Module 2: Recognising Abuse at Home",
    adultTrackScope: "home-family",
    settingTag: "Emotional Safety",
    title: "Emotional Abuse: Humiliation, Isolation & Jealousy",
    shortDescription:
      "Recognize verbal insults, threats, public belittling, isolating from parents/friends, and jealous monitoring as domestic abuse.",
    moduleTag: "Home Safety • Emotional Abuse",
    illustrationType: "boundaries",
    scenarioTitle: "1. Abuse without bruises",
    scenarioBody:
      "Abebe never hits his wife, yet calls her useless daily, accuses her whenever she visits her mother, and checks every phone call. Emotional isolation wears down confidence and safety.",
    scenarioSimple: "Constant insults, threats, jealousy, and cutting someone off from family are real domestic abuse.",
    scenarioTakeaway: "Emotional abuse harms health and safety even without physical marks.",
    rightsTitle: "2. Naming emotional control",
    rightsBody:
      "Recognizing emotional abuse early helps families seek respectful counseling (when safe) or confidential support before violence escalates.",
    rightsSimple: "Healthy marriage keeps family ties open and speaks with respect, never humiliation.",
    rightsTakeaway: "No spouse deserves chronic fear, isolation, or verbal humiliation.",
    activity: {
      type: "sorting",
      title: "Care vs. Controlling Jealousy",
      prompt: "Stopping your spouse from visiting her parents and reading all texts out of jealousy is:",
      choices: [
        {
          label: "Emotional abuse and coercive control",
          feedback: "Exact match. Isolation and surveillance harm dignity and safety.",
        },
        {
          label: "Normal proof of love",
          feedback: "Healthy love builds trust without cages or isolation.",
        },
      ],
    },
    actionSteps: [
      "Keep safe check-in connections alive with trusted relatives or friends.",
      "Document threats quietly if escalation threatens your safety.",
    ],
    rememberTakeaway: "Insults, threats, humiliation, isolation, and controlling jealousy are abuse.",
    quizId: "ahf7-q1",
    quizQuestion: "If a spouse constantly humiliates their partner and forbids seeing relatives without hitting, is that abuse?",
    quizOptions: [
      "Yes — verbal humiliation, isolation, and threats are emotional abuse",
      "No — abuse only exists when bones break",
      "Only if neighbours hear it",
    ],
    quizExplanation: "Psychological control and isolation are serious forms of domestic violence.",
  }),
  makeAdultLesson({
    id: "adult-hf-8",
    order: 8,
    moduleId: "adult-mod-hf-2",
    moduleTitle: "Module 2: Recognising Abuse at Home",
    adultTrackScope: "home-family",
    settingTag: "Household Finances",
    title: "Economic Abuse: Controlling Wages & Property",
    shortDescription:
      "Spot controlling every birr, taking a spouse's earnings, forbidding work, or abandoning a household without support.",
    moduleTag: "Home Safety • Economic Abuse",
    illustrationType: "rights",
    scenarioTitle: "1. Scenario: Taking salary & blocking trade",
    scenarioBody:
      "Hanna runs a small injera trade, yet her husband confiscates daily cash, blocks her from keeping savings, and gives zero food money when angry.",
    scenarioSimple: "Seizing wages, forbidding work, or starving a household of support is economic abuse.",
    scenarioTakeaway: "Financial control traps spouses and children in harm.",
    rightsTitle: "2. Marital property & support rights",
    rightsBody:
      "Ethiopian family law generally recognizes joint administration of common property and family maintenance duties—specific property and support enforcement rights must be verified with qualified legal aid (Draft — Pending Legal Review).",
    rightsSimple: "Both spouses have property and support protections (verify exact legal enforcement via legal aid).",
    rightsTakeaway: "Economic fairness strengthens family stability.",
    activity: {
      type: "scenario",
      title: "Recognizing Economic Control",
      prompt: "Which household pattern is economic abuse?",
      choices: [
        {
          label: "Taking a spouse's earned salary, forbidding employment, and leaving children without food money",
          feedback: "Correct. Economic control uses money to dominate and trap family members.",
        },
        {
          label: "Planning monthly groceries and school fees together transparently",
          feedback: "Joint transparent budgeting respects both partners.",
        },
      ],
    },
    actionSteps: [
      "Keep personal IDs, savings records, and land/bank papers safely backed up or copied.",
      "Consult women's associations or legal aid regarding family maintenance and property rights.",
    ],
    rememberTakeaway: "Withholding money, taking wages, or blocking work is economic abuse.",
    quizId: "ahf8-q1",
    quizQuestion: "Why is controlling all money and forbidding a spouse from working harmful?",
    quizOptions: [
      "It is economic abuse that traps spouses and leaves children vulnerable",
      "It guarantees fair decisions",
      "Law prohibits both spouses from budgeting",
    ],
    quizExplanation: "Economic deprivation is a recognized form of domestic abuse.",
  }),
  makeAdultLesson({
    id: "adult-hf-9",
    order: 9,
    moduleId: "adult-mod-hf-2",
    moduleTitle: "Module 2: Recognising Abuse at Home",
    adultTrackScope: "home-family",
    settingTag: "Substance Use & Safety",
    title: "Violence When a Partner Drinks or Chews Khat",
    shortDescription:
      "Understand that alcohol and khat can worsen severity—but never cause or excuse domestic violence; plan immediate safety.",
    moduleTag: "Home Safety • Substance Risk",
    illustrationType: "boundaries",
    scenarioTitle: "1. Alcohol and khat never excuse violence",
    scenarioBody:
      "A spouse blames local liquor or heavy khat evenings for hitting doors and threatening family members, promising 'it wasn't really me.' Alcohol worsens danger, yet violence remains a deliberate choice.",
    scenarioSimple: "Drinking or chewing khat can make violence more dangerous, but it NEVER excuses abuse.",
    scenarioTakeaway: "Substances amplify risk; safety planning comes first.",
    rightsTitle: "2. Practical safety & treatment",
    rightsBody:
      "Leaving the room safely when intoxication escalates, preparing a neighbour/family code word, and separating substance recovery from excuses protects children and spouses.",
    rightsSimple: "Plan a calm exit route during intoxicated escalation and connect willing partners to health support without risking safety.",
    rightsTakeaway: "Safety plans protect families regardless of whether a partner seeks treatment.",
    activity: {
      type: "sorting",
      title: "Substance vs. Accountability",
      prompt: "When a partner becomes violent after drinking or chewing khat, what is true?",
      choices: [
        {
          label: "Substances worsen harm but never excuse violence—prioritize a safety plan first",
          feedback: "Accurate! Treatment can help addiction, but safety planning protects the household today.",
        },
        {
          label: "The spouse isn't responsible if they were drunk",
          feedback: "Intoxication does not excuse threats or physical harm.",
        },
      ],
    },
    actionSteps: [
      "Have a quiet pre-agreed neighbour safe place if late-night intoxication turns aggressive.",
      "Keep emergency documents and phone charged and accessible.",
    ],
    rememberTakeaway: "Alcohol and khat can make abuse worse, never excuse it—keep your safety plan active.",
    quizId: "ahf9-q1",
    quizQuestion: "What is the truth about alcohol or khat in domestic violence?",
    quizOptions: [
      "Substances increase risk and severity, but never cause or excuse abuse",
      "Alcohol removes all responsibility for hitting",
      "Families must stay in danger until substance habits end",
    ],
    quizExplanation: "Safety planning comes first; intoxication never excuses violence.",
  }),
  makeAdultLesson({
    id: "adult-hf-10",
    order: 10,
    moduleId: "adult-mod-hf-2",
    moduleTitle: "Module 2: Recognising Abuse at Home",
    adultTrackScope: "home-family",
    settingTag: "Support for Husbands",
    title: "When Men Experience Domestic Abuse",
    shortDescription:
      "Reduce stigma against husbands experiencing emotional, financial, or physical abuse and show respectful pathways to help.",
    moduleTag: "Home Safety • Men Affected",
    illustrationType: "support",
    scenarioTitle: "1. Silent shame for husbands",
    scenarioBody:
      "Tesfaye faces constant humiliation, thrown household objects, and threats to cut off contact with his children. Shame stops him from speaking until a health worker listens calmly.",
    scenarioSimple: "Husbands can also experience domestic abuse—and deserve respectful, shame-free support.",
    scenarioTakeaway: "Abuse affects human dignity regardless of gender.",
    rightsTitle: "2. Reaching safe help",
    rightsBody:
      "Trusted counselors, legal aid, health centers, and safe relatives provide private support so no father or husband suffers in silence.",
    rightsSimple: "Seek confidential counseling, documentation, and legal guidance without shame.",
    rightsTakeaway: "Dignity and non-violence apply to every spouse.",
    activity: {
      type: "scenario",
      title: "Supporting a Male Friend",
      prompt: "A married brother confides his partner throws objects and threatens him when angry. How should you respond?",
      choices: [
        {
          label: "Listen respectfully without mocking, prioritize safety, and share confidential counseling/legal-aid options",
          feedback: "Supportive and non-judgmental—helping men speak safely breaks violence cycles.",
        },
        {
          label: "Laugh and tell him to 'be tougher'",
          feedback: "Mockery isolates survivors and increases risk.",
        },
      ],
    },
    actionSteps: [
      "Document serious threats or injuries confidentially.",
      "Consult trusted health, counseling, or legal-aid professionals.",
    ],
    rememberTakeaway: "Husbands affected by abuse deserve respect, safety, and confidential help without shame.",
    quizId: "ahf10-q1",
    quizQuestion: "How should community and family treat a husband experiencing domestic abuse?",
    quizOptions: [
      "With respect, belief, safety planning, and confidential access to support",
      "By mocking him for not dominating the home",
      "By telling him men cannot seek legal or counseling help",
    ],
    quizExplanation: "Removing stigma lets every abused person access safety.",
  }),
  makeAdultLesson({
    id: "adult-hf-11",
    order: 11,
    moduleId: "adult-mod-hf-3",
    moduleTitle: "Module 3: Family, Community and Tradition",
    adultTrackScope: "home-family",
    settingTag: "Extended Family",
    title: "In-Laws and Extended Family Boundaries",
    shortDescription:
      "Value elders' wisdom while recognizing when extended-family pressure turns into spouse isolation, disrespect, or control.",
    moduleTag: "Family • Healthy Boundaries",
    illustrationType: "peer",
    scenarioTitle: "1. Wisdom vs. control",
    scenarioBody:
      "Respecting parents and in-laws is cherished in Ethiopia—yet when relatives dictate every birr spent, insult a new spouse daily, or encourage punishment, healthy marital boundaries are needed.",
    scenarioSimple: "Honor elders while keeping respectful marital boundaries when family advice becomes control.",
    scenarioTakeaway: "Advice helps; intimidation or control from relatives harms marriage.",
    rightsTitle: "2. Protecting each other calmly",
    rightsBody:
      "Spouses protect marriage safety best when they stand kindly together, speak privately with respectful elders, and refuse abuse from any household member.",
    rightsSimple: "Stand together kindly to keep extended-family advice respectful and violence-free.",
    rightsTakeaway: "Boundaries protect both elders' dignity and marital peace.",
    activity: {
      type: "scenario",
      title: "Extended-Family Boundary",
      prompt: "Relatives repeatedly insult your spouse and demand you take away her phone. What builds a healthy marriage?",
      choices: [
        {
          label: "Speak respectfully yet firmly with relatives that your home runs on mutual respect and zero abuse",
          feedback: "Strong partnership! Protecting your spouse from humiliation strengthens marriage.",
        },
        {
          label: "Join in to please extended relatives",
          feedback: "Backing humiliation destroys safety inside marriage.",
        },
      ],
    },
    actionSteps: [
      "Discuss extended-family expectations calmly between spouses first.",
      "Engage only constructive elders who protect both partners' safety.",
    ],
    rememberTakeaway: "Respect extended family while setting firm boundaries against control or mistreatment.",
    quizId: "ahf11-q1",
    quizQuestion: "When does extended-family involvement cross the line inside marriage?",
    quizOptions: [
      "When advice turns into controlling decisions, insults, isolation, or violence",
      "When grandparents offer kind help with childcare",
      "When relatives visit respectfully on holidays",
    ],
    quizExplanation: "Kind community support helps; coercive control harms marital safety.",
  }),
  makeAdultLesson({
    id: "adult-hf-12",
    order: 12,
    moduleId: "adult-mod-hf-3",
    moduleTitle: "Module 3: Family, Community and Tradition",
    adultTrackScope: "home-family",
    settingTag: "Property & Inheritance",
    title: "Bride Price, Dowry & Widow Property Rights",
    shortDescription:
      "Challenge the idea that marriage gifts buy ownership—and explore wives' and widows' property and inheritance protections.",
    moduleTag: "Family • Property Rights",
    illustrationType: "rights",
    scenarioTitle: "1. Marriage gifts never buy ownership",
    scenarioBody:
      "After paying bride wealth, some relatives claim 'you owe obedience' or threaten to evict a widowed spouse from shared farmland. Human dignity cannot be bought.",
    scenarioSimple: "Cultural marriage gifts never buy a spouse's human rights or erase property claims.",
    scenarioTakeaway: "Spouses and widows hold recognized legal property rights.",
    rightsTitle: "2. Verifying property & inheritance rights",
    rightsBody:
      "Common marital property and widow inheritance protections exist under Ethiopian law; exact regional land-registration and court enforcement steps must be verified with qualified legal aid (Draft — Pending Legal Review).",
    rightsSimple: "Joint marital property and widow protections deserve legal registration (Pending Legal Review).",
    rightsTakeaway: "Registering shared assets protects families and children.",
    activity: {
      type: "sorting",
      title: "Dignity & Property Check",
      prompt: "Does paying bride wealth or dowry give a spouse legal permission to mistreat their partner?",
      choices: [
        {
          label: "Never — cultural gifts never buy control, violence, or take away property rights",
          feedback: "True! Marriage honors dignity, not ownership.",
        },
        {
          label: "Yes — gifts remove equal rights",
          feedback: "Constitutional equality and human dignity cannot be purchased.",
        },
      ],
    },
    actionSteps: [
      "Keep copies of marriage certificates, land-holding books, and shared receipts safely.",
      "Consult regional Women & Children Affairs or legal-aid clinics on inheritance/property rights.",
    ],
    rememberTakeaway: "Marriage gifts never justify control; wives and widows have property protections.",
    quizId: "ahf12-q1",
    quizQuestion: "What is true regarding bride wealth/dowry and marital rights?",
    quizOptions: [
      "Gifts never give ownership over a spouse or erase marital property protections",
      "Gifts turn a spouse into household property",
      "Widows automatically lose all rights to shared family land",
    ],
    quizExplanation: "Ethiopian equality principles protect spousal dignity and property.",
  }),
  makeAdultLesson({
    id: "adult-hf-13",
    order: 13,
    moduleId: "adult-mod-hf-3",
    moduleTitle: "Module 3: Family, Community and Tradition",
    adultTrackScope: "home-family",
    settingTag: "Family Law",
    title: "Polygamy, Second Marriages & Family Protections",
    shortDescription:
      "Understand how Ethiopian family law approaches bigamy/polygamy and how women's and children's support and inheritance rights are protected.",
    moduleTag: "Family • Legal Protections",
    illustrationType: "rights",
    scenarioTitle: "1. Fairness when second marriages occur",
    scenarioBody:
      "Even when a husband enters an informal second union without telling his first wife, children and spouses from every household still have food, shelter, and dignity needs that cannot be abandoned.",
    scenarioSimple: "No spouse or child should be left abandoned without support when second marriages happen.",
    scenarioTakeaway: "Ethiopian family law regulates marriage validity and protects children's equal rights.",
    rightsTitle: "2. Family Code & children's equality",
    rightsBody:
      "Under Ethiopia's Revised Family Code, civil bigamy is prohibited (subject to legal details verified with qualified counsel — Draft — Pending Legal Review), and **all children hold equal legal rights to care and inheritance** regardless of parents' marital status.",
    rightsSimple: "Consult legal aid on Family Code marriage rules; every child retains equal rights to care and support.",
    rightsTakeaway: "Children's maintenance and property rights stay legally protected.",
    activity: {
      type: "sorting",
      title: "Protecting Children & Spouses",
      prompt: "If a partner enters another union and cuts off support for his first household, what remains true?",
      choices: [
        {
          label: "Every child and rightful spouse retains legal protections for maintenance and property—seek legal aid",
          feedback: "Accurate! Abandonment without child support can be challenged legally.",
        },
        {
          label: "The first household loses all rights immediately",
          feedback: "Law protects dependent spouses and children from sudden abandonment.",
        },
      ],
    },
    actionSteps: [
      "Register marriages and children's birth records cleanly where possible.",
      "Consult qualified Ethiopian legal aid regarding maintenance and property claims.",
    ],
    rememberTakeaway: "Consult legal aid on Family Code marriage protections—all children hold equal support rights.",
    quizId: "ahf13-q1",
    quizQuestion: "What is true regarding children's rights when parents have more than one union?",
    quizOptions: [
      "All children hold equal rights to parental care, maintenance, and inheritance",
      "Only children of the newest union have support rights",
      "Informal unions erase child support duties",
    ],
    quizExplanation: "Child protection and family law protect all children equally.",
  }),
  makeAdultLesson({
    id: "adult-hf-14",
    order: 16,
    moduleId: "adult-mod-hf-4",
    moduleTitle: "Module 4: Parenting and Children's Wellbeing",
    adultTrackScope: "home-family",
    settingTag: "Child Wellbeing",
    title: "How Seeing Violence Affects Children",
    shortDescription:
      "Recognize that children who hear shouting or witness abuse at home are harmed emotionally too—and how calm safety heals.",
    moduleTag: "Parenting • Child Impact",
    illustrationType: "support",
    scenarioTitle: "1. Silent witnesses carry heavy stress",
    scenarioBody:
      "Even when violence is never aimed directly at them, young children listening from the next room often develop stomach aches, nightmares, fear at school, or copy aggression with siblings.",
    scenarioSimple: "Children who see or hear domestic violence are harmed too—calm, safe homes help them heal.",
    scenarioTakeaway: "Protecting spouses also protects children's brains, sleep, and school growth.",
    rightsTitle: "2. Reassuring children safely",
    rightsBody:
      "Reassure children that grown-up conflict is NEVER their fault, keep safe routines, and get calm support from pediatric health workers or family counselors when children feel anxious.",
    rightsSimple: "Tell children clearly that adult fights are never their fault and keep safe support around them.",
    rightsTakeaway: "Violence-free homes give children confidence to thrive.",
    activity: {
      type: "sorting",
      title: "Understanding Child Impact",
      prompt: "Are children affected if parents fight physically or shout threats in the next room?",
      choices: [
        {
          label: "Yes — witnessing abuse causes real emotional stress, anxiety, and school difficulty for children",
          feedback: "Important truth. Protecting children includes building calm, non-violent adult conflict habits.",
        },
        {
          label: "No — young kids never notice",
          feedback: "Even toddlers sense fear, shouting, and tension around the home.",
        },
      ],
    },
    actionSteps: [
      "Reassure worried children: 'You did nothing wrong; adults are responsible for solving problems safely.'",
      "Practice stepping outside to cool down before conflicts turn frightening.",
    ],
    rememberTakeaway: "Children who witness violence are harmed too—choosing non-violence protects the next generation.",
    quizId: "ahf14-q1",
    quizQuestion: "How does witnessing domestic violence at home affect children?",
    quizOptions: [
      "It causes emotional distress, fear, and sleep or learning difficulties",
      "It has zero effect if the child isn't hit",
      "It teaches healthy communication",
    ],
    quizExplanation: "Children thrive in calm, respectful environments free from violence.",
  }),
  makeAdultLesson({
    id: "adult-hf-15",
    order: 18,
    moduleId: "adult-mod-hf-4",
    moduleTitle: "Module 4: Parenting and Children's Wellbeing",
    adultTrackScope: "home-family",
    settingTag: "Positive Parenting",
    title: "Parenting Without Violence: Discipline That Teaches",
    shortDescription:
      "Build firm, loving household rules that teach responsibility and respect without hitting, shaming, or threats.",
    moduleTag: "Parenting • Non-Violence",
    illustrationType: "peer",
    scenarioTitle: "1. Guidance without fear",
    scenarioBody:
      "When 8-year-old Chala spills ink on a textbook, beating him teaches only fear and hiding mistakes. Explaining why care matters, helping clean together, and setting calm bedtime limits teaches responsibility.",
    scenarioSimple: "Children learn responsibility best through calm explanations and fair routines—not hitting.",
    scenarioTakeaway: "Discipline means teaching, never hurting or frightening a child.",
    rightsTitle: "2. Practical positive tools",
    rightsBody:
      "Calm voice resets (taking 10 breaths before correcting), natural consequences (fixing a spill), and praising good choices build confident children who come to parents openly when in danger.",
    rightsSimple: "Pause before reacting, use fair natural consequences, and keep children safe to speak openly.",
    rightsTakeaway: "Safe parents raise children who speak up early against harm.",
    activity: {
      type: "scenario",
      title: "Teaching Moment Response",
      prompt: "Your 7-year-old arrives late from play because they lost track of time. Which approach teaches safety best?",
      choices: [
        {
          label: "Pause, confirm they are safe, calmly explain why sunset rules protect them, and practice checking the clock together",
          feedback: "Excellent positive parenting! Clear rules plus calm care keep communication open.",
        },
        {
          label: "Hit them harshly without listening",
          feedback: "Fear makes children hide future problems instead of coming to parents for help.",
        },
      ],
    },
    actionSteps: [
      "Take a 10-second deep breath before disciplining when stressed.",
      "Praise honest speaking so children trust you with big safety worries later.",
    ],
    rememberTakeaway: "Positive discipline teaches responsibility and trust without hitting or fear.",
    quizId: "ahf15-q1",
    quizQuestion: "What is the key difference between positive discipline and physical punishment?",
    quizOptions: [
      "Positive discipline guides and teaches safely without hitting or frightening the child",
      "Positive discipline has zero rules or limits",
      "Fear is necessary for respect",
    ],
    quizExplanation: "Firm, loving boundaries without violence build lasting trust and safety.",
  }),
  makeAdultLesson({
    id: "adult-hf-16",
    order: 20,
    moduleId: "adult-mod-hf-5",
    moduleTitle: "Module 5: Getting Help and Safety",
    adultTrackScope: "home-family",
    settingTag: "Legal Choices & Support",
    title: "Divorce, Custody, Rights & Survivor Choice",
    shortDescription:
      "Understand separation, custody, maintenance, and property options—plus support for survivors choosing safety inside or outside marriage.",
    moduleTag: "Support • Legal Choices",
    illustrationType: "rights",
    scenarioTitle: "1. Choices belong to the survivor",
    scenarioBody:
      "One survivor decides to seek separation and child custody; another seeks court protection and counseling so violence stops while keeping family peace. Both deserve safe, zero-pressure support.",
    scenarioSimple: "Whether leaving an unsafe marriage or staying while demanding violence stop, every decision belongs to the survivor.",
    scenarioTakeaway: "Nobody should push a survivor—support respects their pace and safety plan.",
    rightsTitle: "2. Custody, support & verified local offices",
    rightsBody:
      "Ethiopian Revised Family Code provisions govern custody (guided by the child's best interest), spousal/child maintenance, and equitable division of marital property. Local women's associations, legal-aid clinics, Police Women & Children Units, health centers, courts, and shelters must have verified local contacts before display (Draft — Pending Legal Review).",
    rightsSimple: "Courts prioritize children's wellbeing, maintenance, and fair property—consult verified local legal aid and women's units.",
    rightsTakeaway: "Safe, verified support empowers survivors to choose safely.",
    activity: {
      type: "sorting",
      title: "Survivor-Centered Support",
      prompt: "When advising a relative experiencing domestic abuse, who decides whether she separates or stays with safety support?",
      choices: [
        {
          label: "The survivor herself—helpers provide safety planning, medical care, and legal info without forcing choices",
          feedback: "100% survivor-centered. Pushing a rushed move can endanger a survivor who lacks a safety plan.",
        },
        {
          label: "Neighbours decide for her",
          feedback: "Control by outsiders replaces control by the abuser; safety requires survivor agency.",
        },
      ],
    },
    actionSteps: [
      "Keep copies of IDs, marriage/birth certificates, emergency cash, and safe contacts ready.",
      "Consult verified Women & Children Affairs offices, legal aid, or shelters before making risky moves.",
    ],
    rememberTakeaway: "Support serves both those leaving and those wanting violence to stop—the survivor chooses safely.",
    quizId: "ahf16-q1",
    quizQuestion: "Who should decide the next steps for separation, legal action, or staying safely when domestic violence occurs?",
    quizOptions: [
      "The survivor themselves, supported with verified legal, medical, and safety options",
      "Only extended in-laws",
      "Community pressure regardless of safety risk",
    ],
    quizExplanation: "Survivor agency and physical safety must guide all support decisions.",
  }),
];
