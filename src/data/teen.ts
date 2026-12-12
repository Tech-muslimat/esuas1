import { AgeGroupProfile, LessonItem } from "@/types/dashboard";
import { ETHIOPIA_HELP_CENTERS } from "./help-centers";

interface TeenLessonSeed {
  id: string;
  order: number;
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

function buildTeenLesson(seed: TeenLessonSeed): LessonItem {
  return {
    id: seed.id,
    order: seed.order,
    moduleId: seed.moduleId,
    moduleTitle: seed.moduleTitle,
    title: seed.title,
    shortDescription: seed.shortDescription,
    moduleTag: seed.moduleTag,
    durationMinutes: 8,
    xpReward: 130,
    rememberTakeaway: seed.legalKey,
    safeActionSteps: seed.actionSteps,
    status: seed.order === 1 ? "current" : "locked",
    progressPercent: seed.order === 1 ? 10 : 0,
    illustrationType: seed.illustrationType,
    offlineReady: true,
    learningObjectives: [seed.shortDescription, seed.legalKey],
    slides: [
      {
        title: "Ethiopian Story",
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

const TEEN_LESSONS: LessonItem[] = [
  // Module 1: Understanding GBV and consent (4)
  buildTeenLesson({
    id: "teen-1",
    order: 1,
    moduleId: "teen-mod-1",
    moduleTitle: "Module 1: Understanding GBV and consent",
    moduleTag: "GBV & Consent",
    title: "1. What GBV is",
    shortDescription:
      "Physical, sexual, emotional, economic and online abuse, affecting girls and boys.",
    storyBody:
      "At a high school club in Adama, students discuss how gender-based violence is not only physical hitting—it also includes sexual harassment, constant humiliation, withholding money or school fees, and online threats against both girls and boys.",
    legalKey:
      "Legal Key: GBV violates fundamental human dignity and safety protections under Ethiopian law for both girls and boys.",
    actionSteps: [
      "Name all 5 forms of abuse: physical, sexual, emotional, economic, and online.",
      "Reach out to a school counsellor, trusted adult, or helpline 936 / 911.",
    ],
    illustrationType: "rights",
    question: "Which of the following is true about gender-based violence (GBV)?",
    options: [
      "It includes physical, sexual, emotional, economic, and online abuse affecting girls and boys",
      "It only means physical hitting",
      "It only affects adults",
    ],
    correctIndex: 0,
    explanation: "GBV takes multiple forms and can affect both girls and boys.",
  }),
  buildTeenLesson({
    id: "teen-2",
    order: 2,
    moduleId: "teen-mod-1",
    moduleTitle: "Module 1: Understanding GBV and consent",
    moduleTag: "GBV & Consent",
    title: "2. Consent",
    shortDescription: "A story about peer pressure at a party. Silence or fear is never a yes.",
    storyBody:
      "At a weekend gathering, Robel's friends pressure Rahel to go into a private room. Rahel freezes and says nothing out of fear. Consent means a free, clear, enthusiastic yes—silence, fear, or pressure is never consent.",
    legalKey:
      "Legal Key: Under Ethiopian law, valid consent must be freely given without fear, coercion, or intimidation.",
    actionSteps: [
      "Always respect 'No', hesitation, or silence as a stop sign.",
      "Stand by friends facing peer pressure and leave unsafe spaces together.",
    ],
    illustrationType: "consent",
    question: "If someone stays silent because they are afraid or pressured, is that consent?",
    options: [
      "No—silence or fear is never a yes",
      "Yes, if they did not say no out loud",
      "Yes, at a party",
    ],
    correctIndex: 0,
    explanation: "Consent is free, clear, and voluntary; silence or fear is never consent.",
  }),
  buildTeenLesson({
    id: "teen-3",
    order: 3,
    moduleId: "teen-mod-1",
    moduleTitle: "Module 1: Understanding GBV and consent",
    moduleTag: "GBV & Consent",
    title: "3. Healthy and unhealthy relationships",
    shortDescription:
      "Red flags in a controlling relationship. Control is abuse even without hitting.",
    storyBody:
      "Bereket checks Mekdes's phone every day, tells her she cannot talk to classmates, and gets angry if she visits her cousin. Even without hitting, controlling who someone sees or texts is emotional abuse.",
    legalKey:
      "Legal Key: Coercion, isolation, and intimidation are forms of abuse, not signs of care or love.",
    actionSteps: [
      "Watch for red flags: phone checking, isolation, jealousy, and threats.",
      "Talk to a trusted adult or friend if someone tries to control your life.",
    ],
    illustrationType: "peer",
    question: "Is constant phone checking and isolating someone from friends a form of abuse?",
    options: [
      "Yes—control and isolation are abuse even without hitting",
      "No, it just shows strong love",
      "Only if it happens in public",
    ],
    correctIndex: 0,
    explanation: "Healthy relationships are built on trust and freedom, never control.",
  }),
  buildTeenLesson({
    id: "teen-4",
    order: 4,
    moduleId: "teen-mod-1",
    moduleTitle: "Module 1: Understanding GBV and consent",
    moduleTag: "GBV & Consent",
    title: "4. Power and gender stereotypes",
    shortDescription: "Myths such as 'Real men don't ask for help.'",
    storyBody:
      "Yonatan is teased when he speaks up about being harassed by an older youth. Harmful myths like 'real men endure silently' or 'girls must obey quietly' protect abusers and silence survivors.",
    legalKey:
      "Legal Key: Everyone—girls and boys—has equal rights to safety, dignity, and support.",
    actionSteps: [
      "Challenge stereotypes that blame survivors or silence boys.",
      "Encourage anyone experiencing harm to speak up safely.",
    ],
    illustrationType: "peer",
    question: "Why is the myth 'Real men don't ask for help' harmful?",
    options: [
      "It shames boys who experience abuse and stops them from getting support",
      "It helps boys stay safe",
      "It is part of Ethiopian law",
    ],
    correctIndex: 0,
    explanation: "Both boys and girls can experience harm and deserve support without shame.",
  }),

  // Module 2: Your rights in Ethiopian law (6)
  buildTeenLesson({
    id: "teen-5",
    order: 5,
    moduleId: "teen-mod-2",
    moduleTitle: "Module 2: Your rights in Ethiopian law",
    moduleTag: "Ethiopian Law",
    title: "5. The Constitution",
    shortDescription: "The rights of women (Art. 35) and children (Art. 36).",
    storyBody:
      "In civics class in Bahir Dar, students read Article 35 and Article 36 of the Ethiopian Constitution. These articles guarantee equal rights for women and protect children from harm, neglect, and exploitative labor.",
    legalKey:
      "Legal Key: FDRE Constitution Art. 35 (Rights of Women) & Art. 36 (Rights of Children) protect dignity, equality, and safety.",
    actionSteps: [
      "Know your constitutional protections under Articles 35 and 36.",
      "Contact school gender offices or EWLA (7711) for rights guidance.",
    ],
    illustrationType: "rights",
    question: "Which articles of the Ethiopian Constitution protect women's and children's rights?",
    options: ["Articles 35 and 36", "Articles 1 and 2", "Only local bylaws"],
    correctIndex: 0,
    explanation: "Article 35 covers rights of women and Article 36 covers rights of children.",
  }),
  buildTeenLesson({
    id: "teen-6",
    order: 6,
    moduleId: "teen-mod-2",
    moduleTitle: "Module 2: Your rights in Ethiopian law",
    moduleTag: "Ethiopian Law",
    title: "6. Marriage and age",
    shortDescription:
      "A girl pushed to marry. The Family Code sets the minimum age at 18 and marriage needs free consent.",
    storyBody:
      "Fifteen-year-old Tigist's relatives plan an early marriage. Tigist speaks to her school principal and a local women's affairs officer, who explain that marriage before 18 is unlawful.",
    legalKey:
      "Legal Key: Revised Family Code sets the minimum marriage age at 18 and requires free, full consent of both spouses.",
    actionSteps: [
      "Remember that no one under 18 can be legally forced into marriage.",
      "Report early or forced marriage pressure to teachers, police (911), or EWLA (7711).",
    ],
    illustrationType: "rights",
    question: "Under Ethiopia's Revised Family Code, what is required for a valid marriage?",
    options: [
      "Both people must be at least 18 and give free, full consent",
      "Only family agreement is needed at age 15",
      "Consent is optional",
    ],
    correctIndex: 0,
    explanation: "The minimum legal age is 18 and both parties must freely consent.",
  }),
  buildTeenLesson({
    id: "teen-7",
    order: 7,
    moduleId: "teen-mod-2",
    moduleTitle: "Module 2: Your rights in Ethiopian law",
    moduleTag: "Ethiopian Law",
    title: "7. Harmful traditional practices",
    shortDescription:
      "Abduction, FGM and forced marriage: why they are crimes and how communities are changing.",
    storyBody:
      "Youth leaders and elders in Afar and Oromia hold community dialogues explaining why FGM, abduction, and forced marriage harm health and education—and why Ethiopian law treats them as crimes.",
    legalKey:
      "Legal Key: The Ethiopian Criminal Code criminalizes FGM, abduction for marriage, and forced or early marriage.",
    actionSteps: [
      "Support community dialogues that protect girls' health and schooling.",
      "Report threats of FGM or abduction to police Women & Child units (911) or 936.",
    ],
    illustrationType: "rights",
    question: "How does Ethiopian law treat FGM, abduction, and forced marriage?",
    options: [
      "They are crimes under the Criminal Code",
      "They are allowed if elders agree",
      "They are private matters with no law",
    ],
    correctIndex: 0,
    explanation: "Harmful traditional practices like FGM and abduction are criminal offenses.",
  }),
  buildTeenLesson({
    id: "teen-8",
    order: 8,
    moduleId: "teen-mod-2",
    moduleTitle: "Module 2: Your rights in Ethiopian law",
    moduleTag: "Ethiopian Law",
    title: "8. Sexual violence law",
    shortDescription:
      "Rape and sexual assault under the Criminal Code. A survivor is never at fault.",
    storyBody:
      "After an assault, Meron worries people will blame her clothes or the time of day. A counsellor at the One-Stop Center reassures her: under the law, only the perpetrator is responsible—a survivor is never at fault.",
    legalKey:
      "Legal Key: Rape and sexual assault are serious crimes under the Ethiopian Criminal Code. Survivors are never at fault.",
    actionSteps: [
      "Seek medical care within 72 hours at a public hospital One-Stop Center.",
      "Never blame yourself or a survivor—report to police or legal aid (7711).",
    ],
    illustrationType: "support",
    question: "When sexual assault happens, who is responsible?",
    options: [
      "Only the perpetrator—a survivor is never at fault",
      "The survivor if they were walking late",
      "Both people equally",
    ],
    correctIndex: 0,
    explanation: "Responsibility always lies with the perpetrator, never the survivor.",
  }),
  buildTeenLesson({
    id: "teen-9",
    order: 9,
    moduleId: "teen-mod-2",
    moduleTitle: "Module 2: Your rights in Ethiopian law",
    moduleTag: "Ethiopian Law",
    title: "9. Domestic violence",
    shortDescription: "Why it is a crime and not a family matter, and what protection exists.",
    storyBody:
      "When neighbors hear shouting and violence in a nearby home, someone says 'don't interfere, it's a family matter.' In Ethiopia, domestic violence is a crime, and survivors can seek protection and help.",
    legalKey:
      "Legal Key: Criminal Code Art. 564 penalizes violence against a marriage partner or family member—it is a crime, not a private matter.",
    actionSteps: [
      "Know that domestic violence is illegal and help is available.",
      "Contact police Women & Child Protection desks (911) or EWLA (7711).",
    ],
    illustrationType: "rights",
    question: "Is domestic violence just a private family matter under Ethiopian law?",
    options: [
      "No—it is a crime (Criminal Code Art. 564) and protection exists",
      "Yes, police cannot help in family homes",
      "Only if there is a broken bone",
    ],
    correctIndex: 0,
    explanation: "Violence at home is a criminal offense and survivors deserve protection.",
  }),
  buildTeenLesson({
    id: "teen-10",
    order: 10,
    moduleId: "teen-mod-2",
    moduleTitle: "Module 2: Your rights in Ethiopian law",
    moduleTag: "Ethiopian Law",
    title: "10. Children's rights",
    shortDescription: "The right to be safe, educated and heard, plus child labour and neglect.",
    storyBody:
      "Fourteen-year-old Samuel is made to drop out of school to haul construction bricks all day. His teacher connects his family to community support so Samuel can return to class safely.",
    legalKey:
      "Legal Key: Constitution Art. 36 protects youth under 18 from hazardous child labour, neglect, and denial of education.",
    actionSteps: [
      "Recognize hazardous child labour and educational neglect.",
      "Call child helpline 936 or speak to a school counsellor for help.",
    ],
    illustrationType: "rights",
    question: "What does Article 36 protect youth under 18 from?",
    options: [
      "Hazardous labour, neglect, and abuse, while protecting education and safety",
      "Going to school",
      "Playing sports with friends",
    ],
    correctIndex: 0,
    explanation: "Children and teens have constitutional rights to safety, education, and care.",
  }),

  // Module 3: School and everyday life (4)
  buildTeenLesson({
    id: "teen-11",
    order: 11,
    moduleId: "teen-mod-3",
    moduleTitle: "Module 3: School and everyday life",
    moduleTag: "School & Daily Life",
    title: "11. Harassment at school",
    shortDescription: "Report to the gender office, a counsellor or the police.",
    storyBody:
      "A student in Hawassa faces unwanted touching and threats near the school staircase. She writes down the dates, brings a trusted friend, and reports it to the school gender office and counsellor.",
    legalKey:
      "Legal Key: Schools must provide safe learning spaces free from sexual or verbal harassment.",
    actionSteps: [
      "Document dates, places, and witnesses safely.",
      "Report to the school gender office, counsellor, or police (911).",
    ],
    illustrationType: "peer",
    question: "Where can you report harassment at school?",
    options: [
      "The school gender office, a counsellor, a trusted teacher, or the police",
      "Nowhere—students must endure it",
      "Only on public social media",
    ],
    correctIndex: 0,
    explanation: "School gender offices, counsellors, and police are formal reporting channels.",
  }),
  buildTeenLesson({
    id: "teen-12",
    order: 12,
    moduleId: "teen-mod-3",
    moduleTitle: "Module 3: School and everyday life",
    moduleTag: "School & Daily Life",
    title: "12. Bullying and group violence",
    shortDescription: "Stand up safely: record, tell and support.",
    storyBody:
      "A group of older students corners a younger boy after school. Bystanders avoid escalating danger by calling a teacher, recording details safely, and walking the student to a safe room.",
    legalKey:
      "Legal Key: Group intimidation and assault are punishable harms; safe bystander action helps protect peers.",
    actionSteps: [
      "Do not join in or escalate violence—stay safe first.",
      "Record facts, tell a trusted adult, and support the targeted student.",
    ],
    illustrationType: "peer",
    question: "What is the safest way to help a classmate facing group bullying?",
    options: [
      "Keep yourself safe, alert a teacher/adult, document details, and support the classmate",
      "Start a bigger fight",
      "Film it to mock them online",
    ],
    correctIndex: 0,
    explanation: "Safe bystander action—record, tell, and support—helps stop bullying.",
  }),
  buildTeenLesson({
    id: "teen-13",
    order: 13,
    moduleId: "teen-mod-3",
    moduleTitle: "Module 3: School and everyday life",
    moduleTag: "School & Daily Life",
    title: "13. Safe travel and work",
    shortDescription: "Domestic work, travel to school, trafficking and false job offers.",
    storyBody:
      "A stranger offers Selamawit a 'high-paying city job' if she travels immediately without telling her parents. Her aunt warns her that false job offers and rushed travel are common trafficking traps.",
    legalKey:
      "Legal Key: Anti-trafficking laws prohibit deceptive recruitment, forced domestic labour, and exploitation of minors.",
    actionSteps: [
      "Verify any job offer with trusted family or local labour offices.",
      "Call the Anti-Trafficking Hotline 8797 (24/7) if suspicious.",
    ],
    illustrationType: "boundaries",
    question: "What is a major warning sign of a trafficking or unsafe work trap?",
    options: [
      "A stranger rushing you to travel for a secret, too-good-to-be-true job offer",
      "A verified school internship with parent and teacher approval",
      "Walking to school in a group",
    ],
    correctIndex: 0,
    explanation: "Deceptive job offers and secrecy are classic trafficking red flags.",
  }),
  buildTeenLesson({
    id: "teen-14",
    order: 14,
    moduleId: "teen-mod-3",
    moduleTitle: "Module 3: School and everyday life",
    moduleTag: "School & Daily Life",
    title: "14. Alcohol, drugs and consent",
    shortDescription: "An intoxicated person cannot consent. Look out for friends.",
    storyBody:
      "At a graduation celebration, someone slips extra alcohol into a friend's drink. Friends notice she is dizzy, stay by her side, refuse to let anyone take her away, and call her older sister to bring her home safely.",
    legalKey:
      "Legal Key: A person who is drunk, drugged, or unconscious cannot legally give consent.",
    actionSteps: [
      "Never leave a friend alone if they are intoxicated or unwell.",
      "Watch your drink and arrange safe transport home with trusted people.",
    ],
    illustrationType: "consent",
    question: "Can an intoxicated or unconscious person give consent?",
    options: [
      "No—an intoxicated person cannot consent",
      "Yes, if they smiled earlier",
      "Yes, if they came to the party",
    ],
    correctIndex: 0,
    explanation: "Consent requires a clear, sober mind. Look out for your friends.",
  }),

  // Module 4: Digital life (2)
  buildTeenLesson({
    id: "teen-15",
    order: 15,
    moduleId: "teen-mod-4",
    moduleTitle: "Module 4: Digital life",
    moduleTag: "Digital Life",
    title: "15. Online abuse and blackmail",
    shortDescription:
      "Private photos shared without consent. Keep evidence, block and report.",
    storyBody:
      "After an argument, an ex-friend threatens to share Hana's private photo unless she obeys him. Hana refuses to pay or comply—she screenshots the threats, blocks the account, and tells her mother and the police.",
    legalKey:
      "Legal Key: Non-consensual photo sharing and online blackmail are crimes under Ethiopia's Computer Crime Proclamation and Criminal Code.",
    actionSteps: [
      "Do not pay or obey a blackmailer—save screenshots as evidence.",
      "Block the account, tell a trusted adult, and report to police cybercrime units.",
    ],
    illustrationType: "cyber",
    question: "If someone threatens to share your private photo unless you obey, what should you do?",
    options: [
      "Save evidence, block them, tell a trusted adult, and report to police",
      "Send more money or photos so they stop",
      "Delete all evidence and stay silent",
    ],
    correctIndex: 0,
    explanation: "Never give in to blackmail. Save evidence, block, and report.",
  }),
  buildTeenLesson({
    id: "teen-16",
    order: 16,
    moduleId: "teen-mod-4",
    moduleTitle: "Module 4: Digital life",
    moduleTag: "Digital Life",
    title: "16. Sharing and privacy",
    shortDescription: "What not to post, privacy settings and takedowns.",
    storyBody:
      "Dawit reviews his social media settings: he switches his profile to private, turns off location tagging near his school, and learns how to request takedowns if someone posts his photo without permission.",
    legalKey:
      "Legal Key: You control your personal image and data; platforms and law enforcement support takedowns of abusive content.",
    actionSteps: [
      "Keep accounts private and avoid posting school uniforms or home locations.",
      "Use platform report/takedown tools if anyone shares your image without consent.",
    ],
    illustrationType: "cyber",
    question: "Which habit best protects your digital privacy?",
    options: [
      "Using private account settings and not sharing home/school locations or private images",
      "Accepting every unknown follower",
      "Sharing your password with friends",
    ],
    correctIndex: 0,
    explanation: "Strong privacy settings and careful sharing reduce online risks.",
  }),

  // Module 5: Getting justice and support (4)
  buildTeenLesson({
    id: "teen-17",
    order: 17,
    moduleId: "teen-mod-5",
    moduleTitle: "Module 5: Getting justice and support",
    moduleTag: "Justice & Support",
    title: "17. How to report",
    shortDescription:
      "Police women and children unit, health centres, and why the medical exam and evidence matter.",
    storyBody:
      "A health worker at Gandhi Memorial One-Stop Center explains that visiting a hospital within 72 hours provides emergency medicine (PEP/EC), emotional support, and an official medical certificate for police and court.",
    legalKey:
      "Legal Key: Public hospital One-Stop Centers and Police Women & Child Protection Units provide confidential care and legal documentation.",
    actionSteps: [
      "Seek medical care at a One-Stop Center as early as possible (ideally within 72 hours).",
      "Call 911 (Police), 936 (Child Helpline), or 7711 (EWLA Legal Aid).",
    ],
    illustrationType: "support",
    question: "Why is going to a health centre or One-Stop Center early so important?",
    options: [
      "It provides urgent medical care and preserves official evidence for justice",
      "It replaces the need for safety",
      "You can only go if you bring money",
    ],
    correctIndex: 0,
    explanation: "Early care protects health and provides medical documentation if you choose to report.",
  }),
  buildTeenLesson({
    id: "teen-18",
    order: 18,
    moduleId: "teen-mod-5",
    moduleTitle: "Module 5: Getting justice and support",
    moduleTag: "Justice & Support",
    title: "18. Going to court",
    shortDescription:
      "Legal aid, prosecutors, women's associations, what a witness does, and protecting identity.",
    storyBody:
      "Before testifying, a young witness meets an EWLA legal aid lawyer who explains the courtroom, how prosecutors present evidence, and how youth survivors can request privacy protections.",
    legalKey:
      "Legal Key: Free legal aid (such as EWLA 7711) and child/victim protection measures help survivors navigate court safely.",
    actionSteps: [
      "Ask for free legal aid through EWLA (7711) or regional justice offices.",
      "Know that youth witnesses can request privacy and support from a trusted person.",
    ],
    illustrationType: "rights",
    question: "Who can provide free legal advice and court support for survivors?",
    options: [
      "Legal aid organizations like EWLA (7711), prosecutors, and women's associations",
      "Only private expensive lawyers",
      "Nobody helps youth in court",
    ],
    correctIndex: 0,
    explanation: "Free legal aid and victim support services exist to protect your rights.",
  }),
  buildTeenLesson({
    id: "teen-19",
    order: 19,
    moduleId: "teen-mod-5",
    moduleTitle: "Module 5: Getting justice and support",
    moduleTag: "Justice & Support",
    title: "19. Supporting a friend",
    shortDescription: "Listen, believe, do not spread the story and help her find help.",
    storyBody:
      "When Sara confides in her best friend Beth about an assault, Beth listens calmly, says 'I believe you and it is not your fault,' keeps it confidential from gossip, and offers to go with her to a counsellor.",
    legalKey:
      "Legal Key: Survivor-centered support means believing, protecting privacy, and letting the survivor choose next steps.",
    actionSteps: [
      "Say 'I believe you. It is not your fault.'",
      "Never spread rumors; help connect them to a trusted adult or helpline.",
    ],
    illustrationType: "peer",
    question: "What is the best first response when a friend discloses abuse?",
    options: [
      "Listen calmly, believe them, protect their privacy, and help them reach support",
      "Tell the whole class",
      "Ask why they didn't fight back",
    ],
    correctIndex: 0,
    explanation: "Listening without blame and protecting privacy helps survivors seek help.",
  }),
  buildTeenLesson({
    id: "teen-20",
    order: 20,
    moduleId: "teen-mod-5",
    moduleTitle: "Module 5: Getting justice and support",
    moduleTag: "Justice & Support",
    title: "20. Be a change-maker",
    shortDescription: "School clubs, peer groups and community voice.",
    storyBody:
      "Students in Mekelle start an 'Respect & Safety' school club. They organize posters on consent, share helpline numbers in local languages, and invite elders and parents to support girls' education.",
    legalKey:
      "Legal Key: Youth leadership in school clubs and peer groups builds safer, violence-free communities.",
    actionSteps: [
      "Join or start a school safety or girls'/boys' empowerment club.",
      "Share verified helpline numbers (911, 936, 7711, 8335) with peers.",
    ],
    illustrationType: "peer",
    question: "How can teens help prevent GBV in their schools and neighborhoods?",
    options: [
      "By joining school clubs, modeling respect, supporting peers, and sharing help resources",
      "By ignoring harassment around them",
      "By blaming survivors",
    ],
    correctIndex: 0,
    explanation: "Peer leadership and shared awareness create lasting community change.",
  }),

  // Extra module: Pornography, media and your safety (9)
  buildTeenLesson({
    id: "teen-extra-1",
    order: 21,
    moduleId: "teen-mod-extra",
    moduleTitle: "Extra Module: Pornography, media and your safety",
    moduleTag: "Media Safety",
    title: "1. What it is and why it is not real life",
    shortDescription:
      "Acted and edited content with unrealistic bodies and no real consent.",
    storyBody:
      "This calm, non-explicit guide explains that pornography is acted, scripted, and edited media—it does not show real relationships, real bodies, or genuine mutual consent.",
    legalKey:
      "Key Takeaway: Pornography is commercial performance, not a model for real human intimacy or respect.",
    actionSteps: [
      "Remember that commercial media is staged and edited.",
      "Learn about healthy relationships from trusted educators and health resources.",
    ],
    illustrationType: "cyber",
    question: "Why does pornography give a false picture of relationships?",
    options: [
      "It is acted and edited without real consent or mutual respect",
      "It is a documentary about real love",
      "Everyone in real life acts that way",
    ],
    correctIndex: 0,
    explanation: "Media is staged for views and does not reflect healthy, consensual relationships.",
  }),
  buildTeenLesson({
    id: "teen-extra-2",
    order: 22,
    moduleId: "teen-mod-extra",
    moduleTitle: "Extra Module: Pornography, media and your safety",
    moduleTag: "Media Safety",
    title: "2. Effects on thinking and relationships",
    shortDescription:
      "Unhealthy ideas about consent, body image and expectations. Real intimacy is about respect, consent and communication.",
    storyBody:
      "Repeatedly watching explicit content can create unrealistic expectations about bodies, pressure partners, and blur consent. Real intimacy is built on respect, clear consent, and honest communication.",
    legalKey:
      "Key Takeaway: Healthy relationships rely on respect, communication, and consent—never pressure.",
    actionSteps: [
      "Notice how media can distort body image and expectations.",
      "Value open communication and mutual respect in friendships and relationships.",
    ],
    illustrationType: "consent",
    question: "What is real intimacy based on?",
    options: [
      "Respect, free consent, and honest communication",
      "Copying scenes from explicit videos",
      "Pressuring someone to feel accepted",
    ],
    correctIndex: 0,
    explanation: "Respect, consent, and communication are the foundation of healthy relationships.",
  }),
  buildTeenLesson({
    id: "teen-extra-3",
    order: 23,
    moduleId: "teen-mod-extra",
    moduleTitle: "Extra Module: Pornography, media and your safety",
    moduleTag: "Media Safety",
    title: "3. If you see it by accident",
    shortDescription:
      "It is not your fault. Close it, do not share, tell a trusted adult, and ask questions without fear.",
    storyBody:
      "Sometimes a pop-up or link in a group chat opens explicit content by accident. You did nothing wrong. Close the tab immediately, do not forward it, and talk to a trusted adult if you feel confused or upset.",
    legalKey:
      "Key Takeaway: Accidental exposure is never your fault—close it, do not share, and ask a trusted adult.",
    actionSteps: [
      "Close the page or leave the chat immediately.",
      "Never forward it; talk to a trusted parent, teacher, or counsellor.",
    ],
    illustrationType: "cyber",
    question: "What should you do if explicit content pops up on your screen by accident?",
    options: [
      "Close it right away, do not share it, and talk to a trusted adult without fear",
      "Forward it to friends",
      "Feel ashamed and hide it even if someone sent it to you",
    ],
    correctIndex: 0,
    explanation: "Closing it and speaking with a trusted adult keeps you safe and informed.",
  }),
  buildTeenLesson({
    id: "teen-extra-4",
    order: 24,
    moduleId: "teen-mod-extra",
    moduleTitle: "Extra Module: Pornography, media and your safety",
    moduleTag: "Media Safety",
    title: "4. When someone shows it to you or pressures you",
    shortDescription: "This can be grooming or abuse. Say no, leave and tell someone.",
    storyBody:
      "If an older youth or adult shows you explicit videos to make you uncomfortable or test your boundaries, that is a warning sign of grooming or abuse. Say no, leave immediately, and tell a trusted adult.",
    legalKey:
      "Legal Key: Exposing minors to explicit content or pressuring them is grooming and abuse under child protection laws.",
    actionSteps: [
      "Say no firmly and move to a safe, public or family space.",
      "Tell a trusted adult, teacher, or call 936 right away.",
    ],
    illustrationType: "boundaries",
    question: "If someone shows you explicit videos and pressures you, what is that a sign of?",
    options: [
      "Potential grooming or abuse—say no, leave, and tell a trusted adult",
      "Normal friendship",
      "Something you must keep secret",
    ],
    correctIndex: 0,
    explanation: "Using explicit media to lower boundaries is a grooming tactic; tell a safe adult.",
  }),
  buildTeenLesson({
    id: "teen-extra-5",
    order: 25,
    moduleId: "teen-mod-extra",
    moduleTitle: "Extra Module: Pornography, media and your safety",
    moduleTag: "Media Safety",
    title: "5. Photos, sexting and the law",
    shortDescription:
      "Sexual images of anyone under 18 are treated as child sexual abuse material. Do not send, forward or keep them.",
    storyBody:
      "Even if someone asks for a private photo 'to prove you trust them,' sharing or forwarding sexual images of anyone under 18 is treated as child sexual abuse material under law. Never take, send, or forward them.",
    legalKey:
      "Legal Key: Computer Crime Proclamation & Criminal Code prohibit producing, possessing, or sharing sexual images of minors (<18).",
    actionSteps: [
      "Never send or forward private or sexual photos of yourself or peers.",
      "Delete/report unsolicited images with a trusted adult's help.",
    ],
    illustrationType: "cyber",
    question: "Why should teens never send, forward, or keep sexual images of anyone under 18?",
    options: [
      "They are illegal under child protection & cybercrime laws and put youth at risk",
      "They are harmless if sent in private chat",
      "Only adults are covered by privacy laws",
    ],
    correctIndex: 0,
    explanation: "Sexual images of minors are treated as child sexual abuse material by law.",
  }),
  buildTeenLesson({
    id: "teen-extra-6",
    order: 26,
    moduleId: "teen-mod-extra",
    moduleTitle: "Extra Module: Pornography, media and your safety",
    moduleTag: "Media Safety",
    title: "6. Sextortion and blackmail",
    shortDescription:
      "Do not pay or obey. Save evidence, block, tell a trusted adult and report to the police cybercrime unit.",
    storyBody:
      "Online scammers often pretend to be a peer, ask for a photo, and then demand money or more images. Do not pay or obey—the blackmailer is the one breaking the law. Save screenshots, block, and report.",
    legalKey:
      "Legal Key: Sextortion and blackmail are serious crimes. The blackmailer is breaking the law, not the target.",
    actionSteps: [
      "Stop all contact and never pay money or send more photos.",
      "Save evidence, tell a trusted adult, and report to police cybercrime unit (911).",
    ],
    illustrationType: "cyber",
    question: "If an online account blackmails you with a photo, who is breaking the law?",
    options: [
      "The blackmailer—save evidence, block, and report with a trusted adult",
      "You, so you must pay them quietly",
      "Nobody, online chats have no laws",
    ],
    correctIndex: 0,
    explanation: "Blackmail and sextortion are crimes; police and trusted adults can help stop it.",
  }),
  buildTeenLesson({
    id: "teen-extra-7",
    order: 27,
    moduleId: "teen-mod-extra",
    moduleTitle: "Extra Module: Pornography, media and your safety",
    moduleTag: "Media Safety",
    title: "7. Porn and abuse",
    shortDescription:
      "Violence shown as normal or sexy is not a model for real relationships.",
    storyBody:
      "Many explicit videos portray anger, humiliation, or force as normal. In real life, violence and disrespect are harmful and illegal. Real care never hurts or degrades anyone.",
    legalKey:
      "Key Takeaway: Violence or coercion is never normal, romantic, or acceptable in real relationships.",
    actionSteps: [
      "Reject media that treats violence or disrespect as normal.",
      "Speak up if friends joke about hurting or coercing others.",
    ],
    illustrationType: "consent",
    question: "What should you remember if a video shows violence or force as normal?",
    options: [
      "It is false and harmful—real relationships are based on safety and respect",
      "It is how adults normally treat each other",
      "It is okay if both people are older",
    ],
    correctIndex: 0,
    explanation: "Violence is never a healthy or legal model for relationships.",
  }),
  buildTeenLesson({
    id: "teen-extra-8",
    order: 28,
    moduleId: "teen-mod-extra",
    moduleTitle: "Extra Module: Pornography, media and your safety",
    moduleTag: "Media Safety",
    title: "8. Habits and getting help",
    shortDescription:
      "Signs it is becoming a problem and practical steps. A counsellor or doctor can help without punishment.",
    storyBody:
      "If someone feels stuck watching explicit content—losing sleep, hiding their phone, or feeling anxious—they are not bad or broken. Practical steps like device-free bedtime and talking to a counsellor or doctor help without punishment.",
    legalKey:
      "Support Key: Counsellors, doctors, and helpline 8335 offer confidential support without shame or punishment.",
    actionSteps: [
      "Keep phones out of bedrooms at night and use content filters.",
      "Reach out to a school counsellor, doctor, or Mental Health Hotline 8335.",
    ],
    illustrationType: "support",
    question: "What happens if you ask a counsellor or doctor for help with an unwanted habit?",
    options: [
      "They can provide practical, confidential support without punishment",
      "You will be expelled from school",
      "Nobody can help with online habits",
    ],
    correctIndex: 0,
    explanation: "Counsellors and doctors support your wellbeing respectfully and privately.",
  }),
  buildTeenLesson({
    id: "teen-extra-9",
    order: 29,
    moduleId: "teen-mod-extra",
    moduleTitle: "Extra Module: Pornography, media and your safety",
    moduleTag: "Media Safety",
    title: "9. Talking to a trusted adult",
    shortDescription:
      "A practice conversation and what to do if the first person does not listen.",
    storyBody:
      "You can start with simple words: 'I saw something online that made me uncomfortable and I need advice.' If the first adult is busy or does not listen, try another trusted adult, school counsellor, or helpline.",
    legalKey:
      "Action Key: Keep reaching out to trusted adults or helplines (936 / 8335) until someone listens and helps.",
    actionSteps: [
      "Practice a calm opening line to ask a trusted adult for advice.",
      "If one adult does not listen, speak to a counsellor, teacher, or helpline.",
    ],
    illustrationType: "support",
    question: "What should you do if the first adult you talk to does not listen?",
    options: [
      "Talk to another trusted adult, school counsellor, or helpline",
      "Give up and never ask again",
      "Keep everything secret",
    ],
    correctIndex: 0,
    explanation: "There are always other trusted adults and counsellors ready to listen.",
  }),
];

export const teenProfileData: AgeGroupProfile = {
  ageGroup: "teen",
  ageRangeLabel: "Ages 11–17",
  displayName: "Youth Learner",
  learnerFirstName: "Learner",
  avatarInitials: "YL",
  level: 4,
  levelTitle: "Boundary Builder",
  xpTotal: 640,
  xpToNextLevel: 800,
  streakDays: 6,
  dailyGoalMinutes: 15,
  dailyCompletedMinutes: 0,
  mascotName: "Selam",
  mascotGreeting: "Welcome back! Ready to learn your rights and stay safe?",
  tutorRoleDescription:
    "Gives calm, non-judgmental guidance on consent, Ethiopian youth rights, digital safety, and where to get confidential help.",
  tutorSamplePrompts: [
    "What does Ethiopian law say about minimum marriage age?",
    "How do I handle online blackmail or leaked photos?",
    "What happens at a hospital One-Stop Center?",
  ],
  lessons: TEEN_LESSONS,
  badges: [
    {
      id: "tb-1",
      title: "Consent & Respect",
      description: "Completed Module 1: Understanding GBV and consent.",
      earned: false,
      iconName: "sparkles",
      xpBonus: 50,
    },
    {
      id: "tb-2",
      title: "Law Literacy",
      description: "Completed Module 2: Your rights in Ethiopian law.",
      earned: false,
      iconName: "shield",
      xpBonus: 100,
    },
    {
      id: "tb-3",
      title: "Safe Campus & Digital",
      description: "Completed Modules 3 & 4.",
      earned: false,
      iconName: "book",
      xpBonus: 120,
    },
    {
      id: "tb-4",
      title: "Change-Maker",
      description: "Completed all 20 core Teen lessons.",
      earned: false,
      iconName: "users",
      xpBonus: 150,
    },
  ],
  communityPosts: [
    {
      id: "tp-1",
      anonymousAuthor: "QuietCedar42",
      avatarColor: "bg-primary",
      category: "Digital Safety",
      content:
        "Turning off location tags and keeping my social profile private gave me real peace of mind.",
      reactions: 24,
      userReacted: false,
      commentCount: 1,
      timestamp: "2h ago",
      moderationStatus: "approved",
      comments: [
        {
          id: "tc-1",
          author: "TealRiver19",
          text: "Same here! Privacy settings are the easiest first step.",
          timestamp: "1h ago",
        },
      ],
    },
  ],
  rightsResources: [
    {
      id: "tr-1",
      title: "Protection of Children & Youth from Harm",
      legalBasis: "Constitution of the Federal Democratic Republic of Ethiopia",
      articleOrProvision: "Article 36 (Rights of Children)",
      lastReviewedDate: "2026-11-20",
      verificationStatus: "Verified Educational Summary",
      summary:
        "Every child and adolescent under 18 has the constitutional right to protection from exploitative practices, neglect, and abuse at school, home, or online.",
      keyProtections: [
        "Right to life, safety, and protection from corporal or degrading harm.",
        "Right to express views freely in matters affecting your wellbeing.",
        "Access to safe education free from harassment.",
      ],
      supportPathway: "Speak with a parent, school counselor, or trusted teacher.",
      category: "Constitutional",
    },
    {
      id: "tr-2",
      title: "Minimum Marriage Age & Voluntary Consent",
      legalBasis: "Revised Family Code of Ethiopia (Proclamation No. 213/2000)",
      articleOrProvision: "Article 7 (Minimum Age — 18 Years)",
      lastReviewedDate: "2026-11-20",
      verificationStatus: "Verified Educational Summary",
      summary:
        "Ethiopian family law sets 18 as the legal minimum age for marriage and prohibits coercion or forced marriage.",
      keyProtections: [
        "No one may force a minor into early marriage.",
        "Marriage requires free and full consent of both adults.",
      ],
      supportPathway: "Contact a trusted school administrator or local women & youth affairs bureau.",
      category: "Family & Youth",
    },
  ],
  events: [
    {
      id: "te-1",
      title: "Youth Digital Safety & Respect Workshop",
      dateLabel: "Dec 12 • 4:00 PM",
      location: "Addis Ababa Youth Center & Offline Packet",
      format: "In-person",
      description:
        "Interactive peer workshop on spotting online manipulation, protecting social accounts, and supporting classmates.",
      rsvped: false,
    },
  ],
  supportResources: [
    {
      id: "ts-1",
      name: "Trusted Adult & School Counselor Check-In",
      role: "Learner-Controlled First Step",
      category: "Child & Youth",
      location: "Home & School",
      description:
        "If you feel unsafe, threatened, or pressured online or offline, reach out to a parent, guardian, school counselor, or trusted teacher whenever you choose.",
      contactLabel: "Speak with a trusted adult in your school or home",
      availability: "In-person / Anytime",
    },
    ...ETHIOPIA_HELP_CENTERS,
  ],
  voluntarySupportRequests: [],
  privateReflections: [],
  notifications: [
    {
      id: "tn-1",
      title: "Lesson 1 Ready",
      description: "Start Module 1: What GBV is.",
      timeAgo: "Just now",
      read: false,
      type: "lesson",
    },
  ],
};
