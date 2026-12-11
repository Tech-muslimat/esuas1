import { AdultTrack, LessonItem } from "@/types/dashboard";

interface AdultLessonSeed {
  id: string;
  order: number;
  adultTrackScope: AdultTrack;
  moduleId: string;
  moduleTitle: string;
  moduleTag: string;
  title: string;
  shortDescription: string;
  storyBody: string;
  legalKey: string;
  actionSteps: [string, string];
  illustrationType: LessonItem["illustrationType"];
  question: string;
  options: [string, string, string];
  correctIndex: number;
  explanation: string;
}

function buildAdultLesson(seed: AdultLessonSeed): LessonItem {
  return {
    id: seed.id,
    order: seed.order,
    moduleId: seed.moduleId,
    moduleTitle: seed.moduleTitle,
    adultTrackScope: seed.adultTrackScope,
    title: seed.title,
    shortDescription: seed.shortDescription,
    moduleTag: seed.moduleTag,
    durationMinutes: 10,
    xpReward: 150,
    rememberTakeaway: seed.legalKey,
    safeActionSteps: seed.actionSteps,
    status: seed.order === 1 ? "current" : "locked",
    progressPercent: seed.order === 1 ? 10 : 0,
    illustrationType: seed.illustrationType,
    offlineReady: true,
    learningObjectives: [seed.shortDescription, seed.legalKey],
    slides: [
      {
        title: "Real-Life Context",
        body: seed.storyBody,
        keyTakeaway: seed.shortDescription,
      },
      {
        title: "Legal Key & Action Card",
        body: `${seed.legalKey} Action: ${seed.actionSteps[0]} ${seed.actionSteps[1]}`,
        keyTakeaway: seed.legalKey,
      },
    ],
    activity: {
      type: "scenario",
      title: "Decision Check",
      prompt: seed.question,
      choices: seed.options.map((opt, idx) => ({
        label: opt,
        feedback:
          idx === seed.correctIndex
            ? `Correct. ${seed.explanation}`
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
    transcript: `${seed.storyBody} ${seed.legalKey}`,
  };
}

export const ADULT_UNMARRIED_LESSONS: LessonItem[] = [
  // Module 1: Campus life and relationships (1-5)
  buildAdultLesson({
    id: "adult-unmarried-1",
    order: 1,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-1",
    moduleTitle: "Module 1: Campus life and relationships",
    moduleTag: "Campus & Relationships",
    title: "1. Consent between adults",
    shortDescription: "A dorm-party story. Consent is free, clear, ongoing and can be withdrawn.",
    storyBody:
      "At a campus dorm gathering, two students agree to talk privately, then one changes their mind and wants to leave. Consent must be free, clear, and ongoing—it can be withdrawn at any moment.",
    legalKey:
      "Legal Key: Under Ethiopian law, any non-consensual sexual act is a criminal offense regardless of prior relationship or invitation.",
    actionSteps: [
      "Check in clearly and respect any hesitation or 'no' immediately.",
      "Support friends who want to leave a gathering safely.",
    ],
    illustrationType: "consent",
    question: "If someone agrees to spend time together and then changes their mind, what applies?",
    options: [
      "Consent can be withdrawn at any time and must be respected immediately",
      "Once they said yes, they cannot change their mind",
      "Silence means yes",
    ],
    correctIndex: 0,
    explanation: "Consent is ongoing and can be withdrawn at any moment.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-2",
    order: 2,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-1",
    moduleTitle: "Module 1: Campus life and relationships",
    moduleTag: "Campus & Relationships",
    title: "2. Alcohol, khat and consent",
    shortDescription:
      "A drunk, high or sleeping person cannot consent. Spiked drinks and looking out for friends.",
    storyBody:
      "When a student becomes heavily intoxicated or sleepy from spiked drinks or khat, friends step in to keep them safe, call trusted roommates, and never allow anyone to take advantage of their state.",
    legalKey:
      "Legal Key: A person incapacitated by alcohol, khat, drugs, or sleep cannot legally consent.",
    actionSteps: [
      "Never leave drinks unattended or accept open drinks from strangers.",
      "Stay with friends who are unwell and arrange safe transport home.",
    ],
    illustrationType: "consent",
    question: "Can a person who is drunk, high, or asleep give valid consent?",
    options: [
      "No—an incapacitated person cannot consent",
      "Yes, if they smiled earlier",
      "Yes, if they attended the party",
    ],
    correctIndex: 0,
    explanation: "Incapacitated individuals cannot consent; looking out for friends prevents harm.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-3",
    order: 3,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-1",
    moduleTitle: "Module 1: Campus life and relationships",
    moduleTag: "Campus & Relationships",
    title: "3. Dating and red flags",
    shortDescription:
      "Tracking phones, isolation and anger. Control is abuse.",
    storyBody:
      "A partner demands phone passwords, tracks campus movements, and cuts off study friends. Controlling behavior, jealousy, and intimidation are early warning signs of abuse—not care.",
    legalKey:
      "Key Principle: Coercive control, stalking, and threats violate personal liberty and safety.",
    actionSteps: [
      "Recognize phone tracking, isolation, and explosive anger as red flags.",
      "Confide in trusted friends or campus counsellors early.",
    ],
    illustrationType: "peer",
    question: "Which behavior is a red flag of an unhealthy or abusive dating relationship?",
    options: [
      "Tracking your phone, isolating you from friends, and using anger to control",
      "Respecting your study time and personal space",
      "Encouraging your career goals",
    ],
    correctIndex: 0,
    explanation: "Control, isolation, and intimidation are abuse even without physical violence.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-4",
    order: 4,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-1",
    moduleTitle: "Module 1: Campus life and relationships",
    moduleTag: "Campus & Relationships",
    title: "4. Pressure and transactional relationships",
    shortDescription: "Gifts, money or housing in exchange for sex, and how to leave safely.",
    storyBody:
      "A student struggling with rent is pressured by an older sponsor who says gifts and housing mean she owes sexual favors. Financial support never buys a person's body or removes their right to say no.",
    legalKey:
      "Legal Key: Coercing sexual favors through financial leverage, housing threats, or debt is exploitation.",
    actionSteps: [
      "Know that gifts or money never create an obligation for sexual favors.",
      "Seek university financial aid, women's associations, or legal aid (7711) to exit safely.",
    ],
    illustrationType: "boundaries",
    question: "Does accepting gifts, money, or housing ever obligate someone to give sexual consent?",
    options: [
      "No—gifts or financial support never buy consent",
      "Yes, if the gifts were expensive",
      "Only if they agreed to meet for coffee",
    ],
    correctIndex: 0,
    explanation: "Gifts or money never remove your right to say no and leave safely.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-5",
    order: 5,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-1",
    moduleTitle: "Module 1: Campus life and relationships",
    moduleTag: "Campus & Relationships",
    title: "5. Men and boys as survivors",
    shortDescription: "Busting the myth that men cannot be victims.",
    storyBody:
      "A male university student experiences sexual coercion and ridicule, and fears nobody will believe him. Men and boys can also be survivors of GBV—they deserve the same respect, medical care, and justice.",
    legalKey:
      "Legal Key: Ethiopian legal protections, medical care, and counselling services apply to all survivors regardless of gender.",
    actionSteps: [
      "Reject myths that shame male survivors from speaking up.",
      "Connect survivors to counselling (8335), One-Stop Centers, or legal aid.",
    ],
    illustrationType: "support",
    question: "Can men and boys experience sexual or gender-based violence?",
    options: [
      "Yes—anyone can be affected and deserves confidential care and justice",
      "No, only women can be survivors",
      "Men should never report abuse",
    ],
    correctIndex: 0,
    explanation: "Busting myths ensures male survivors receive timely care and support.",
  }),

  // Module 2: Power and harassment at university (6-10)
  buildAdultLesson({
    id: "adult-unmarried-6",
    order: 6,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-2",
    moduleTitle: "Module 2: Power and harassment at university",
    moduleTag: "University Power",
    title: "6. Sexual harassment by lecturers",
    shortDescription: "Grades offered for favours is an abuse of power.",
    storyBody:
      "A lecturer hints that a student must meet privately at a hotel to pass a course. Trading grades or academic standing for sexual favors is quid-pro-quo sexual harassment and a serious abuse of authority.",
    legalKey:
      "Legal Key: University anti-harassment policies and Ethiopian criminal/administrative rules prohibit trading grades for sexual favors.",
    actionSteps: [
      "Preserve messages, emails, and exam records safely.",
      "Report to the university Gender Office / Women's Affairs unit or Ethics Office.",
    ],
    illustrationType: "rights",
    question: "What is it called when a lecturer offers grades in exchange for sexual favors?",
    options: [
      "Sexual harassment and an abuse of power that can be reported",
      "Normal academic mentoring",
      "Something students must accept to graduate",
    ],
    correctIndex: 0,
    explanation: "Coercing sexual favors for grades is unlawful harassment and abuse of authority.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-7",
    order: 7,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-2",
    moduleTitle: "Module 2: Power and harassment at university",
    moduleTag: "University Power",
    title: "7. Harassment by peers and groups",
    shortDescription: "Catcalling, unwanted touching, stalking and humiliating group chats.",
    storyBody:
      "Students experience catcalling near campus gates, unwanted touching in crowded corridors, and humiliating memes in class Telegram groups. All of these create a hostile environment and are unacceptable.",
    legalKey:
      "Legal Key: Verbal harassment, stalking, unwanted touching, and group-chat humiliation violate campus codes and criminal law.",
    actionSteps: [
      "Screenshot group-chat abuse and note locations/times of incidents.",
      "Report to campus security, student affairs, or the gender office.",
    ],
    illustrationType: "peer",
    question: "Are humiliating class group chats and catcalling considered harassment?",
    options: [
      "Yes—verbal, physical, and online peer harassment violate campus safety rules",
      "No, group chat jokes are harmless",
      "Only physical assault counts",
    ],
    correctIndex: 0,
    explanation: "Peer and group harassment create hostile environments and should be reported.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-8",
    order: 8,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-2",
    moduleTitle: "Module 2: Power and harassment at university",
    moduleTag: "University Power",
    title: "8. Reporting on campus",
    shortDescription:
      "The gender office or women's affairs unit, the disciplinary process and keeping records.",
    storyBody:
      "A student brings a trusted friend and written timeline to the university Gender Office. Staff explain the confidential disciplinary process, interim academic protections, and how records are kept safely.",
    legalKey:
      "Legal Key: Campus Gender Offices and Women's Affairs units handle confidential complaints and disciplinary referrals.",
    actionSteps: [
      "Keep a dated log of incidents, messages, and witnesses.",
      "Use the university Gender Office, Ethics Committee, or external legal aid (7711).",
    ],
    illustrationType: "support",
    question: "Which campus office is specifically mandated to receive harassment reports?",
    options: [
      "The university Gender Office or Women's Affairs unit",
      "Only the cafeteria",
      "Nobody on campus handles harassment",
    ],
    correctIndex: 0,
    explanation: "Campus Gender Offices and Women's Affairs units support confidential reporting.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-9",
    order: 9,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-2",
    moduleTitle: "Module 2: Power and harassment at university",
    moduleTag: "University Power",
    title: "9. Housing and safety",
    shortDescription: "Dorms, rented rooms, landlords, travel at night and safety plans.",
    storyBody:
      "Students renting off-campus rooms learn to check door locks, set clear boundaries with landlords, walk with buddies after evening library hours, and keep emergency contacts on speed dial.",
    legalKey:
      "Safety Key: Landlords and neighbors have no right to enter rented rooms without consent or harass tenants.",
    actionSteps: [
      "Verify locks, share your evening route with a trusted friend, and travel in pairs.",
      "Report landlord harassment or threats to local police (911) or student housing.",
    ],
    illustrationType: "boundaries",
    question: "What is a practical safety habit for students living in dorms or rented rooms?",
    options: [
      "Verify locks, walk with trusted peers at night, and keep emergency contacts ready",
      "Give spare keys to strangers",
      "Walk isolated routes late at night alone",
    ],
    correctIndex: 0,
    explanation: "Planning safe routes, secure locks, and buddy systems reduces risk.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-10",
    order: 10,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-2",
    moduleTitle: "Module 2: Power and harassment at university",
    moduleTag: "University Power",
    title: "10. Scholarships, internships and thesis supervision",
    shortDescription: "When a supervisor holds your future, document and get support.",
    storyBody:
      "A graduate student's thesis advisor delays feedback and pressures her for personal dates. She saves all email drafts, requests a co-advisor through the department head, and consults the Gender Office.",
    legalKey:
      "Legal Key: Academic retaliation or coercion by supervisors is misconduct; students can request co-supervision and formal review.",
    actionSteps: [
      "Keep all thesis/internship communications in writing (email/official channels).",
      "Escalate to department heads, Gender Office, or legal aid if coerced.",
    ],
    illustrationType: "rights",
    question: "If a thesis or internship supervisor abuses their power, what helps protect you?",
    options: [
      "Documenting communications in writing and seeking support from the Gender Office or department",
      "Deleting all emails",
      "Giving up your scholarship silently",
    ],
    correctIndex: 0,
    explanation: "Written records and institutional support help prevent retaliation.",
  }),

  // Module 3: Workplace rights and safety (11-15)
  buildAdultLesson({
    id: "adult-unmarried-11",
    order: 11,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-3",
    moduleTitle: "Module 3: Workplace rights and safety",
    moduleTag: "Workplace Rights",
    title: "11. Your rights at work",
    shortDescription:
      "Ethiopian labour law and fair treatment. A lawyer must confirm the exact proclamation and articles.",
    storyBody:
      "Starting her first job in Addis Ababa, Rahel learns that Ethiopian labour law guarantees fair treatment, safe working conditions, written contracts, and protection from workplace discrimination and harassment.",
    legalKey:
      "Legal Key: Ethiopian Labour Proclamation protects workers' dignity, fair pay, and safe workplaces (verify specific articles with legal aid).",
    actionSteps: [
      "Request a written employment contract and keep pay records.",
      "Consult labour offices or EWLA (7711) to verify workplace rights.",
    ],
    illustrationType: "rights",
    question: "What does Ethiopian labour law protect for workers?",
    options: [
      "Fair treatment, safe working conditions, and protection from harassment",
      "Only managers' rights",
      "Unpaid overtime without consent",
    ],
    correctIndex: 0,
    explanation: "Labour law protects dignity, fair contracts, and workplace safety.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-12",
    order: 12,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-3",
    moduleTitle: "Module 3: Workplace rights and safety",
    moduleTag: "Workplace Rights",
    title: "12. Harassment at work",
    shortDescription:
      "Managers, clients and colleagues, from jokes and messages to touching and threats.",
    storyBody:
      "Workplace harassment can come from managers, colleagues, or clients—from inappropriate late-night texts and sexual jokes to unwanted touching or threats about job security.",
    legalKey:
      "Legal Key: Workplace sexual harassment—whether by supervisors, coworkers, or clients—is unlawful.",
    actionSteps: [
      "Save inappropriate texts/emails and write down dates and witnesses.",
      "Do not tolerate threats—use HR, union, or labour office channels.",
    ],
    illustrationType: "boundaries",
    question: "Who can be responsible for workplace harassment?",
    options: [
      "Managers, colleagues, or clients—from messages and jokes to touching and threats",
      "Only strangers outside the building",
      "Harassment only counts if it happens during lunch",
    ],
    correctIndex: 0,
    explanation: "Harassment from managers, peers, or clients is unacceptable and reportable.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-13",
    order: 13,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-3",
    moduleTitle: "Module 3: Workplace rights and safety",
    moduleTag: "Workplace Rights",
    title: "13. Job interviews and fake offers",
    shortDescription:
      "Scams that ask for money, photos or private meetings, and the risks of trafficking and unsafe overseas offers.",
    storyBody:
      "An online recruiter asks for an upfront fee, private photos, and an evening hotel 'interview.' Legitimate employers never ask for money, private photos, or isolated hotel meetings.",
    legalKey:
      "Legal Key: Fraudulent recruitment and overseas trafficking violate Ethiopian anti-trafficking laws.",
    actionSteps: [
      "Verify companies and insist on daytime interviews in official offices.",
      "Call Anti-Trafficking Hotline 8797 before accepting suspicious or overseas offers.",
    ],
    illustrationType: "cyber",
    question: "Which job interview request is a major scam or trafficking warning sign?",
    options: [
      "Asking for upfront fees, private photos, or a late-night private hotel meeting",
      "A daytime interview at a registered company office",
      "Providing a CV and academic references",
    ],
    correctIndex: 0,
    explanation: "Fees, private photos, and isolated meetings are major red flags.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-14",
    order: 14,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-3",
    moduleTitle: "Module 3: Workplace rights and safety",
    moduleTag: "Workplace Rights",
    title: "14. Domestic and informal work",
    shortDescription: "Unpaid wages, confinement and abuse.",
    storyBody:
      "Informal and domestic workers sometimes face withheld wages, locked doors, confiscated IDs, or verbal and physical abuse. Every worker has human rights regardless of whether the job is formal or informal.",
    legalKey:
      "Legal Key: Confinement, forced labour, withholding IDs, and physical/sexual abuse are crimes.",
    actionSteps: [
      "Keep a copy of your ID and trusted emergency numbers safely.",
      "Seek help from neighbors, police (911), 8797, or EWLA (7711) if confined or abused.",
    ],
    illustrationType: "support",
    question: "Do domestic and informal workers have the right to wages, freedom, and safety?",
    options: [
      "Yes—unpaid wages, confinement, and abuse are unlawful for any worker",
      "No, only office workers have rights",
      "Employers may lock workers inside",
    ],
    correctIndex: 0,
    explanation: "All workers deserve fair pay, freedom of movement, and safety.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-15",
    order: 15,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-3",
    moduleTitle: "Module 3: Workplace rights and safety",
    moduleTag: "Workplace Rights",
    title: "15. Reporting at work",
    shortDescription: "HR, a union, the labour office, a lawyer or the police, and avoiding retaliation.",
    storyBody:
      "When internal HR ignores a complaint, a worker contacts her labour union, the regional Labour & Social Affairs office, and EWLA legal aid to document the case and protect against unfair dismissal.",
    legalKey:
      "Legal Key: Workers can escalate unresolved harassment to labour bureaus, unions, lawyers, or police, and retaliation is unlawful.",
    actionSteps: [
      "Keep copies of complaints, contracts, and performance reviews outside work devices.",
      "Escalate to labour offices, unions, or EWLA (7711) if HR fails to act.",
    ],
    illustrationType: "rights",
    question: "What can you do if workplace HR ignores a harassment report?",
    options: [
      "Escalate with documented records to a union, labour office, legal aid, or police",
      "Delete your records",
      "Accept retaliation",
    ],
    correctIndex: 0,
    explanation: "External labour offices, unions, and legal aid provide independent protection.",
  }),

  // Module 4: Digital safety (16-18)
  buildAdultLesson({
    id: "adult-unmarried-16",
    order: 16,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-4",
    moduleTitle: "Module 4: Digital safety",
    moduleTag: "Digital Safety",
    title: "16. Online abuse and blackmail",
    shortDescription:
      "Leaked photos, threats and fake accounts. Save evidence, block, and report to the platform and the police.",
    storyBody:
      "Someone creates a fake social media account using a student's photos and sends blackmail threats. She captures URLs and screenshots, blocks the account, reports impersonation to the platform, and contacts police.",
    legalKey:
      "Legal Key: Online impersonation, cyberstalking, and extortion are punishable under cybercrime and criminal laws.",
    actionSteps: [
      "Save screenshots, profile links, and message timestamps.",
      "Block, report to the platform, and report extortion to police cybercrime units.",
    ],
    illustrationType: "cyber",
    question: "What are the best immediate steps against online blackmail or fake accounts?",
    options: [
      "Save evidence, block, and report to both the platform and the police",
      "Pay the blackmailer",
      "Share your password to fix it",
    ],
    correctIndex: 0,
    explanation: "Evidence preservation, blocking, and reporting stop blackmailers.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-17",
    order: 17,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-4",
    moduleTitle: "Module 4: Digital safety",
    moduleTag: "Digital Safety",
    title: "17. Private photos between adults",
    shortDescription: "Consent to share is not consent to forward.",
    storyBody:
      "Even if an adult willingly shares a private photo with a partner, forwarding or posting that photo to others without permission is a violation of consent, privacy, and law.",
    legalKey:
      "Legal Key: Sharing intimate images without consent (image-based abuse) is illegal even if the original photo was shared privately.",
    actionSteps: [
      "Respect digital boundaries—never forward or show private images of others.",
      "Report non-consensual sharing immediately for takedown and legal action.",
    ],
    illustrationType: "cyber",
    question: "If someone shared a private photo with a partner, does that give permission to forward it?",
    options: [
      "No—consent to share privately is never consent to forward or post",
      "Yes, after a breakup",
      "Yes, in private group chats",
    ],
    correctIndex: 0,
    explanation: "Forwarding private images without consent is image-based sexual abuse.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-18",
    order: 18,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-4",
    moduleTitle: "Module 4: Digital safety",
    moduleTag: "Digital Safety",
    title: "18. Pornography and healthy expectations",
    shortDescription: "A non-explicit lesson on respect, consent and getting help.",
    storyBody:
      "Adult media often portrays unrealistic bodies, aggression, and lack of communication. Healthy adult intimacy is built on mutual respect, clear ongoing consent, and open communication—and support is available if media habits cause harm.",
    legalKey:
      "Wellness Key: Real intimacy requires consent and respect; counsellors (8335) offer confidential support.",
    actionSteps: [
      "Separate commercial media fantasy from respectful real-life intimacy.",
      "Seek confidential counselling if media use affects relationships or wellbeing.",
    ],
    illustrationType: "consent",
    question: "What distinguishes healthy adult intimacy from commercial pornography?",
    options: [
      "Mutual respect, ongoing consent, and honest communication",
      "Lack of communication",
      "Coercion or aggression",
    ],
    correctIndex: 0,
    explanation: "Healthy relationships depend on respect, communication, and mutual consent.",
  }),

  // Module 5: Justice, support and being an ally (19-20)
  buildAdultLesson({
    id: "adult-unmarried-19",
    order: 19,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-5",
    moduleTitle: "Module 5: Justice, support and being an ally",
    moduleTag: "Justice & Support",
    title: "19. After an assault",
    shortDescription:
      "Get safe, get medical care as soon as possible (some treatment works best within 72 hours), preserve evidence and report. The survivor chooses, and none of it is their fault.",
    storyBody:
      "After an assault, safety and health come first: go to a safe place, visit a hospital One-Stop Center as soon as possible (within 72 hours for PEP/emergency care), preserve evidence if considering reporting, and know the survivor chooses next steps.",
    legalKey:
      "Legal Key: Survivors have the right to confidential medical care, forensic documentation, and survivor-centered choice.",
    actionSteps: [
      "Get to safety and seek medical care at a One-Stop Center within 72 hours.",
      "Remember: none of it is your fault, and you choose how to proceed.",
    ],
    illustrationType: "support",
    question: "Why is seeking medical care within 72 hours after an assault critical?",
    options: [
      "Preventive treatments (like PEP) work best within 72 hours and care/evidence can be provided",
      "Hospitals only treat people after 1 month",
      "It forces the survivor to go to court immediately",
    ],
    correctIndex: 0,
    explanation: "Timely medical care protects health and preserves options for the survivor.",
  }),
  buildAdultLesson({
    id: "adult-unmarried-20",
    order: 20,
    adultTrackScope: "campus-work",
    moduleId: "adult-unmarried-mod-5",
    moduleTitle: "Module 5: Justice, support and being an ally",
    moduleTag: "Justice & Support",
    title: "20. Be an ally",
    shortDescription:
      "Distract, delegate, delay, support a friend without pressure and start a peer group.",
    storyBody:
      "At a campus cafe, bystanders notice someone cornering an uncomfortable student. Using the 4 Ds (Direct, Distract, Delegate, Delay), they interrupt calmly by asking for directions, then check on the student without pressure.",
    legalKey:
      "Community Key: Safe bystander intervention and peer ally groups prevent harm before it escalates.",
    actionSteps: [
      "Use Distract, Delegate, Delay, or Direct safely when witnessing harassment.",
      "Support friends without pressure and share verified local help directories.",
    ],
    illustrationType: "peer",
    question: "Which bystander technique interrupts harassment without escalating physical danger?",
    options: [
      "Distract (e.g., ask a question) or Delegate (alert security/staff) and check in safely",
      "Ignore the situation completely",
      "Start a physical fight",
    ],
    correctIndex: 0,
    explanation: "Distracting, delegating, and supporting safely protect everyone involved.",
  }),
];

export const ADULT_MARRIED_LESSONS: LessonItem[] = [
  // Module 1: Healthy marriage and equality (1-5)
  buildAdultLesson({
    id: "adult-married-1",
    order: 1,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-1",
    moduleTitle: "Module 1: Healthy marriage and equality",
    moduleTag: "Healthy Marriage",
    title: "1. What a healthy marriage looks like",
    shortDescription: "Respect, communication and shared decisions.",
    storyBody:
      "In a respectful home, spouses listen to each other, discuss household budgets and children's schooling together, and resolve disagreements without fear, insults, or violence.",
    legalKey:
      "Key Principle: A strong, faith- and family-respecting marriage is built on dignity, safety, and mutual care.",
    actionSteps: [
      "Practice calm, respectful listening during household decisions.",
      "Remember that violence is never a private matter or a sign of strength.",
    ],
    illustrationType: "peer",
    question: "What is the foundation of a healthy marriage?",
    options: [
      "Mutual respect, honest communication, and shared decision-making",
      "One partner controlling everything through fear",
      "Keeping problems hidden even when someone is hurt",
    ],
    correctIndex: 0,
    explanation: "Healthy marriages thrive on respect, communication, and shared decisions.",
  }),
  buildAdultLesson({
    id: "adult-married-2",
    order: 2,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-1",
    moduleTitle: "Module 1: Healthy marriage and equality",
    moduleTag: "Healthy Marriage",
    title: "2. Equal partners",
    shortDescription: "The Constitution and Family Code treat spouses as equal.",
    storyBody:
      "Ethiopia's Constitution (Art. 35) and Revised Family Code affirm that husband and wife have equal rights in marriage, shared parental responsibility, and joint administration of common property.",
    legalKey:
      "Legal Key: FDRE Constitution Art. 35 & Revised Family Code guarantee equal rights and dignity for both spouses.",
    actionSteps: [
      "Honor equal partnership in household work, income, and parenting.",
      "Consult EWLA (7711) or legal aid for family law questions.",
    ],
    illustrationType: "rights",
    question: "How do the Ethiopian Constitution and Family Code view spouses?",
    options: [
      "As equal partners with equal rights and responsibilities",
      "One spouse owns the other",
      "Only one spouse has legal rights",
    ],
    correctIndex: 0,
    explanation: "Both the Constitution and Family Code treat spouses as equal partners.",
  }),
  buildAdultLesson({
    id: "adult-married-3",
    order: 3,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-1",
    moduleTitle: "Module 1: Healthy marriage and equality",
    moduleTag: "Healthy Marriage",
    title: "3. Consent and intimacy in marriage",
    shortDescription:
      "Framed around communication and wellbeing. A lawyer must confirm how the Criminal Code treats this.",
    storyBody:
      "Intimacy in marriage should bring closeness, mutual care, and wellbeing—never fear, pain, or force. Couples communicate openly about health, tiredness, and readiness.",
    legalKey:
      "Legal & Health Key: Mutual respect and wellbeing guide intimacy; consult a qualified lawyer on specific Criminal Code provisions.",
    actionSteps: [
      "Respect your spouse's health, rest, and feelings without pressure.",
      "Seek supportive couples' counselling or legal advice if coercion occurs.",
    ],
    illustrationType: "consent",
    question: "What should guide intimacy within a healthy marriage?",
    options: [
      "Open communication, mutual care, and both partners' wellbeing",
      "Force or threats",
      "Ignoring a partner's pain or refusal",
    ],
    correctIndex: 0,
    explanation: "Respect, communication, and wellbeing protect both spouses.",
  }),
  buildAdultLesson({
    id: "adult-married-4",
    order: 4,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-1",
    moduleTitle: "Module 1: Healthy marriage and equality",
    moduleTag: "Healthy Marriage",
    title: "4. Roles and stereotypes",
    shortDescription: "'A good wife endures' and 'a real man is the boss' are myths.",
    storyBody:
      "Community sayings like 'a good wife endures everything' or 'a real man must rule by fear' trap families in silence and harm. True leadership in a family means kindness, fairness, and protecting one another.",
    legalKey:
      "Key Principle: Harmful stereotypes never justify abuse; violence is never acceptable.",
    actionSteps: [
      "Challenge sayings that tell spouses to endure violence silently.",
      "Model respectful, shared partnership for children and neighbors.",
    ],
    illustrationType: "peer",
    question: "Why is the saying 'a good wife endures violence silently' harmful?",
    options: [
      "It silences survivors and excuses abuse instead of promoting safety and respect",
      "It strengthens family health",
      "It is required by law",
    ],
    correctIndex: 0,
    explanation: "No one should endure violence; safety and respect belong in every home.",
  }),
  buildAdultLesson({
    id: "adult-married-5",
    order: 5,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-1",
    moduleTitle: "Module 1: Healthy marriage and equality",
    moduleTag: "Healthy Marriage",
    title: "5. Marrying young and forced marriage",
    shortDescription: "The Family Code sets the minimum age at 18 and marriage needs free consent.",
    storyBody:
      "Parents discuss how waiting until at least age 18 and ensuring free consent protects their daughters' health, education, and future marriage stability.",
    legalKey:
      "Legal Key: Revised Family Code Art. 7 sets the minimum marriage age at 18 and requires free, full consent.",
    actionSteps: [
      "Support girls and boys staying in school until adulthood (18+).",
      "Report forced or child marriage plans to local authorities or EWLA (7711).",
    ],
    illustrationType: "rights",
    question: "What does Ethiopia's Revised Family Code require for marriage?",
    options: [
      "Minimum age of 18 and free, full consent of both individuals",
      "Marriage at any age if parents agree",
      "Consent is not needed",
    ],
    correctIndex: 0,
    explanation: "Marriage under 18 or without free consent violates Ethiopian law.",
  }),

  // Module 2: Recognising abuse at home (6-10)
  buildAdultLesson({
    id: "adult-married-6",
    order: 6,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-2",
    moduleTitle: "Module 2: Recognising abuse at home",
    moduleTag: "Abuse at Home",
    title: "6. All the types of abuse",
    shortDescription: "Physical, sexual, emotional, economic and digital abuse.",
    storyBody:
      "Domestic abuse is not only hitting—it includes forced intimacy, constant humiliation, taking away a spouse's earnings or food money, and monitoring or threatening them via phone.",
    legalKey:
      "Legal Key: Criminal Code Art. 564 penalizes violence between spouses or partners; multiple forms of abuse cause serious harm.",
    actionSteps: [
      "Recognize all 5 forms of abuse at home.",
      "Reach out confidentially to helplines (911, 7711, 8335) when abuse occurs.",
    ],
    illustrationType: "boundaries",
    question: "Which of these can be forms of domestic abuse?",
    options: [
      "Physical, sexual, emotional, economic, and digital abuse",
      "Only physical hitting that leaves a scar",
      "Only arguments about chores",
    ],
    correctIndex: 0,
    explanation: "Abuse includes physical, sexual, emotional, economic, and digital harm.",
  }),
  buildAdultLesson({
    id: "adult-married-7",
    order: 7,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-2",
    moduleTitle: "Module 2: Recognising abuse at home",
    moduleTag: "Abuse at Home",
    title: "7. Emotional abuse",
    shortDescription: "Insults, threats, humiliation, isolation and jealousy used as control.",
    storyBody:
      "A spouse is constantly mocked in front of relatives, forbidden from visiting parents, and threatened whenever they speak up. Emotional abuse damages confidence and isolates survivors from help.",
    legalKey:
      "Wellness & Safety Key: Persistent humiliation, threats, and isolation are abusive control.",
    actionSteps: [
      "Stay connected with trusted family, friends, or community helpers.",
      "Call Mental Health Hotline 8335 or seek trusted counselling support.",
    ],
    illustrationType: "peer",
    question: "How does emotional abuse operate in a household?",
    options: [
      "Through insults, threats, humiliation, isolation, and controlling jealousy",
      "Through kind encouragement",
      "Through respectful disagreement",
    ],
    correctIndex: 0,
    explanation: "Emotional abuse uses fear, shame, and isolation to control a partner.",
  }),
  buildAdultLesson({
    id: "adult-married-8",
    order: 8,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-2",
    moduleTitle: "Module 2: Recognising abuse at home",
    moduleTag: "Abuse at Home",
    title: "8. Economic abuse",
    shortDescription:
      "Controlling money, taking wages, blocking work or leaving the family without support. Property and support rights to be verified by a lawyer.",
    storyBody:
      "A spouse takes their partner's salary every month, forbids them from working or trading, and withholds money for children's food and medicine. Controlling money to trap someone is economic abuse.",
    legalKey:
      "Legal Key: Spouses share rights over common marital property and family maintenance under the Family Code (verify details with legal aid).",
    actionSteps: [
      "Keep copies of marriage, land, bank, and income documents in a safe place.",
      "Consult EWLA (7711) or local family courts on property and support rights.",
    ],
    illustrationType: "rights",
    question: "What is an example of economic abuse?",
    options: [
      "Taking a spouse's wages, blocking them from working, or withholding support",
      "Budgeting household expenses together",
      "Saving jointly for children's school fees",
    ],
    correctIndex: 0,
    explanation: "Using money or property control to trap or deprive a spouse is economic abuse.",
  }),
  buildAdultLesson({
    id: "adult-married-9",
    order: 9,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-2",
    moduleTitle: "Module 2: Recognising abuse at home",
    moduleTag: "Abuse at Home",
    title: "9. Violence when a partner drinks or chews khat",
    shortDescription:
      "Substances can make abuse worse but do not excuse it. Safety plans and treatment.",
    storyBody:
      "Whenever a partner returns late after heavy drinking or khat, arguments turn violent. Substances can worsen anger and danger, but they never excuse violence—safety planning and treatment are essential.",
    legalKey:
      "Legal Key: Intoxication does not excuse domestic violence under Ethiopian law.",
    actionSteps: [
      "Prepare a safety plan (safe room, neighbor signal, documents, emergency cash).",
      "Encourage treatment while prioritizing family safety first.",
    ],
    illustrationType: "support",
    question: "Does alcohol or khat use excuse domestic violence?",
    options: [
      "No—substances may worsen abuse, but never excuse it",
      "Yes, if the person forgets the next morning",
      "Only if it happens on weekends",
    ],
    correctIndex: 0,
    explanation: "Violence is never excused by alcohol or khat; safety comes first.",
  }),
  buildAdultLesson({
    id: "adult-married-10",
    order: 10,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-2",
    moduleTitle: "Module 2: Recognising abuse at home",
    moduleTag: "Abuse at Home",
    title: "10. When men are the ones affected",
    shortDescription: "Reducing shame and showing where to get help.",
    storyBody:
      "A husband faces repeated physical attacks and humiliation at home but stays silent out of embarrassment. Reducing stigma helps men seek counselling, mediation safety, and legal protection.",
    legalKey:
      "Support Key: Domestic violence laws, counselling (8335), and police protection apply to men as well as women.",
    actionSteps: [
      "Speak without shame to a trusted counsellor, elder, or helpline 8335.",
      "Document injuries or threats and seek medical/police help if needed.",
    ],
    illustrationType: "support",
    question: "Where can men affected by domestic abuse find help?",
    options: [
      "Counsellors (8335), health centres, police protection units, and legal aid",
      "Nowhere, men must stay silent",
      "Only by fighting back",
    ],
    correctIndex: 0,
    explanation: "Support, counselling, and legal protection are available to all survivors.",
  }),

  // Module 3: Family, community and tradition (11-15)
  buildAdultLesson({
    id: "adult-married-11",
    order: 11,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-3",
    moduleTitle: "Module 3: Family, community and tradition",
    moduleTag: "Family & Tradition",
    title: "11. In-laws and extended family",
    shortDescription: "When family advice becomes control.",
    storyBody:
      "Extended family advice can be supportive, but when in-laws pressure a spouse to accept abuse, seize wages, or isolate a partner, healthy boundaries protect the marriage.",
    legalKey:
      "Key Principle: Respecting elders does not mean accepting abuse or losing your legal rights as a spouse.",
    actionSteps: [
      "Discuss clear, respectful boundaries as a couple.",
      "Seek neutral support if extended family pressure leads to harm.",
    ],
    illustrationType: "peer",
    question: "When does extended family involvement become harmful?",
    options: [
      "When it turns into control, isolation, or pressuring a spouse to accept abuse",
      "When elders offer kind babysitting help",
      "When family celebrates holidays together",
    ],
    correctIndex: 0,
    explanation: "Supportive family respects boundaries and never excuses abuse.",
  }),
  buildAdultLesson({
    id: "adult-married-12",
    order: 12,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-3",
    moduleTitle: "Module 3: Family, community and tradition",
    moduleTag: "Family & Tradition",
    title: "12. Bride price, dowry and property",
    shortDescription: "Property and inheritance rights of wives and widows (to be verified).",
    storyBody:
      "Some families falsely claim that bride price means a wife has no right to leave an abusive home or inherit property. Ethiopian law protects women's equal property and inheritance rights.",
    legalKey:
      "Legal Key: Constitution Art. 35 guarantees women equal rights to acquire, administer, control, and inherit property (verify details with legal aid).",
    actionSteps: [
      "Know that bride price or dowry never gives ownership over a person.",
      "Consult EWLA (7711) or family courts on marital property and inheritance.",
    ],
    illustrationType: "rights",
    question: "Does paying a bride price or dowry remove a wife's property or safety rights?",
    options: [
      "No—women have equal constitutional rights to safety, property, and inheritance",
      "Yes, she loses all legal rights",
      "Only widows have rights",
    ],
    correctIndex: 0,
    explanation: "Customary gifts never erase constitutional rights to safety and property.",
  }),
  buildAdultLesson({
    id: "adult-married-13",
    order: 13,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-3",
    moduleTitle: "Module 3: Family, community and tradition",
    moduleTag: "Family & Tradition",
    title: "13. Polygamy and second marriages",
    shortDescription: "What the Family Code says, and the rights of wives and children.",
    storyBody:
      "Families learn what Ethiopia's Revised Family Code states regarding bigamy/second marriages, and how wives and children remain entitled to maintenance, support, and legal protection.",
    legalKey:
      "Legal Key: Revised Family Code addresses marriage validity while protecting children's and spouses' support rights (verify with a lawyer).",
    actionSteps: [
      "Register marriages and children's birth records officially.",
      "Seek free legal guidance (7711) on spousal and child maintenance rights.",
    ],
    illustrationType: "rights",
    question: "Regardless of marital disputes, what rights do children always keep?",
    options: [
      "The right to care, maintenance, education, and protection",
      "Children lose their rights in disputes",
      "Only one child has rights",
    ],
    correctIndex: 0,
    explanation: "All children retain full rights to care, maintenance, and protection.",
  }),
  buildAdultLesson({
    id: "adult-married-14",
    order: 14,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-3",
    moduleTitle: "Module 3: Family, community and tradition",
    moduleTag: "Family & Tradition",
    title: "14. Customary and religious mediation",
    shortDescription:
      "Elders and religious leaders can help many conflicts, but violence should not be settled without the survivor's safety and choice. Cases should be referred to the police when needed.",
    storyBody:
      "Community elders and religious leaders play a respected role in solving everyday disputes. However, when physical or sexual violence occurs, mediation must never silence the survivor or block police referral.",
    legalKey:
      "Safety Key: Crimes of violence should be referred to police and care services; mediation must never compromise survivor safety.",
    actionSteps: [
      "Ensure any community dialogue prioritizes the survivor's safety and choice.",
      "Refer ongoing violence or severe threats to police (911) and One-Stop Centers.",
    ],
    illustrationType: "support",
    question: "How should elders and religious leaders handle cases involving physical or sexual violence?",
    options: [
      "Prioritize the survivor's safety and choice, and refer criminal violence to police/care",
      "Force the survivor to stay quiet to protect reputation",
      "Refuse to let anyone contact police",
    ],
    correctIndex: 0,
    explanation: "Peaceful mediation never replaces safety or justice when violence occurs.",
  }),
  buildAdultLesson({
    id: "adult-married-15",
    order: 15,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-3",
    moduleTitle: "Module 3: Family, community and tradition",
    moduleTag: "Family & Tradition",
    title: "15. Harmful traditional practices",
    shortDescription: "Protecting daughters from FGM and persuading relatives.",
    storyBody:
      "A mother and father work with respected health workers and elders to protect their daughters from FGM, calmly explaining the lifelong medical harms and legal penalties to extended relatives.",
    legalKey:
      "Legal Key: FGM and harmful traditional practices are criminalized under the Ethiopian Criminal Code.",
    actionSteps: [
      "Stand firm to protect daughters from FGM and early marriage.",
      "Engage health workers and supportive elders to persuade relatives.",
    ],
    illustrationType: "rights",
    question: "How can parents protect daughters from FGM?",
    options: [
      "Refuse the practice, cite health and legal protections, and involve supportive health workers/elders",
      "Follow pressure from relatives secretly",
      "Wait until it is too late",
    ],
    correctIndex: 0,
    explanation: "Parents, health workers, and informed elders can stop FGM together.",
  }),

  // Module 4: Parenting and children's wellbeing (16-18)
  buildAdultLesson({
    id: "adult-married-16",
    order: 16,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-4",
    moduleTitle: "Module 4: Parenting and children's wellbeing",
    moduleTag: "Parenting",
    title: "16. How violence affects children",
    shortDescription: "Children who see violence are harmed too.",
    storyBody:
      "Even when children are not hit themselves, witnessing shouting, threats, or violence between parents causes deep fear, anxiety, and school struggles. Peaceful homes help children thrive.",
    legalKey:
      "Child Wellbeing Key: Exposure to domestic violence harms children's emotional, physical, and educational development.",
    actionSteps: [
      "Protect children from witnessing conflict or violence.",
      "Seek counselling (8335) or family support if children seem fearful or withdrawn.",
    ],
    illustrationType: "story",
    question: "Are children affected when they witness violence between adults at home?",
    options: [
      "Yes—witnessing violence harms children's wellbeing and schooling",
      "No, as long as the child is not touched",
      "Children quickly forget everything",
    ],
    correctIndex: 0,
    explanation: "Children who witness violence experience real emotional and developmental harm.",
  }),
  buildAdultLesson({
    id: "adult-married-17",
    order: 17,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-4",
    moduleTitle: "Module 4: Parenting and children's wellbeing",
    moduleTag: "Parenting",
    title: "17. Raising safe children",
    shortDescription: "Teaching body safety and responding calmly to a disclosure.",
    storyBody:
      "Parents teach children body safety rules early and practice responding calmly if a child ever discloses harm: 'Thank you for telling me. I believe you. It is not your fault.'",
    legalKey:
      "Parenting Key: Calm belief and immediate protective action help children recover and stay safe.",
    actionSteps: [
      "Teach children the underwear rule and their 5-person Circle of Trust.",
      "Respond calmly without anger or blame if a child ever tells you something unsafe.",
    ],
    illustrationType: "boundaries",
    question: "How should a parent respond if a child discloses unsafe touch or abuse?",
    options: [
      "Listen calmly, believe them, reassure them it is not their fault, and protect them",
      "Scold the child for speaking up",
      "Tell them to keep it quiet",
    ],
    correctIndex: 0,
    explanation: "A calm, believing response helps children stay safe and heal.",
  }),
  buildAdultLesson({
    id: "adult-married-18",
    order: 18,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-4",
    moduleTitle: "Module 4: Parenting and children's wellbeing",
    moduleTag: "Parenting",
    title: "18. Parenting without violence",
    shortDescription: "Discipline that teaches without hitting.",
    storyBody:
      "Positive discipline sets clear, consistent rules, uses calm explanations, and models respect—teaching children responsibility without fear, insults, or physical punishment.",
    legalKey:
      "Child Rights Key: Constitution Art. 36 protects children from corporal and degrading harm.",
    actionSteps: [
      "Use calm boundaries, clear routines, and praise for good choices.",
      "Pause and cool down before responding when frustrated.",
    ],
    illustrationType: "peer",
    question: "What does effective, non-violent parenting focus on?",
    options: [
      "Clear rules, calm guidance, and teaching without hitting or humiliation",
      "Beating children when angry",
      "Having no rules at all",
    ],
    correctIndex: 0,
    explanation: "Positive discipline teaches children safely and builds lifelong trust.",
  }),

  // Module 5: Getting help and safety (19-20)
  buildAdultLesson({
    id: "adult-married-19",
    order: 19,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-5",
    moduleTitle: "Module 5: Getting help and safety",
    moduleTag: "Safety & Help",
    title: "19. Safety planning and where to go",
    shortDescription:
      "A safe place, a trusted person, documents, money, children and emergency contacts. Women's associations, police women and children units, health centres, legal aid, courts and shelters.",
    storyBody:
      "A practical safety plan prepares essentials without alerting an abuser: knowing a safe place to go, a trusted neighbor or relative, keeping copies of IDs/birth certificates and emergency money, and saving verified contacts (911, 7711, 8335).",
    legalKey:
      "Safety Key: Use Quick Exit (X / Esc×2) on this app and keep verified local police, shelter, health, and legal-aid contacts.",
    actionSteps: [
      "Identify a safe place, trusted person, and keep key documents/emergency funds ready.",
      "Save 911 (Police), 7711 (EWLA), and 8335 (Mental Health) under safe names if needed.",
    ],
    illustrationType: "support",
    question: "What should a practical household safety plan include?",
    options: [
      "A safe place, trusted person, key documents/money, children's safety, and verified emergency contacts",
      "Waiting until a crisis with no plan",
      "Leaving important contacts unverified",
    ],
    correctIndex: 0,
    explanation: "Planning ahead helps protect you and your children quickly in an emergency.",
  }),
  buildAdultLesson({
    id: "adult-married-20",
    order: 20,
    adultTrackScope: "home-family",
    moduleId: "adult-married-mod-5",
    moduleTitle: "Module 5: Getting help and safety",
    moduleTag: "Safety & Help",
    title: "20. Divorce, custody and your rights",
    shortDescription:
      "Separation, custody, support and property. Support is also given to those who stay and want the violence to stop. The survivor decides, and nobody should be pushed.",
    storyBody:
      "Whether a survivor chooses separation/divorce or chooses to stay while demanding that violence stop, free legal aid and counselling support their rights—to child custody, maintenance, and fair property division. The survivor decides.",
    legalKey:
      "Legal Key: Family courts and EWLA (7711) protect custody, child/spousal support, and marital property rights—always survivor-centered.",
    actionSteps: [
      "Consult EWLA (7711) or regional legal aid before signing any property or custody papers.",
      "Respect the survivor's own pace and decision without pressure.",
    ],
    illustrationType: "rights",
    question: "Who should decide the next step in a domestic abuse situation—staying safely with support or separating?",
    options: [
      "The survivor decides, supported with full information on safety, custody, and rights",
      "Neighbors must force the decision",
      "There is no legal help for custody or property",
    ],
    correctIndex: 0,
    explanation: "Survivor-centered support respects the survivor's choice and protects their legal rights.",
  }),
];
