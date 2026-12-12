import { SupportResource } from "@/types/dashboard";

export const ETHIOPIA_HELP_CENTERS: SupportResource[] = [
  {
    id: "hc-police-991",
    name: "Police Emergency & Women/Child Protection Units",
    role: "Emergency / Law Enforcement",
    category: "Emergency",
    location: "Nationwide (local police stations)",
    description:
      "Immediate emergency response, private reporting desks, and case investigation.",
    contactLabel:
      "991 (Toll-Free)  • Federal: +251 11 551 2744",
    phoneNumbers: ["991", "+251115512744"],
    availability: "24/7 Emergency",
  },
  {
    id: "hc-red-cross-907",
    name: "Ethiopian Red Cross Society",
    role: "Emergency Medical",
    category: "Emergency",
    location: "Nationwide",
    description:
      "24/7 emergency ambulance and first aid transport to medical facilities.",
    contactLabel: "907 (Toll-Free)",
    phoneNumbers: ["907"],
    availability: "24/7",
  },

  {
    id: "hc-ecfa-child",
    name: "ECFA Child Helpline",
    role: "Child & Youth Protection",
    category: "Child & Youth",
    location: "Oromia Region (Adama)",
    description:
      "Free advice, protection support, and referrals for children and families (Mon–Sat).",
    contactLabel: "+251 22 111 7575",
    phoneNumbers: ["+251221117575"],
    availability: "Mon–Sat",
  },
  {
    id: "hc-mental-health-8335",
    name: "National Mental Health Hotline",
    role: "Psychosocial / Counseling",
    category: "Counseling & Health",
    location: "Nationwide",
    description:
      "Free, confidential 24/7 mental health support and crisis counseling.",
    contactLabel: "8335 (Toll-Free, 24/7)",
    phoneNumbers: ["8335"],
    availability: "24/7",
  },
  {
    id: "hc-antitrafficking-8797",
    name: "National Anti-Trafficking & Exploitation Hotline",
    role: "Exploitation & GBV Referral",
    category: "Counseling & Health",
    location: "Nationwide",
    description:
      "Free referrals to legal aid, mental health support, and protection services (Amharic, Afaan Oromoo, Tigrinya, English).",
    contactLabel: "8797 (Toll-Free, 24/7)",
    phoneNumbers: ["8797"],
    availability: "24/7",
  },
  {
    id: "hc-wegen-952",
    name: "Wegen Counseling & Health Talk Line",
    role: "Health & Counseling",
    category: "Counseling & Health",
    location: "Nationwide",
    description: "Confidential counseling and health service referrals.",
    contactLabel: "952 (Toll-Free)",
    phoneNumbers: ["952"],
    availability: "Toll-Free",
  },
  {
    id: "hc-ewla-7711",
    name: "EWLA (Ethiopian Women Lawyers Association)",
    role: "Free Legal Aid & Hotline",
    category: "Legal Aid",
    location: "Addis Ababa (Kirkos) & 8+ Regional Branches",
    description:
      "Free legal advice, court brief drafting, court representation, and mobile legal clinics (Amharic, Afaan Oromoo, Tigrinya).",
    contactLabel: "7711 (Toll-Free Hotline) • +251 11 550 8783",
    phoneNumbers: ["7711", "+251115508783"],
    availability: "Hotline & Regional Branches",
  },


  {
    id: "hc-regional-onestop",
    name: "Regional Hospital One-Stop Centers",
    role: "Hospital One-Stop Centers",
    category: "Hospital One-Stop",
    location:
      "Adama, Hawassa, Bahir Dar, Mekelle, Dire Dawa, Jimma, Dilla, Dubti, Chifra",
    description:
      "Free medical treatment, forensic evidence collection, and psychosocial support under one roof.",
    contactLabel: "Via regional referral hospital emergency intake",
    availability: "Regional Referral Hospitals",
  },

  {
    id: "hc-enws",
    name: "Ethiopian Network of Women Shelters (ENWS)",
    role: "Safe Shelter Network",
    category: "Safe Shelter",
    location: "~16+ safe houses nationwide",
    description:
      "Temporary confidential shelter, rehabilitation, legal follow-up, and reintegration support.",
    contactLabel: "Referral via One-Stop Centers, EWLA, or police",
    availability: "Via Referral",
  },
  {
    id: "hc-agar",
    name: "Agar Ethiopia Charitable Society",
    role: "Shelter & Psychosocial Care",
    category: "Safe Shelter",
    location: "Addis Ababa & regional outreach",
    description:
      "Safe shelter, psychological recovery, and livelihood reintegration for vulnerable women and survivors.",
    contactLabel: "Referral via MoWSA / One-Stop Centers",
    availability: "Via Referral",
  },
  {
    id: "hc-aau-legalaid",
    name: "Addis Ababa University (AAU) Legal Aid Centers",
    role: "Free Legal Aid",
    category: "Legal Aid",
    location: "Addis Ababa (6 Kilo Campus & Lideta Federal High Court)",
    description:
      "Free legal consultation and court document preparation (with similar clinics at regional public universities).",
    contactLabel: "In-person / campus legal aid clinics",
    availability: "Clinic Hours",
  },
  {
    id: "hc-ela",
    name: "Ethiopian Lawyers' Association (ELA)",
    role: "Pro Bono Legal Aid",
    category: "Legal Aid",
    location: "Addis Ababa (Kirkos Sub-City)",
    description: "Pro bono legal representation for low-income individuals.",
    contactLabel: "In-person / referral intake",
    availability: "Office / Referral",
  },
  {
    id: "hc-sebez",
    name: "Sebez Psychological Support Center",
    role: "Trauma & Psychosocial Care",
    category: "Counseling & Health",
    location: "Addis Ababa / Conflict-affected regions",
    description:
      "Free trauma therapy, psychological assessments, and art therapy for sexual and conflict-related violence survivors.",
    contactLabel: "Via sebez.org / partner referrals",
    availability: "Free Therapy & Referrals",
  },


  {
    id: "hc-mowsa",
    name: "Ministry of Women & Social Affairs (MoWSA) / Regional Bureaus",
    role: "Government Coordination",
    category: "Government & Social Services",
    location: "National, Regional, Zonal & Woreda levels",
    description:
      "Case management, social worker support, and coordination of shelter/legal/medical services.",
    contactLabel: "Local Woreda/Kebele Women & Social Affairs offices",
    availability: "Local Government Offices",
  },
];
