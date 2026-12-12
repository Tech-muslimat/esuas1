"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  BarChart3,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  DollarSign,
  Edit3,
  Eye,
  FileText,
  Globe,
  GraduationCap,
  Handshake,
  Home,
  Image as ImageIcon,
  LifeBuoy,
  Lock,
  LogOut,
  MapPin,
  MessageSquare,
  Moon,
  Paperclip,
  Phone,
  PlayCircle,
  Plus,
  Puzzle,
  RotateCcw,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  TrendingUp,
  Upload,
  UserPlus,
  Users,
  Video,
  Wallet,
  Wifi,
  WifiOff,
  X,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { QuickExitButton } from "@/components/landing/QuickExitCover";
import { Switch } from "@/components/ui/switch";
import { LanguageSelector } from "@/components/layout/LanguageSelector";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import { ETHIOPIA_HELP_CENTERS } from "@/data/help-centers";
import { STATIC_CHILD_VIDEOS } from "@/lib/companion-videos";
import {
  AdminChildVideo,
  AdminSupportResource,
  ChildLearningPath,
  SupportedLanguage,
} from "@/types/dashboard";
import {
  AdminAccount,
  AdminAccountStatus,
  AdminRole,
  AdminSession,
  clearAdminSession,
  getAdminAccounts,
  getAdminSession,
  INITIAL_ADMIN_ACCOUNTS,
  saveAdminAccounts,
} from "@/lib/admin-auth";
import logoImg from "@assets/logo.png";

type AdminSection =
  | "overview"
  | "lessons"
  | "child-videos"
  | "collaborations"
  | "finance"
  | "help-support"
  | "admins"
  | "daily-sms"
  | "settings";
type LessonType = "Video" | "Text" | "Image Puzzle";
type PublishStatus = "published" | "draft";
type LessonAgeGroup = "Ages 5–10" | "Ages 11–18" | "Adults 18+";
type LessonTargetGender = "All" | "Male" | "Female";

type FinanceFundingType =
  | "Sponsorship"
  | "Grant"
  | "Revenue Share"
  | "In-Kind Support";
type FinancePaymentStatus = "Paid" | "Partial" | "Pending" | "Overdue";

interface CollaborationFinanceRecord {
  id: string;
  partnerName: string;
  fundingType: FinanceFundingType;
  committedAmount: number;
  paidAmount: number;
  status: FinancePaymentStatus;
  dueDate: string;
  invoiceRef: string;
  notes: string;
  updatedAt: string;
}

const COLLAB_FINANCE_STORAGE_KEY = "eswas_admin_collab_finance_v1";

interface AdminLesson {
  id: string;
  title: string;
  description: string;
  type: LessonType;
  category: string;
  ageGroup: LessonAgeGroup;
  targetGender?: LessonTargetGender;
  thumbnail: string;
  content: string;
  videoUrl?: string;
  videoFileName?: string;
  attachmentUrl?: string;
  attachmentName?: string;
  attachmentType?: string;
  status: PublishStatus;
  updatedAt: string;
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url.trim());
    if (parsed.hostname.includes("youtube.com")) {
      const vid = parsed.searchParams.get("v");
      if (vid) return `https://www.youtube.com/embed/${vid}`;
      if (parsed.pathname.startsWith("/embed/")) return url.trim();
    }
    if (parsed.hostname === "youtu.be") {
      const vid = parsed.pathname.replace("/", "");
      if (vid) return `https://www.youtube.com/embed/${vid}`;
    }
  } catch {
    return null;
  }
  return null;
}

function isPreviewableImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  return (
    trimmed.startsWith("blob:") ||
    trimmed.startsWith("data:image/") ||
    /\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(trimmed)
  );
}

type CollaborationCategory =
  | "Women's Products"
  | "Women's Services"
  | "NGO & Social Impact"
  | "Education"
  | "Other";

interface CollaborationPost {
  id: string;
  organizationName: string;
  logo: string;
  category: CollaborationCategory;
  description: string;
  promotionalImage: string;
  websiteOrContact: string;
  status: PublishStatus;
  updatedAt: string;
}

const LESSON_TYPES: LessonType[] = ["Video", "Text", "Image Puzzle"];
const LESSON_AGE_GROUPS: LessonAgeGroup[] = ["Ages 5–10", "Ages 11–18", "Adults 18+"];
const COLLAB_CATEGORIES: CollaborationCategory[] = [
  "Women's Products",
  "Women's Services",
  "NGO & Social Impact",
  "Education",
  "Other",
];

const SUPPORT_CATEGORIES = [
  "Emergency",
  "Child & Youth",
  "Counseling & Health",
  "Legal Aid",
  "Hospital One-Stop",
  "Community Support",
] as const;

const FINANCE_FUNDING_TYPES: FinanceFundingType[] = [
  "Sponsorship",
  "Grant",
  "Revenue Share",
  "In-Kind Support",
];

const FINANCE_STATUSES: FinancePaymentStatus[] = [
  "Paid",
  "Partial",
  "Pending",
  "Overdue",
];

const INITIAL_COLLAB_FINANCE: CollaborationFinanceRecord[] = [
  {
    id: "fin-1",
    partnerName: "Zema Dignity Pads",
    fundingType: "Sponsorship",
    committedAmount: 250000,
    paidAmount: 250000,
    status: "Paid",
    dueDate: "2026-11-30",
    invoiceRef: "INV-2026-014",
    notes: "Full Q4 school-kit & awareness campaign sponsorship.",
    updatedAt: "2026-12-01",
  },
  {
    id: "fin-2",
    partnerName: "Addis Women's Legal Aid Network",
    fundingType: "Grant",
    committedAmount: 180000,
    paidAmount: 120000,
    status: "Partial",
    dueDate: "2026-12-20",
    invoiceRef: "INV-2026-019",
    notes: "Second tranche upon publication of regional legal literacy modules.",
    updatedAt: "2026-12-03",
  },
  {
    id: "fin-3",
    partnerName: "Biruh Career & Digital Skills Hub",
    fundingType: "Revenue Share",
    committedAmount: 95000,
    paidAmount: 0,
    status: "Pending",
    dueDate: "2026-12-28",
    invoiceRef: "INV-2026-022",
    notes: "Scholarship cohort referral partnership.",
    updatedAt: "2026-12-04",
  },
  {
    id: "fin-4",
    partnerName: "Selam Maternal & Counseling Clinic",
    fundingType: "Sponsorship",
    committedAmount: 75000,
    paidAmount: 25000,
    status: "Overdue",
    dueDate: "2026-12-05",
    invoiceRef: "INV-2026-011",
    notes: "Follow-up sent for remaining clinic referral support balance.",
    updatedAt: "2026-12-06",
  },
];

function formatEtb(amount: number): string {
  return `ETB ${amount.toLocaleString("en-US")}`;
}

const DAILY_SMS_STORAGE_KEY = "eswas_admin_daily_sms_v2";

const ETHIO_TELECOM_REGIONS = [
  "All Ethiopia (Nationwide)",
  "Addis Ababa",
  "Oromia",
  "Amhara",
  "Tigray",
  "Sidama",
  "Somali",
  "Afar",
  "SNNPR / Central",
] as const;

interface DailySmsLog {
  id: string;
  sentAt: string;
  message: string;
  coverage: string;
  carrier: "Ethio Telecom";
  mode: "Manual Broadcast" | "Daily Auto-Schedule";
  status: "Delivered";
}

const DAILY_GBV_SMS_TEMPLATES = [
  {
    title: "Consent & Healthy Boundaries",
    text: "Esuas Daily Tip: Respect & consent matter every day. Everyone has the right to safety and bodily autonomy. Need help? Call 991, 7711 (EWLA), or 936.",
  },
  {
    title: "24/7 Emergency & Legal Helplines",
    text: "Esuas GBV Support: You are not alone. Police 991 | Child Helpline 936 | EWLA Legal Aid 7711 | Mental Health 8335. Free & confidential across Ethiopia.",
  },
  {
    title: "Bystander Safety & Reporting",
    text: "Esuas Awareness: If you witness harassment or abuse, support safely, listen without blame, and connect survivors to trusted local One-Stop Centers or 991.",
  },
  {
    title: "Digital Safety & Privacy",
    text: "Esuas Digital Safety: Never share private photos or passwords under pressure. Block, document, and report online harassment. Support is available at 8797.",
  },
];

const INITIAL_SMS_LOGS: DailySmsLog[] = [
  {
    id: "sms-log-1",
    sentAt: "2026-12-11 08:00",
    message: DAILY_GBV_SMS_TEMPLATES[0].text,
    coverage: "All Ethiopia (Nationwide)",
    carrier: "Ethio Telecom",
    mode: "Daily Auto-Schedule",
    status: "Delivered",
  },
];

const INITIAL_LESSONS: AdminLesson[] = [
  {
    id: "les-1",
    title: "My Body Belongs to Me",
    description:
      "Animated story helping children understand personal boundaries, safe vs. unsafe touch, and who to tell.",
    type: "Video",
    category: "Body Autonomy",
    ageGroup: "Ages 5–10",
    thumbnail: "https://images.eswas.demo/thumbnails/body-autonomy-video.webp",
    content:
      "Video URL: https://media.eswas.demo/videos/level1-body-autonomy.mp4 • Duration: 3m 20s • Includes Amharic, Afaan Oromoo, and Somali narration captions.",
    status: "published",
    updatedAt: "2026-12-01",
  },
  {
    id: "les-2",
    title: "Safe Secrets vs. Unsafe Secrets",
    description:
      "Interactive picture-matching puzzle teaching children how to tell the difference between fun surprises and unsafe secrets.",
    type: "Image Puzzle",
    category: "Safety & Trust",
    ageGroup: "Ages 5–10",
    thumbnail: "https://images.eswas.demo/thumbnails/secrets-puzzle.webp",
    content:
      "Puzzle Grid: 4 matching pairs (Birthday Gift -> Safe, Scary Threat -> Tell a Trusted Adult, Surprise Song -> Safe, Hurtful Secret -> Tell Parent/Teacher).",
    status: "published",
    updatedAt: "2026-12-02",
  },
  {
    id: "les-3",
    title: "Understanding Consent & Healthy Boundaries",
    description:
      "Reading module explaining enthusiastic consent, peer pressure, and digital privacy in Ethiopian schools.",
    type: "Text",
    category: "Consent & Respect",
    ageGroup: "Ages 11–18",
    thumbnail: "https://images.eswas.demo/thumbnails/consent-guide.webp",
    content:
      "Consent is clear, freely given, and reversible at any time. Silence or fear never equals agreement. Includes 3 real-life reflection scenarios and a 3-question check.",
    status: "published",
    updatedAt: "2026-12-03",
  },
  {
    id: "les-4",
    title: "Campus & Workplace Rights Under Ethiopian Law",
    description:
      "Practical summary of constitutional protections, Criminal Code Art. 564, and reporting pathways.",
    type: "Text",
    category: "Rights & Law",
    ageGroup: "Adults 18+",
    thumbnail: "https://images.eswas.demo/thumbnails/ethiopian-law.webp",
    content:
      "Summarizes Articles 35 & 36 of the Ethiopian Constitution, Revised Family Code Art. 7 (minimum marriage age 18), and workplace harassment reporting steps.",
    status: "draft",
    updatedAt: "2026-12-04",
  },
  {
    id: "les-5",
    title: "Bystander Action: Supporting a Friend Safely",
    description:
      "Short scenario video demonstrating calm, non-judgmental ways to support a peer without escalating danger.",
    type: "Video",
    category: "Bystander Intervention",
    ageGroup: "Ages 11–18",
    thumbnail: "https://images.eswas.demo/thumbnails/bystander-video.webp",
    content:
      "Video URL: https://media.eswas.demo/videos/bystander-support.mp4 • Duration: 4m 10s • Covers Direct, Distract, Delegate, and Delay techniques.",
    status: "published",
    updatedAt: "2026-12-04",
  },
];

const INITIAL_COLLABORATIONS: CollaborationPost[] = [
  {
    id: "col-1",
    organizationName: "Zema Dignity Pads",
    logo: "ZD",
    category: "Women's Products",
    description:
      "Locally manufactured reusable menstrual hygiene kits supporting girls' school attendance across rural and urban Ethiopia.",
    promotionalImage: "https://images.eswas.demo/partners/zema-kits.webp",
    websiteOrContact: "https://zemadignity.example.org • partner@zemadignity.example.org",
    status: "published",
    updatedAt: "2026-12-01",
  },
  {
    id: "col-2",
    organizationName: "Addis Women's Legal Aid Network",
    logo: "AW",
    category: "NGO & Social Impact",
    description:
      "Free, confidential legal consultation and family-law orientation for women and girls navigating safety and custody rights.",
    promotionalImage: "https://images.eswas.demo/partners/legal-aid.webp",
    websiteOrContact: "https://addislegalaid.example.org • +251 11 000 0190 (Demo)",
    status: "published",
    updatedAt: "2026-12-02",
  },
  {
    id: "col-3",
    organizationName: "Biruh Career & Digital Skills Hub",
    logo: "BC",
    category: "Education",
    description:
      "Scholarship-supported coding, financial literacy, and entrepreneurship bootcamps designed for young women.",
    promotionalImage: "https://images.eswas.demo/partners/biruh-skills.webp",
    websiteOrContact: "https://biruhhub.example.org • admissions@biruhhub.example.org",
    status: "published",
    updatedAt: "2026-12-03",
  },
  {
    id: "col-4",
    organizationName: "Selam Maternal & Counseling Clinic",
    logo: "SM",
    category: "Women's Services",
    description:
      "Trauma-informed wellness checkups, maternal care, and private counseling referrals led by female clinicians.",
    promotionalImage: "https://images.eswas.demo/partners/selam-clinic.webp",
    websiteOrContact: "https://selamclinic.example.org • care@selamclinic.example.org",
    status: "draft",
    updatedAt: "2026-12-04",
  },
  {
    id: "col-5",
    organizationName: "Enat Cooperative Artisans",
    logo: "EC",
    category: "Other",
    description:
      "Fair-trade weaving and artisan cooperative providing independent income pathways for women-led households.",
    promotionalImage: "https://images.eswas.demo/partners/enat-artisans.webp",
    websiteOrContact: "https://enatcoop.example.org • hello@enatcoop.example.org",
    status: "published",
    updatedAt: "2026-12-05",
  },
];

function LessonTypeIcon({ type }: { type: LessonType }) {
  if (type === "Video") return <Video className="h-3.5 w-3.5" />;
  if (type === "Image Puzzle") return <Puzzle className="h-3.5 w-3.5" />;
  return <FileText className="h-3.5 w-3.5" />;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const {
    adminSupportResources,
    addAdminSupportResource,
    updateAdminSupportResource,
    deleteAdminSupportResource,
    adminChildVideos,
    addAdminChildVideo,
    updateAdminChildVideo,
    deleteAdminChildVideo,
    isDark,
    toggleTheme,
    isOnline,
    toggleOnlineMode,
    clearAllDeviceData,
  } = useSafeSteps();

  const [adminSession, setAdminSessionState] = useState<AdminSession | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [activeSection, setActiveSection] = useState<AdminSection>("overview");
  const [settingsSavedMsg, setSettingsSavedMsg] = useState<string | null>(null);

  // Admin Accounts Management State (Super Admin)
  const [adminAccounts, setAdminAccounts] = useState<AdminAccount[]>(INITIAL_ADMIN_ACCOUNTS);
  const [adminSearch, setAdminSearch] = useState("");
  const [adminFormOpen, setAdminFormOpen] = useState(false);
  const [editingAdminId, setEditingAdminId] = useState<string | null>(null);
  const [deletingAdmin, setDeletingAdmin] = useState<AdminAccount | null>(null);
  const [adminFormError, setAdminFormError] = useState("");
  const [adminForm, setAdminForm] = useState<{
    name: string;
    email: string;
    passcode: string;
    role: AdminRole;
    status: AdminAccountStatus;
  }>({
    name: "",
    email: "",
    passcode: "",
    role: "Admin",
    status: "Active",
  });

  // Daily GBV SMS Broadcast State (Ethio Telecom Nationwide Partnership)
  const [smsLogs, setSmsLogs] = useState<DailySmsLog[]>(INITIAL_SMS_LOGS);
  const [dailyAutoEnabled, setDailyAutoEnabled] = useState(true);
  const [dailySendTime, setDailySendTime] = useState("08:00");
  const [smsTargetRegion, setSmsTargetRegion] = useState<string>("All Ethiopia (Nationwide)");
  const [smsDraft, setSmsDraft] = useState(DAILY_GBV_SMS_TEMPLATES[0].text);
  const [smsFeedback, setSmsFeedback] = useState<string | null>(null);

  useEffect(() => {
    setAdminAccounts(getAdminAccounts());
    try {
      const rawSms = localStorage.getItem(DAILY_SMS_STORAGE_KEY);
      if (rawSms) {
        const parsed = JSON.parse(rawSms) as {
          logs?: DailySmsLog[];
          dailyAutoEnabled?: boolean;
          dailySendTime?: string;
          smsTargetRegion?: string;
        };
        if (Array.isArray(parsed.logs)) setSmsLogs(parsed.logs);
        if (typeof parsed.dailyAutoEnabled === "boolean") {
          setDailyAutoEnabled(parsed.dailyAutoEnabled);
        }
        if (typeof parsed.dailySendTime === "string") setDailySendTime(parsed.dailySendTime);
        if (typeof parsed.smsTargetRegion === "string") setSmsTargetRegion(parsed.smsTargetRegion);
      }
    } catch {
      // Fallback to initial demo SMS state
    }
  }, []);

  const persistSmsState = (next: {
    logs?: DailySmsLog[];
    dailyAutoEnabled?: boolean;
    dailySendTime?: string;
    smsTargetRegion?: string;
  }) => {
    const payload = {
      logs: next.logs ?? smsLogs,
      dailyAutoEnabled: next.dailyAutoEnabled ?? dailyAutoEnabled,
      dailySendTime: next.dailySendTime ?? dailySendTime,
      smsTargetRegion: next.smsTargetRegion ?? smsTargetRegion,
    };
    try {
      localStorage.setItem(DAILY_SMS_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  };

  useEffect(() => {
    const session = getAdminSession();
    if (!session) {
      router.replace("/admin/login");
      return;
    }
    setAdminSessionState(session);
    setAuthChecked(true);
  }, [router]);

  const handleAdminLogout = () => {
    clearAdminSession();
    router.replace("/admin/login");
  };

  // Collaboration Finance State
  const [financeRecords, setFinanceRecords] = useState<CollaborationFinanceRecord[]>(
    INITIAL_COLLAB_FINANCE
  );
  const [financeSearch, setFinanceSearch] = useState("");
  const [financeStatusFilter, setFinanceStatusFilter] = useState<
    "All" | FinancePaymentStatus
  >("All");
  const [financeTypeFilter, setFinanceTypeFilter] = useState<
    "All" | FinanceFundingType
  >("All");
  const [financeFormOpen, setFinanceFormOpen] = useState(false);
  const [editingFinanceId, setEditingFinanceId] = useState<string | null>(null);
  const [deletingFinance, setDeletingFinance] =
    useState<CollaborationFinanceRecord | null>(null);
  const [financeFormError, setFinanceFormError] = useState("");
  const [financeForm, setFinanceForm] = useState<{
    partnerName: string;
    fundingType: FinanceFundingType;
    committedAmount: string;
    paidAmount: string;
    status: FinancePaymentStatus;
    dueDate: string;
    invoiceRef: string;
    notes: string;
  }>({
    partnerName: "",
    fundingType: "Sponsorship",
    committedAmount: "",
    paidAmount: "0",
    status: "Pending",
    dueDate: "2026-12-31",
    invoiceRef: "",
    notes: "",
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(COLLAB_FINANCE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CollaborationFinanceRecord[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setFinanceRecords(parsed);
        }
      }
    } catch {
      // Fallback to initial demo finance records
    }
  }, []);

  const persistFinanceRecords = (next: CollaborationFinanceRecord[]) => {
    setFinanceRecords(next);
    try {
      localStorage.setItem(COLLAB_FINANCE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  // Help & Support Management State
  const [supportSearch, setSupportSearch] = useState("");
  const [supportCategoryFilter, setSupportCategoryFilter] = useState<string>("All");
  const [supportStatusFilter, setSupportStatusFilter] = useState<"All" | PublishStatus>("All");
  const [supportFormOpen, setSupportFormOpen] = useState(false);
  const [editingSupportId, setEditingSupportId] = useState<string | null>(null);
  const [viewingSupport, setViewingSupport] = useState<AdminSupportResource | null>(null);
  const [deletingSupport, setDeletingSupport] = useState<AdminSupportResource | null>(null);
  const [supportFormError, setSupportFormError] = useState("");

  // Child Lumi Videos Management State (replaces AI chat for children)
  const [childVideoFormOpen, setChildVideoFormOpen] = useState(false);
  const [editingChildVideoId, setEditingChildVideoId] = useState<string | null>(null);
  const [childVideoError, setChildVideoError] = useState("");
  const [childVideoSaving, setChildVideoSaving] = useState(false);
  const [childVideoBlob, setChildVideoBlob] = useState<File | null>(null);
  const [childVideoPreviewUrl, setChildVideoPreviewUrl] = useState<string>("");
  const [childVideoForm, setChildVideoForm] = useState<{
    title: string;
    description: string;
    videoUrl: string;
    videoFileName: string;
    targetPath: "all" | ChildLearningPath;
    language: SupportedLanguage | "All";
    status: PublishStatus;
  }>({
    title: "",
    description: "",
    videoUrl: "",
    videoFileName: "",
    targetPath: "all",
    language: "All",
    status: "published",
  });
  const [supportForm, setSupportForm] = useState<{
    name: string;
    role: string;
    category: string;
    location: string;
    description: string;
    contactLabel: string;
    phoneNumbersText: string;
    availability: string;
    status: PublishStatus;
  }>({
    name: "",
    role: "Community Support",
    category: "Community Support",
    location: "Addis Ababa",
    description: "",
    contactLabel: "",
    phoneNumbersText: "",
    availability: "24/7",
    status: "published",
  });

  // Lesson Management State
  const [lessons, setLessons] = useState<AdminLesson[]>(INITIAL_LESSONS);
  const [lessonSearch, setLessonSearch] = useState("");
  const [lessonTypeFilter, setLessonTypeFilter] = useState<"All" | LessonType>("All");
  const [lessonAgeFilter, setLessonAgeFilter] = useState<"All" | LessonAgeGroup>("All");
  const [lessonStatusFilter, setLessonStatusFilter] = useState<"All" | PublishStatus>("All");

  const [lessonFormOpen, setLessonFormOpen] = useState(false);
  const [lessonPreviewMode, setLessonPreviewMode] = useState(false);
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [viewingLesson, setViewingLesson] = useState<AdminLesson | null>(null);
  const [deletingLesson, setDeletingLesson] = useState<AdminLesson | null>(null);
  const [lessonFormError, setLessonFormError] = useState("");
  const [lessonForm, setLessonForm] = useState<{
    title: string;
    description: string;
    type: LessonType;
    category: string;
    ageGroup: LessonAgeGroup;
    targetGender: LessonTargetGender;
    thumbnail: string;
    content: string;
    videoUrl: string;
    videoFileName: string;
    attachmentUrl: string;
    attachmentName: string;
    attachmentType: string;
    status: PublishStatus;
  }>({
    title: "",
    description: "",
    type: "Text",
    category: "Body Autonomy",
    ageGroup: "Ages 5–10",
    targetGender: "All",
    thumbnail: "",
    content: "",
    videoUrl: "",
    videoFileName: "",
    attachmentUrl: "",
    attachmentName: "",
    attachmentType: "",
    status: "draft",
  });

  // Collaborations State
  const [collaborations, setCollaborations] =
    useState<CollaborationPost[]>(INITIAL_COLLABORATIONS);
  const [collabSearch, setCollabSearch] = useState("");
  const [collabCategoryFilter, setCollabCategoryFilter] = useState<
    "All" | CollaborationCategory
  >("All");
  const [collabStatusFilter, setCollabStatusFilter] = useState<"All" | PublishStatus>("All");

  const [collabFormOpen, setCollabFormOpen] = useState(false);
  const [editingCollabId, setEditingCollabId] = useState<string | null>(null);
  const [viewingCollab, setViewingCollab] = useState<CollaborationPost | null>(null);
  const [deletingCollab, setDeletingCollab] = useState<CollaborationPost | null>(null);
  const [collabFormError, setCollabFormError] = useState("");
  const [collabForm, setCollabForm] = useState<{
    organizationName: string;
    logo: string;
    category: CollaborationCategory;
    description: string;
    promotionalImage: string;
    websiteOrContact: string;
    status: PublishStatus;
  }>({
    organizationName: "",
    logo: "",
    category: "Women's Products",
    description: "",
    promotionalImage: "",
    websiteOrContact: "",
    status: "draft",
  });

  const filteredLessons = useMemo(() => {
    const q = lessonSearch.trim().toLowerCase();
    return lessons.filter((l) => {
      if (lessonTypeFilter !== "All" && l.type !== lessonTypeFilter) return false;
      if (lessonAgeFilter !== "All" && l.ageGroup !== lessonAgeFilter) return false;
      if (lessonStatusFilter !== "All" && l.status !== lessonStatusFilter) return false;
      if (!q) return true;
      return (
        l.title.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.category.toLowerCase().includes(q)
      );
    });
  }, [lessons, lessonSearch, lessonTypeFilter, lessonAgeFilter, lessonStatusFilter]);

  const filteredCollaborations = useMemo(() => {
    const q = collabSearch.trim().toLowerCase();
    return collaborations.filter((c) => {
      if (collabCategoryFilter !== "All" && c.category !== collabCategoryFilter) return false;
      if (collabStatusFilter !== "All" && c.status !== collabStatusFilter) return false;
      if (!q) return true;
      return (
        c.organizationName.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    });
  }, [collaborations, collabSearch, collabCategoryFilter, collabStatusFilter]);

  const publishedLessonsCount = lessons.filter((l) => l.status === "published").length;
  const publishedCollabsCount = collaborations.filter((c) => c.status === "published").length;

  // Lesson handlers
  const openCreateLesson = () => {
    setEditingLessonId(null);
    setLessonFormError("");
    setLessonPreviewMode(false);
    setLessonForm({
      title: "",
      description: "",
      type: "Text",
      category: "Body Autonomy",
      ageGroup: "Ages 5–10",
      targetGender: "All",
      thumbnail: "https://images.eswas.demo/thumbnails/new-lesson.webp",
      content: "",
      videoUrl: "",
      videoFileName: "",
      attachmentUrl: "",
      attachmentName: "",
      attachmentType: "",
      status: "draft",
    });
    setLessonFormOpen(true);
  };

  const openEditLesson = (lesson: AdminLesson) => {
    setEditingLessonId(lesson.id);
    setLessonFormError("");
    setLessonPreviewMode(false);
    setLessonForm({
      title: lesson.title,
      description: lesson.description,
      type: lesson.type,
      category: lesson.category,
      ageGroup: lesson.ageGroup,
      targetGender: lesson.targetGender ?? "All",
      thumbnail: lesson.thumbnail,
      content: lesson.content,
      videoUrl: lesson.videoUrl ?? "",
      videoFileName: lesson.videoFileName ?? "",
      attachmentUrl: lesson.attachmentUrl ?? "",
      attachmentName: lesson.attachmentName ?? "",
      attachmentType: lesson.attachmentType ?? "",
      status: lesson.status,
    });
    setLessonFormOpen(true);
  };

  const handleLessonVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setLessonForm((p) => ({
      ...p,
      videoUrl: blobUrl,
      videoFileName: file.name,
    }));
  };

  const handleLessonAttachmentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setLessonForm((p) => ({
      ...p,
      attachmentUrl: blobUrl,
      attachmentName: file.name,
      attachmentType: file.type,
    }));
  };

  const handleLessonThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    setLessonForm((p) => ({
      ...p,
      thumbnail: blobUrl,
    }));
  };

  const handleSaveLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonForm.title.trim() || !lessonForm.description.trim() || !lessonForm.content.trim()) {
      setLessonFormError("Please fill in title, description, and lesson content.");
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    const isChildAge = lessonForm.ageGroup === "Ages 5–10";
    const resolvedType: LessonType =
      !isChildAge && lessonForm.type === "Video" ? "Text" : lessonForm.type;

    const cleanedLessonFields = {
      title: lessonForm.title.trim(),
      description: lessonForm.description.trim(),
      type: resolvedType,
      category: lessonForm.category.trim() || "General",
      ageGroup: lessonForm.ageGroup,
      targetGender: isChildAge ? lessonForm.targetGender : undefined,
      thumbnail: lessonForm.thumbnail.trim() || "Preview thumbnail",
      content: lessonForm.content.trim(),
      videoUrl: isChildAge ? lessonForm.videoUrl.trim() || undefined : undefined,
      videoFileName: isChildAge ? lessonForm.videoFileName.trim() || undefined : undefined,
      attachmentUrl: lessonForm.attachmentUrl.trim() || undefined,
      attachmentName: lessonForm.attachmentName.trim() || undefined,
      attachmentType: lessonForm.attachmentType.trim() || undefined,
      status: lessonForm.status,
      updatedAt: today,
    };

    if (editingLessonId) {
      setLessons((prev) =>
        prev.map((l) =>
          l.id === editingLessonId ? { ...l, ...cleanedLessonFields } : l
        )
      );
    } else {
      const created: AdminLesson = {
        id: `les-${Date.now()}`,
        ...cleanedLessonFields,
      };
      setLessons((prev) => [created, ...prev]);
    }
    setLessonFormOpen(false);
  };

  const toggleLessonPublish = (id: string) => {
    setLessons((prev) =>
      prev.map((l) =>
        l.id === id
          ? { ...l, status: l.status === "published" ? "draft" : "published" }
          : l
      )
    );
  };

  const confirmDeleteLesson = () => {
    if (!deletingLesson) return;
    setLessons((prev) => prev.filter((l) => l.id !== deletingLesson.id));
    setDeletingLesson(null);
  };

  // Collaboration handlers
  const openCreateCollab = () => {
    setEditingCollabId(null);
    setCollabFormError("");
    setCollabForm({
      organizationName: "",
      logo: "",
      category: "Women's Products",
      description: "",
      promotionalImage: "https://images.eswas.demo/partners/partner-promo.webp",
      websiteOrContact: "",
      status: "draft",
    });
    setCollabFormOpen(true);
  };

  const openEditCollab = (post: CollaborationPost) => {
    setEditingCollabId(post.id);
    setCollabFormError("");
    setCollabForm({
      organizationName: post.organizationName,
      logo: post.logo,
      category: post.category,
      description: post.description,
      promotionalImage: post.promotionalImage,
      websiteOrContact: post.websiteOrContact,
      status: post.status,
    });
    setCollabFormOpen(true);
  };

  const handleSaveCollab = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !collabForm.organizationName.trim() ||
      !collabForm.description.trim() ||
      !collabForm.websiteOrContact.trim()
    ) {
      setCollabFormError(
        "Please fill in organization name, product/service description, and website/contact."
      );
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    const derivedLogo =
      collabForm.logo.trim() ||
      collabForm.organizationName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() ?? "")
        .join("");

    if (editingCollabId) {
      setCollaborations((prev) =>
        prev.map((c) =>
          c.id === editingCollabId
            ? {
              ...c,
              organizationName: collabForm.organizationName.trim(),
              logo: derivedLogo,
              category: collabForm.category,
              description: collabForm.description.trim(),
              promotionalImage:
                collabForm.promotionalImage.trim() || "Promotional banner",
              websiteOrContact: collabForm.websiteOrContact.trim(),
              status: collabForm.status,
              updatedAt: today,
            }
            : c
        )
      );
    } else {
      const created: CollaborationPost = {
        id: `col-${Date.now()}`,
        organizationName: collabForm.organizationName.trim(),
        logo: derivedLogo,
        category: collabForm.category,
        description: collabForm.description.trim(),
        promotionalImage:
          collabForm.promotionalImage.trim() || "Promotional banner",
        websiteOrContact: collabForm.websiteOrContact.trim(),
        status: collabForm.status,
        updatedAt: today,
      };
      setCollaborations((prev) => [created, ...prev]);
    }
    setCollabFormOpen(false);
  };

  const toggleCollabPublish = (id: string) => {
    setCollaborations((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "published" ? "draft" : "published" }
          : c
      )
    );
  };

  const confirmDeleteCollab = () => {
    if (!deletingCollab) return;
    setCollaborations((prev) => prev.filter((c) => c.id !== deletingCollab.id));
    setDeletingCollab(null);
  };

  // Help & Support computed + handlers
  const filteredSupportResources = useMemo(() => {
    const q = supportSearch.trim().toLowerCase();
    return adminSupportResources.filter((item) => {
      if (supportCategoryFilter !== "All" && item.category !== supportCategoryFilter) {
        return false;
      }
      if (supportStatusFilter !== "All" && item.status !== supportStatusFilter) {
        return false;
      }
      if (!q) return true;
      return [
        item.name,
        item.role,
        item.category ?? "",
        item.location ?? "",
        item.description,
        item.contactLabel,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [adminSupportResources, supportSearch, supportCategoryFilter, supportStatusFilter]);

  const openCreateSupport = () => {
    setEditingSupportId(null);
    setSupportFormError("");
    setSupportForm({
      name: "",
      role: "Community Support",
      category: "Community Support",
      location: "Addis Ababa",
      description: "",
      contactLabel: "",
      phoneNumbersText: "",
      availability: "24/7",
      status: "published",
    });
    setSupportFormOpen(true);
  };

  const openEditSupport = (item: AdminSupportResource) => {
    setEditingSupportId(item.id);
    setSupportFormError("");
    setSupportForm({
      name: item.name,
      role: item.role,
      category: item.category ?? "Community Support",
      location: item.location ?? "",
      description: item.description,
      contactLabel: item.contactLabel,
      phoneNumbersText: (item.phoneNumbers ?? []).join(", "),
      availability: item.availability,
      status: item.status,
    });
    setSupportFormOpen(true);
  };

  const handleSaveSupport = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !supportForm.name.trim() ||
      !supportForm.description.trim() ||
      !supportForm.contactLabel.trim()
    ) {
      setSupportFormError(
        "Please enter a service name, description, and contact label."
      );
      return;
    }

    const phoneNumbers = supportForm.phoneNumbersText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: supportForm.name.trim(),
      role: supportForm.role.trim() || "Community Support",
      category: supportForm.category.trim() || "Community Support",
      location: supportForm.location.trim() || undefined,
      description: supportForm.description.trim(),
      contactLabel: supportForm.contactLabel.trim(),
      phoneNumbers: phoneNumbers.length > 0 ? phoneNumbers : undefined,
      availability: supportForm.availability.trim() || "Available",
      status: supportForm.status,
    };

    if (editingSupportId) {
      updateAdminSupportResource(editingSupportId, payload);
    } else {
      addAdminSupportResource(payload);
    }
    setSupportFormOpen(false);
  };

  const toggleSupportPublish = (item: AdminSupportResource) => {
    updateAdminSupportResource(item.id, {
      status: item.status === "published" ? "draft" : "published",
    });
  };

  const confirmDeleteSupport = () => {
    if (!deletingSupport) return;
    deleteAdminSupportResource(deletingSupport.id);
    setDeletingSupport(null);
  };

  const resetChildVideoPreview = (nextPreview = "") => {
    if (childVideoPreviewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(childVideoPreviewUrl);
    }
    setChildVideoPreviewUrl(nextPreview);
  };

  const openCreateChildVideo = () => {
    setEditingChildVideoId(null);
    setChildVideoError("");
    setChildVideoBlob(null);
    resetChildVideoPreview("");
    setChildVideoForm({
      title: "",
      description: "",
      videoUrl: "",
      videoFileName: "",
      targetPath: "all",
      language: "All",
      status: "published",
    });
    setChildVideoFormOpen(true);
  };

  const openEditChildVideo = (video: AdminChildVideo) => {
    setEditingChildVideoId(video.id);
    setChildVideoError("");
    setChildVideoBlob(null);
    resetChildVideoPreview(video.videoUrl);
    setChildVideoForm({
      title: video.title,
      description: video.description,
      videoUrl: video.videoUrl,
      videoFileName: video.videoFileName ?? "",
      targetPath: video.targetPath,
      language: video.language,
      status: video.status,
    });
    setChildVideoFormOpen(true);
  };

  const handleChildLumiVideoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preview = URL.createObjectURL(file);
    setChildVideoBlob(file);
    resetChildVideoPreview(preview);
    setChildVideoForm((prev) => ({
      ...prev,
      videoUrl: "",
      videoFileName: file.name,
    }));
  };

  const handleSaveChildVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    setChildVideoError("");
    const title = childVideoForm.title.trim();
    const description = childVideoForm.description.trim();
    const url = childVideoForm.videoUrl.trim();
    const existingItem = editingChildVideoId
      ? adminChildVideos.find((v) => v.id === editingChildVideoId)
      : undefined;

    if (!title || !description) {
      setChildVideoError("Please enter both a video title and description.");
      return;
    }
    if (!childVideoBlob && !url && !existingItem?.hasUploadedFile) {
      setChildVideoError("Please upload a video file or paste a valid video URL.");
      return;
    }

    setChildVideoSaving(true);
    try {
      const payload: Omit<AdminChildVideo, "id" | "updatedAt"> = {
        title,
        description,
        videoUrl: url,
        videoFileName: childVideoForm.videoFileName.trim() || undefined,
        hasUploadedFile: childVideoBlob
          ? true
          : url
            ? false
            : Boolean(existingItem?.hasUploadedFile),
        targetPath: childVideoForm.targetPath,
        language: childVideoForm.language,
        status: childVideoForm.status,
      };
      if (editingChildVideoId) {
        await updateAdminChildVideo(editingChildVideoId, payload, childVideoBlob);
      } else {
        await addAdminChildVideo(payload, childVideoBlob);
      }
      resetChildVideoPreview("");
      setChildVideoBlob(null);
      setChildVideoFormOpen(false);
    } finally {
      setChildVideoSaving(false);
    }
  };

  // Collaboration Finance computed + handlers
  const filteredFinanceRecords = useMemo(() => {
    const q = financeSearch.trim().toLowerCase();
    return financeRecords.filter((rec) => {
      if (financeStatusFilter !== "All" && rec.status !== financeStatusFilter) {
        return false;
      }
      if (financeTypeFilter !== "All" && rec.fundingType !== financeTypeFilter) {
        return false;
      }
      if (!q) return true;
      return [rec.partnerName, rec.invoiceRef, rec.notes, rec.fundingType]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [financeRecords, financeSearch, financeStatusFilter, financeTypeFilter]);

  const financeSummary = useMemo(() => {
    const totalCommitted = financeRecords.reduce((sum, r) => sum + r.committedAmount, 0);
    const totalPaid = financeRecords.reduce((sum, r) => sum + r.paidAmount, 0);
    const totalPending = Math.max(0, totalCommitted - totalPaid);
    const overdueCount = financeRecords.filter((r) => r.status === "Overdue").length;
    return { totalCommitted, totalPaid, totalPending, overdueCount };
  }, [financeRecords]);

  const openCreateFinance = () => {
    setEditingFinanceId(null);
    setFinanceFormError("");
    setFinanceForm({
      partnerName: collaborations[0]?.organizationName ?? "",
      fundingType: "Sponsorship",
      committedAmount: "",
      paidAmount: "0",
      status: "Pending",
      dueDate: "2026-12-31",
      invoiceRef: `INV-2026-${String(financeRecords.length + 25).padStart(3, "0")}`,
      notes: "",
    });
    setFinanceFormOpen(true);
  };

  const openEditFinance = (rec: CollaborationFinanceRecord) => {
    setEditingFinanceId(rec.id);
    setFinanceFormError("");
    setFinanceForm({
      partnerName: rec.partnerName,
      fundingType: rec.fundingType,
      committedAmount: String(rec.committedAmount),
      paidAmount: String(rec.paidAmount),
      status: rec.status,
      dueDate: rec.dueDate,
      invoiceRef: rec.invoiceRef,
      notes: rec.notes,
    });
    setFinanceFormOpen(true);
  };

  const handleSaveFinance = (e: React.FormEvent) => {
    e.preventDefault();
    const committed = Number(financeForm.committedAmount);
    const paid = Number(financeForm.paidAmount || 0);
    if (!financeForm.partnerName.trim() || Number.isNaN(committed) || committed <= 0) {
      setFinanceFormError("Please enter a partner name and a valid committed amount.");
      return;
    }
    if (Number.isNaN(paid) || paid < 0) {
      setFinanceFormError("Paid amount must be 0 or greater.");
      return;
    }

    const today = new Date().toISOString().slice(0, 10);
    const derivedStatus: FinancePaymentStatus =
      paid >= committed
        ? "Paid"
        : financeForm.status === "Paid" && paid < committed
          ? "Partial"
          : financeForm.status;

    if (editingFinanceId) {
      persistFinanceRecords(
        financeRecords.map((rec) =>
          rec.id === editingFinanceId
            ? {
              ...rec,
              partnerName: financeForm.partnerName.trim(),
              fundingType: financeForm.fundingType,
              committedAmount: committed,
              paidAmount: paid,
              status: derivedStatus,
              dueDate: financeForm.dueDate || today,
              invoiceRef: financeForm.invoiceRef.trim() || rec.invoiceRef,
              notes: financeForm.notes.trim(),
              updatedAt: today,
            }
            : rec
        )
      );
    } else {
      const created: CollaborationFinanceRecord = {
        id: `fin-${Date.now()}`,
        partnerName: financeForm.partnerName.trim(),
        fundingType: financeForm.fundingType,
        committedAmount: committed,
        paidAmount: paid,
        status: derivedStatus,
        dueDate: financeForm.dueDate || today,
        invoiceRef:
          financeForm.invoiceRef.trim() ||
          `INV-2026-${String(Date.now()).slice(-3)}`,
        notes: financeForm.notes.trim(),
        updatedAt: today,
      };
      persistFinanceRecords([created, ...financeRecords]);
    }
    setFinanceFormOpen(false);
  };

  const markFinanceFullyPaid = (rec: CollaborationFinanceRecord) => {
    const today = new Date().toISOString().slice(0, 10);
    persistFinanceRecords(
      financeRecords.map((item) =>
        item.id === rec.id
          ? {
            ...item,
            paidAmount: item.committedAmount,
            status: "Paid",
            updatedAt: today,
          }
          : item
      )
    );
  };

  const confirmDeleteFinance = () => {
    if (!deletingFinance) return;
    persistFinanceRecords(financeRecords.filter((r) => r.id !== deletingFinance.id));
    setDeletingFinance(null);
  };

  // Student & Course Analytics for Admin Dashboard
  const studentAnalytics = useMemo(() => {
    const childRegistered = 0;
    const teenRegistered = 0;
    const adultRegistered = 0;

    const tracks = [
      {
        id: "child",
        label: "Little Learners (Ages 5–10)",
        enrolled: 420 + childRegistered,
        activeThisWeek: 318 + childRegistered,
        completedCourse: 274,
        completionRate: 65,
      },
      {
        id: "teen",
        label: "Teens & Youth (Ages 11–18)",
        enrolled: 560 + teenRegistered,
        activeThisWeek: 432 + teenRegistered,
        completedCourse: 398,
        completionRate: 71,
      },
      {
        id: "adult",
        label: "Adults (18+ Campus & Home)",
        enrolled: 385 + adultRegistered,
        activeThisWeek: 294 + adultRegistered,
        completedCourse: 301,
        completionRate: 78,
      },
    ];

    const totalStudents = tracks.reduce((sum, t) => sum + t.enrolled, 0);
    const totalActiveThisWeek = tracks.reduce((sum, t) => sum + t.activeThisWeek, 0);
    const avgCompletionRate = Math.round(
      tracks.reduce((sum, t) => sum + t.completionRate, 0) / tracks.length
    );

    const courseRows = lessons.map((lesson, idx) => {
      const baseEnrolled =
        lesson.ageGroup === "Ages 5–10"
          ? 210
          : lesson.ageGroup === "Ages 11–18"
            ? 280
            : 195;
      const enrolled =
        lesson.status === "draft"
          ? 0
          : baseEnrolled + ((idx * 37) % 140) + childRegistered + teenRegistered + adultRegistered;
      const completionRate =
        lesson.status === "draft" ? 0 : Math.min(92, 62 + ((idx * 9) % 28));
      const activeLearners =
        lesson.status === "draft" ? 0 : Math.round(enrolled * 0.74);

      return {
        id: lesson.id,
        title: lesson.title,
        ageGroup: lesson.ageGroup,
        type: lesson.type,
        status: lesson.status,
        enrolled,
        activeLearners,
        completionRate,
      };
    });

    return {
      tracks,
      totalStudents,
      totalActiveThisWeek,
      avgCompletionRate,
      courseRows,
    };
  }, [lessons]);

  // Admin Management Handlers
  const filteredAdmins = useMemo(() => {
    const q = adminSearch.trim().toLowerCase();
    if (!q) return adminAccounts;
    return adminAccounts.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.role.toLowerCase().includes(q)
    );
  }, [adminAccounts, adminSearch]);

  const openCreateAdmin = () => {
    setEditingAdminId(null);
    setAdminFormError("");
    setAdminForm({
      name: "",
      email: "",
      passcode: "",
      role: "Admin",
      status: "Active",
    });
    setAdminFormOpen(true);
  };

  const openEditAdmin = (acc: AdminAccount) => {
    setEditingAdminId(acc.id);
    setAdminFormError("");
    setAdminForm({
      name: acc.name,
      email: acc.email,
      passcode: acc.passcode,
      role: acc.role,
      status: acc.status,
    });
    setAdminFormOpen(true);
  };

  const handleSaveAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminForm.name.trim() || !adminForm.email.trim() || !adminForm.passcode.trim()) {
      setAdminFormError("Please enter full name, email/username, and passcode.");
      return;
    }
    const normalizedEmail = adminForm.email.trim().toLowerCase();
    const duplicate = adminAccounts.some(
      (a) => a.email.trim().toLowerCase() === normalizedEmail && a.id !== editingAdminId
    );
    if (duplicate) {
      setAdminFormError("An admin with this email already exists.");
      return;
    }

    if (editingAdminId) {
      const next = adminAccounts.map((a) =>
        a.id === editingAdminId
          ? {
            ...a,
            name: adminForm.name.trim(),
            email: adminForm.email.trim(),
            passcode: adminForm.passcode.trim(),
            role: a.isPrimary ? "Super Admin" : adminForm.role,
            status: a.isPrimary ? "Active" : adminForm.status,
          }
          : a
      );
      setAdminAccounts(next);
      saveAdminAccounts(next);
    } else {
      const created: AdminAccount = {
        id: `adm-${Date.now()}`,
        name: adminForm.name.trim(),
        email: adminForm.email.trim(),
        passcode: adminForm.passcode.trim(),
        role: adminForm.role,
        status: adminForm.status,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      const next = [created, ...adminAccounts];
      setAdminAccounts(next);
      saveAdminAccounts(next);
    }
    setAdminFormOpen(false);
  };

  const toggleAdminStatus = (acc: AdminAccount) => {
    if (acc.isPrimary) return;
    const next = adminAccounts.map((a) =>
      a.id === acc.id
        ? {
          ...a,
          status: (a.status === "Active" ? "Suspended" : "Active") as AdminAccountStatus,
        }
        : a
    );
    setAdminAccounts(next);
    saveAdminAccounts(next);
  };

  const confirmDeleteAdmin = () => {
    if (!deletingAdmin || deletingAdmin.isPrimary) return;
    const next = adminAccounts.filter((a) => a.id !== deletingAdmin.id);
    setAdminAccounts(next);
    saveAdminAccounts(next);
    setDeletingAdmin(null);
  };

  // Daily GBV SMS Handlers (Ethio Telecom Nationwide)
  const handleSendDailySms = (e: React.FormEvent) => {
    e.preventDefault();
    if (!smsDraft.trim()) {
      setSmsFeedback("Please enter a GBV awareness SMS message before sending.");
      return;
    }
    const now = new Date();
    const formattedTime = `${now.toISOString().slice(0, 10)} ${now
      .toTimeString()
      .slice(0, 5)}`;
    const newLog: DailySmsLog = {
      id: `sms-log-${Date.now()}`,
      sentAt: formattedTime,
      message: smsDraft.trim(),
      coverage: smsTargetRegion,
      carrier: "Ethio Telecom",
      mode: "Manual Broadcast",
      status: "Delivered",
    };
    const nextLogs = [newLog, ...smsLogs];
    setSmsLogs(nextLogs);
    persistSmsState({ logs: nextLogs });
    setSmsFeedback(
      `Daily GBV SMS broadcast dispatched via Ethio Telecom to ${smsTargetRegion}.`
    );
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4 text-sm text-muted-foreground">
        Verifying administrator session...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#faf6fb] dark:bg-background text-foreground">
      {/* Executive Admin Sidebar (Desktop) */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between bg-white dark:bg-card text-foreground border-r border-border/80 sticky top-0 h-screen shadow-[2px_0_16px_rgba(0,0,0,0.03)]">
        <div className="flex flex-col min-h-0 flex-1">
          <div className="flex items-center gap-3 px-4 py-5 border-b border-border/70">
            <div className="rounded-xl p-0.5 bg-primary/10 shadow-xs">
              <Image
                src={logoImg}
                alt="እሷስ logo"
                className="h-9 w-9 shrink-0 rounded-[10px] object-cover bg-white"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display text-base font-bold tracking-tight text-foreground truncate">
                እሷስ Admin
              </p>
              <p className="text-[11px] font-semibold text-primary truncate">
                {adminSession?.role ?? "Super Admin"}
              </p>
            </div>
          </div>

          <nav className="space-y-5 p-3.5 overflow-y-auto" aria-label="Admin sections">
            <div className="space-y-1">
              <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70">
                Overview
              </p>
              <button
                type="button"
                onClick={() => setActiveSection("overview")}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${activeSection === "overview"
                  ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                  : "text-muted-foreground font-medium hover:bg-muted hover:text-foreground"
                  }`}
              >
                <BarChart3 className="h-4 w-4 shrink-0" />
                <span className="truncate">Dashboard</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSection("lessons")}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${activeSection === "lessons"
                  ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                  : "text-muted-foreground font-medium hover:bg-muted hover:text-foreground"
                  }`}
              >
                <BookOpen className="h-4 w-4 shrink-0" />
                <span className="truncate">Lessons</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSection("child-videos")}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${activeSection === "child-videos"
                  ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                  : "text-muted-foreground font-medium hover:bg-muted hover:text-foreground"
                  }`}
              >
                <Video className="h-4 w-4 shrink-0" />
                <span className="truncate">Lumi Videos</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSection("collaborations")}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${activeSection === "collaborations"
                  ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                  : "text-muted-foreground font-medium hover:bg-muted hover:text-foreground"
                  }`}
              >
                <Handshake className="h-4 w-4 shrink-0" />
                <span className="truncate">Collaborations</span>
              </button>
            </div>

            <div className="space-y-1">
              <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70">
                Operations
              </p>
              <button
                type="button"
                onClick={() => setActiveSection("finance")}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${activeSection === "finance"
                  ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                  : "text-muted-foreground font-medium hover:bg-muted hover:text-foreground"
                  }`}
              >
                <Wallet className="h-4 w-4 shrink-0" />
                <span className="truncate">Finance</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSection("help-support")}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${activeSection === "help-support"
                  ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                  : "text-muted-foreground font-medium hover:bg-muted hover:text-foreground"
                  }`}
              >
                <LifeBuoy className="h-4 w-4 shrink-0" />
                <span className="truncate">Help &amp; Support</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSection("daily-sms")}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${activeSection === "daily-sms"
                  ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                  : "text-muted-foreground font-medium hover:bg-muted hover:text-foreground"
                  }`}
              >
                <MessageSquare className="h-4 w-4 shrink-0" />
                <span className="truncate">Daily GBV SMS</span>
              </button>
            </div>

            <div className="space-y-1">
              <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70">
                Access
              </p>
              <button
                type="button"
                onClick={() => setActiveSection("admins")}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${activeSection === "admins"
                  ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                  : "text-muted-foreground font-medium hover:bg-muted hover:text-foreground"
                  }`}
              >
                <UserPlus className="h-4 w-4 shrink-0" />
                <span className="truncate">Manage Admins</span>
              </button>
            </div>
          </nav>
        </div>

        <div className="border-t border-border/70 p-3.5 space-y-1.5">
          <div className="flex items-center gap-2.5 rounded-xl bg-muted/50 border border-border/60 px-2.5 py-2 mb-1">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-bold">
              {(adminSession?.name ?? "SA").slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-foreground truncate">
                {adminSession?.name ?? "Super Admin"}
              </p>
              <p className="text-[10px] text-muted-foreground truncate">{adminSession?.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveSection("settings")}
            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${activeSection === "settings"
              ? "bg-primary text-primary-foreground font-semibold shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
          >
            <Settings className="h-4 w-4 shrink-0" />
            <span>Settings</span>
          </button>
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <Home className="h-4 w-4 shrink-0" />
            <span>Home Page</span>
          </Link>
          <button
            type="button"
            onClick={handleAdminLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-destructive hover:bg-destructive/10 transition-colors"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Compact Admin Top Bar */}
        <header className="sticky top-0 z-20 border-b border-border/60 bg-card/85 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8 max-w-6xl mx-auto">
            <div className="flex items-center gap-2.5 lg:hidden">
              <Image
                src={logoImg}
                alt="እሷስ logo"
                className="h-8 w-8 shrink-0 rounded-lg object-cover shadow-sm"
              />
              <span className="font-display text-base font-bold">እሷስ Admin</span>
            </div>
            <div className="hidden lg:flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>{adminSession?.role ?? "Super Admin"}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleAdminLogout}
                className="inline-flex lg:hidden items-center gap-1 rounded-xl border border-destructive/30 bg-card px-2.5 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </button>
              <QuickExitButton compact />
            </div>
          </div>

          {/* Mobile Horizontal Section Nav */}
          <div className="flex lg:hidden items-center gap-1.5 overflow-x-auto px-4 pb-2.5 no-scrollbar">
            {(
              [
                { id: "overview", label: "Dashboard", icon: BarChart3 },
                { id: "lessons", label: "Lessons", icon: BookOpen },
                { id: "child-videos", label: "Lumi Videos", icon: Video },
                { id: "collaborations", label: "Partners", icon: Handshake },
                { id: "finance", label: "Finance", icon: Wallet },
                { id: "help-support", label: "Support", icon: LifeBuoy },
                { id: "daily-sms", label: "Daily SMS", icon: MessageSquare },
                { id: "admins", label: "Admins", icon: UserPlus },
                { id: "settings", label: "Settings", icon: Settings },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${active
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-6xl w-full mx-auto space-y-6 pb-12">
          {/* Dynamic Section Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-1">
            <h2 className="font-display text-2xl sm:text-[1.7rem] font-extrabold tracking-tight">
              {activeSection === "overview" && "Dashboard Overview"}
              {activeSection === "lessons" && "Lesson Management"}
              {activeSection === "collaborations" && "Collaborations"}
              {activeSection === "finance" && "Collaboration Finance"}
              {activeSection === "help-support" && "Help & Support"}
              {activeSection === "daily-sms" && "Daily GBV SMS"}
              {activeSection === "admins" && "Manage Admins"}
              {activeSection === "settings" && "Settings"}
            </h2>
          </div>

          {/* SECTION 0: ADMIN OVERVIEW DASHBOARD */}
          {activeSection === "overview" && (
            <div className="space-y-6">
              {/* Overview Metric Cards */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card className="transition-shadow hover:shadow-md">
                  <CardContent className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Enrolled Students</p>
                      <p className="font-display text-2xl font-bold mt-1">
                        {studentAnalytics.totalStudents.toLocaleString()}
                      </p>
                      <p className="text-[11px] font-medium text-secondary mt-0.5">
                        {studentAnalytics.totalActiveThisWeek.toLocaleString()} active this week
                      </p>
                    </div>
                    <div className="rounded-2xl bg-primary/10 p-3 text-primary shrink-0">
                      <Users className="h-5 w-5" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="transition-shadow hover:shadow-md">
                  <CardContent className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Published Courses</p>
                      <p className="font-display text-2xl font-bold mt-1">
                        {publishedLessonsCount} / {lessons.length}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        Avg completion {studentAnalytics.avgCompletionRate}%
                      </p>
                    </div>
                    <div className="rounded-2xl bg-secondary/10 p-3 text-secondary shrink-0">
                      <BookOpen className="h-5 w-5" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="transition-shadow hover:shadow-md">
                  <CardContent className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Collaboration Received</p>
                      <p className="font-display text-2xl font-bold mt-1">
                        {formatEtb(financeSummary.totalPaid)}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        of {formatEtb(financeSummary.totalCommitted)} committed
                      </p>
                    </div>
                    <div className="rounded-2xl bg-primary/10 p-3 text-primary shrink-0">
                      <Wallet className="h-5 w-5" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="transition-shadow hover:shadow-md">
                  <CardContent className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Active Partners &amp; Support</p>
                      <p className="font-display text-2xl font-bold mt-1">
                        {publishedCollabsCount} / {adminSupportResources.filter((r) => r.status === "published").length + ETHIOPIA_HELP_CENTERS.length}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        Partners • Help Directory
                      </p>
                    </div>
                    <div className="rounded-2xl bg-secondary/10 p-3 text-secondary shrink-0">
                      <Sparkles className="h-5 w-5" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Students by Age Track */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <GraduationCap className="h-5 w-5 text-primary" />
                        Student Enrollment by Learning Track
                      </CardTitle>
                      <CardDescription>
                        Aggregate platform course cohorts (no local child accounts or personal profiles stored).
                      </CardDescription>
                    </div>
                    <Badge variant="secondary">
                      <TrendingUp className="h-3.5 w-3.5" />
                      {studentAnalytics.avgCompletionRate}% Avg Completion
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-3">
                  {studentAnalytics.tracks.map((track) => (
                    <div
                      key={track.id}
                      className="rounded-2xl border border-border/70 bg-gradient-to-br from-card to-muted/30 p-4 space-y-3 shadow-xs hover:shadow-sm transition-shadow"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display font-bold text-sm">{track.label}</p>
                        <Badge variant="outline" className="tabular-nums">
                          {track.completionRate}%
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <p className="text-muted-foreground">Enrolled</p>
                          <p className="font-bold text-base tabular-nums">{track.enrolled}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Active</p>
                          <p className="font-bold text-base text-secondary tabular-nums">
                            {track.activeThisWeek}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Completed</p>
                          <p className="font-bold text-base tabular-nums">{track.completedCourse}</p>
                        </div>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary transition-all"
                          style={{ width: `${track.completionRate}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Per-Course Student Breakdown */}
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Award className="h-5 w-5 text-secondary" />
                        Students per Course &amp; Completion
                      </CardTitle>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setActiveSection("lessons")}
                    >
                      Manage Courses
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto rounded-xl border border-border/70">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-muted/40">
                        <tr className="border-b border-border text-muted-foreground">
                          <th className="py-2.5 px-4 font-semibold">Course / Lesson</th>
                          <th className="py-2.5 px-3 font-semibold">Age Group</th>
                          <th className="py-2.5 px-3 font-semibold">Enrolled</th>
                          <th className="py-2.5 px-3 font-semibold">Active</th>
                          <th className="py-2.5 px-3 font-semibold">Completion</th>
                          <th className="py-2.5 px-4 font-semibold text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {studentAnalytics.courseRows.map((row) => (
                          <tr key={row.id} className="hover:bg-muted/30">
                            <td className="py-3 pr-4 font-medium">{row.title}</td>
                            <td className="py-3 px-3 text-muted-foreground">{row.ageGroup}</td>
                            <td className="py-3 px-3 font-semibold">{row.enrolled}</td>
                            <td className="py-3 px-3 text-secondary font-medium">
                              {row.activeLearners}
                            </td>
                            <td className="py-3 px-3">
                              <div className="flex items-center gap-2">
                                <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-secondary"
                                    style={{ width: `${row.completionRate}%` }}
                                  />
                                </div>
                                <span className="text-xs">{row.completionRate}%</span>
                              </div>
                            </td>
                            <td className="py-3 pl-3 text-right">
                              <Badge
                                variant={row.status === "published" ? "success" : "amber"}
                              >
                                {row.status === "published" ? "Published" : "Draft"}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Collaboration Finance & Platform Snapshot */}
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-primary" />
                      Collaboration Finance Snapshot
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Committed</span>
                      <span className="font-bold">{formatEtb(financeSummary.totalCommitted)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Received / Paid</span>
                      <span className="font-bold text-secondary">
                        {formatEtb(financeSummary.totalPaid)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Outstanding Balance</span>
                      <span className="font-bold text-eswas-coral">
                        {formatEtb(financeSummary.totalPending)}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full mt-2"
                      onClick={() => setActiveSection("finance")}
                    >
                      Manage Collaboration Finance
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                      <LifeBuoy className="h-4 w-4 text-secondary" />
                      Help &amp; Support Directory Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Built-in Ethiopian Helplines</span>
                      <span className="font-bold">{ETHIOPIA_HELP_CENTERS.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Admin-Added (Published)</span>
                      <span className="font-bold text-secondary">
                        {adminSupportResources.filter((r) => r.status === "published").length}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Admin-Added (Draft)</span>
                      <span className="font-bold">
                        {adminSupportResources.filter((r) => r.status === "draft").length}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full mt-2"
                      onClick={() => setActiveSection("help-support")}
                    >
                      Manage Help &amp; Support
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* SECTION 1: LESSON MANAGEMENT */}
          {activeSection === "lessons" && (
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <CardTitle className="text-lg">Lesson Management</CardTitle>
                      <CardDescription>
                        Create, preview, edit, publish, or remove Video, Text, and Image Puzzle lessons.
                      </CardDescription>
                    </div>
                    <Button onClick={openCreateLesson}>
                      <Plus className="h-4 w-4" />
                      Add Lesson
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Search & Filters */}
                  <div className="grid gap-3 md:grid-cols-4">
                    <div className="relative md:col-span-1">
                      <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-3" />
                      <Input
                        value={lessonSearch}
                        onChange={(e) => setLessonSearch(e.target.value)}
                        placeholder="Search lessons..."
                        aria-label="Search lessons"
                        className="pl-9"
                      />
                    </div>
                    <select
                      aria-label="Filter by lesson type"
                      value={lessonTypeFilter}
                      onChange={(e) => setLessonTypeFilter(e.target.value as "All" | LessonType)}
                      className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      <option value="All">All Types</option>
                      {LESSON_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Filter by age group"
                      value={lessonAgeFilter}
                      onChange={(e) =>
                        setLessonAgeFilter(e.target.value as "All" | LessonAgeGroup)
                      }
                      className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      <option value="All">All Age Groups</option>
                      {LESSON_AGE_GROUPS.map((age) => (
                        <option key={age} value={age}>
                          {age}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Filter by publish status"
                      value={lessonStatusFilter}
                      onChange={(e) =>
                        setLessonStatusFilter(e.target.value as "All" | PublishStatus)
                      }
                      className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      <option value="All">All Statuses</option>
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  {/* Lessons List */}
                  {filteredLessons.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                      No lessons match your current search or filters.
                    </div>
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                      {filteredLessons.map((lesson) => (
                        <Card key={lesson.id} className="border-border/80 shadow-sm">
                          <CardContent className="p-5 space-y-3">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                  <LessonTypeIcon type={lesson.type} />
                                </div>
                                <div className="min-w-0">
                                  <h3 className="font-display font-bold text-base truncate">
                                    {lesson.title}
                                  </h3>
                                  <p className="text-xs text-muted-foreground truncate">
                                    {lesson.category} • Updated {lesson.updatedAt}
                                  </p>
                                </div>
                              </div>
                              <Badge
                                variant={lesson.status === "published" ? "success" : "amber"}
                                className="shrink-0"
                              >
                                {lesson.status === "published" ? "Published" : "Draft"}
                              </Badge>
                            </div>

                            <p className="text-xs text-foreground/85 leading-relaxed line-clamp-2">
                              {lesson.description}
                            </p>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <Badge variant="outline">
                                <LessonTypeIcon type={lesson.type} />
                                {lesson.type}
                              </Badge>
                              <Badge variant="default">{lesson.ageGroup}</Badge>
                              {lesson.ageGroup === "Ages 5–10" && lesson.targetGender && (
                                <Badge variant="secondary">
                                  {lesson.targetGender === "All"
                                    ? "Male & Female"
                                    : lesson.targetGender}
                                </Badge>
                              )}
                              <Badge variant="outline" className="max-w-[200px] truncate">
                                <ImageIcon className="h-3 w-3" />
                                {lesson.thumbnail}
                              </Badge>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                              <div className="flex items-center gap-1.5">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setViewingLesson(lesson)}
                                >
                                  <Eye className="h-3.5 w-3.5" />
                                  View
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => openEditLesson(lesson)}
                                >
                                  <Edit3 className="h-3.5 w-3.5" />
                                  Edit
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setDeletingLesson(lesson)}
                                  className="text-destructive hover:text-destructive"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  Delete
                                </Button>
                              </div>

                              <Button
                                size="sm"
                                variant={lesson.status === "published" ? "secondary" : "default"}
                                onClick={() => toggleLessonPublish(lesson.id)}
                              >
                                {lesson.status === "published" ? "Unpublish" : "Publish"}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* SECTION 2: PREMIUM / COLLABORATIONS */}
          {activeSection === "collaborations" && (
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">Premium / Collaborations</CardTitle>
                        <Badge variant="secondary">Admin-Only Partner Hub</Badge>
                      </div>
                      <CardDescription>
                        Manage promotional collaborations with companies, NGOs, and organizations
                        supporting women.
                      </CardDescription>
                    </div>
                    <Button onClick={openCreateCollab}>
                      <Plus className="h-4 w-4" />
                      Add Collaboration
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Search & Filters */}
                  <div className="grid gap-3 md:grid-cols-3">
                    <div className="relative">
                      <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-3" />
                      <Input
                        value={collabSearch}
                        onChange={(e) => setCollabSearch(e.target.value)}
                        placeholder="Search organizations..."
                        aria-label="Search collaborations"
                        className="pl-9"
                      />
                    </div>
                    <select
                      aria-label="Filter by collaboration category"
                      value={collabCategoryFilter}
                      onChange={(e) =>
                        setCollabCategoryFilter(e.target.value as "All" | CollaborationCategory)
                      }
                      className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      <option value="All">All Categories</option>
                      {COLLAB_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Filter by collaboration status"
                      value={collabStatusFilter}
                      onChange={(e) =>
                        setCollabStatusFilter(e.target.value as "All" | PublishStatus)
                      }
                      className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      <option value="All">All Statuses</option>
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  {/* Collaboration Cards */}
                  {filteredCollaborations.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                      No collaboration posts match your current search or filters.
                    </div>
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                      {filteredCollaborations.map((post) => (
                        <Card key={post.id} className="border-border/80 shadow-sm">
                          <CardContent className="p-5 space-y-3">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground font-display text-sm font-bold">
                                  {post.logo.slice(0, 3)}
                                </div>
                                <div className="min-w-0">
                                  <h3 className="font-display font-bold text-base truncate">
                                    {post.organizationName}
                                  </h3>
                                  <p className="text-xs text-muted-foreground truncate">
                                    {post.category} • Updated {post.updatedAt}
                                  </p>
                                </div>
                              </div>
                              <Badge
                                variant={post.status === "published" ? "success" : "amber"}
                                className="shrink-0"
                              >
                                {post.status === "published" ? "Published" : "Draft"}
                              </Badge>
                            </div>

                            <p className="text-xs text-foreground/85 leading-relaxed line-clamp-2">
                              {post.description}
                            </p>

                            <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                              <Badge variant="outline" className="max-w-[260px] truncate">
                                <Globe className="h-3 w-3" />
                                {post.websiteOrContact}
                              </Badge>
                              <Badge variant="outline" className="max-w-[200px] truncate">
                                <ImageIcon className="h-3 w-3" />
                                {post.promotionalImage}
                              </Badge>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                              <div className="flex items-center gap-1.5">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setViewingCollab(post)}
                                >
                                  <Eye className="h-3.5 w-3.5" />
                                  View
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => openEditCollab(post)}
                                >
                                  <Edit3 className="h-3.5 w-3.5" />
                                  Edit
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setDeletingCollab(post)}
                                  className="text-destructive hover:text-destructive"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  Delete
                                </Button>
                              </div>

                              <Button
                                size="sm"
                                variant={post.status === "published" ? "secondary" : "default"}
                                onClick={() => toggleCollabPublish(post.id)}
                              >
                                {post.status === "published" ? "Unpublish" : "Publish"}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* SECTION 2B: COLLABORATION FINANCE */}
          {activeSection === "finance" && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <Card>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Total Committed</p>
                      <p className="font-display text-xl font-bold mt-1">
                        {formatEtb(financeSummary.totalCommitted)}
                      </p>
                    </div>
                    <Wallet className="h-5 w-5 text-primary" />
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Total Received</p>
                      <p className="font-display text-xl font-bold mt-1 text-secondary">
                        {formatEtb(financeSummary.totalPaid)}
                      </p>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-secondary" />
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Outstanding Balance</p>
                      <p className="font-display text-xl font-bold mt-1 text-eswas-coral">
                        {formatEtb(financeSummary.totalPending)}
                      </p>
                    </div>
                    <DollarSign className="h-5 w-5 text-eswas-coral" />
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader className="pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <CardTitle className="text-lg">Collaboration Finance Management</CardTitle>
                      <CardDescription>
                        Track partner sponsorships, grants, disbursements, invoices, and outstanding balances.
                      </CardDescription>
                    </div>
                    <Button onClick={openCreateFinance}>
                      <Plus className="h-4 w-4" />
                      Add Finance Record
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-3 md:grid-cols-3">
                    <div className="relative">
                      <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-3" />
                      <Input
                        value={financeSearch}
                        onChange={(e) => setFinanceSearch(e.target.value)}
                        placeholder="Search partner, invoice, or notes..."
                        aria-label="Search collaboration finance"
                        className="pl-9"
                      />
                    </div>
                    <select
                      aria-label="Filter by funding type"
                      value={financeTypeFilter}
                      onChange={(e) =>
                        setFinanceTypeFilter(e.target.value as "All" | FinanceFundingType)
                      }
                      className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      <option value="All">All Funding Types</option>
                      {FINANCE_FUNDING_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Filter by payment status"
                      value={financeStatusFilter}
                      onChange={(e) =>
                        setFinanceStatusFilter(e.target.value as "All" | FinancePaymentStatus)
                      }
                      className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      <option value="All">All Payment Statuses</option>
                      {FINANCE_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  {filteredFinanceRecords.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                      No collaboration finance records match your filters.
                    </div>
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                      {filteredFinanceRecords.map((rec) => {
                        const remaining = Math.max(0, rec.committedAmount - rec.paidAmount);
                        const pct =
                          rec.committedAmount > 0
                            ? Math.min(100, Math.round((rec.paidAmount / rec.committedAmount) * 100))
                            : 0;
                        const badgeVariant =
                          rec.status === "Paid"
                            ? "success"
                            : rec.status === "Overdue"
                              ? "destructive"
                              : "amber";

                        return (
                          <Card key={rec.id} className="overflow-hidden border-border/80">
                            <CardContent className="p-4 space-y-3">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <h3 className="font-display font-bold text-base truncate">
                                    {rec.partnerName}
                                  </h3>
                                  <p className="text-xs text-muted-foreground">
                                    {rec.fundingType} • {rec.invoiceRef} • Due {rec.dueDate}
                                  </p>
                                </div>
                                <Badge variant={badgeVariant} className="shrink-0">
                                  {rec.status}
                                </Badge>
                              </div>

                              <div className="grid grid-cols-3 gap-2 rounded-xl bg-muted/40 p-3 text-xs">
                                <div>
                                  <p className="text-muted-foreground">Committed</p>
                                  <p className="font-bold mt-0.5">{formatEtb(rec.committedAmount)}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Paid</p>
                                  <p className="font-bold text-secondary mt-0.5">
                                    {formatEtb(rec.paidAmount)}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">Remaining</p>
                                  <p className="font-bold mt-0.5">{formatEtb(remaining)}</p>
                                </div>
                              </div>

                              <div className="space-y-1">
                                <div className="flex justify-between text-[11px] text-muted-foreground">
                                  <span>Disbursement Progress</span>
                                  <span>{pct}%</span>
                                </div>
                                <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                                  <div
                                    className="h-full rounded-full bg-secondary transition-all"
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                              </div>

                              {rec.notes && (
                                <p className="text-xs text-foreground/80 line-clamp-2">{rec.notes}</p>
                              )}

                              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                                <div className="flex items-center gap-1.5">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => openEditFinance(rec)}
                                  >
                                    <Edit3 className="h-3.5 w-3.5" />
                                    Edit
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => setDeletingFinance(rec)}
                                  >
                                    <Trash2 className="h-3.5 w-3.5 text-destructive" />
                                    Delete
                                  </Button>
                                </div>

                                {rec.status !== "Paid" && (
                                  <Button
                                    size="sm"
                                    variant="secondary"
                                    onClick={() => markFinanceFullyPaid(rec)}
                                  >
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                    Mark Paid
                                  </Button>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* DIALOG: Add / Edit Collaboration Finance */}
          <Dialog open={financeFormOpen} onOpenChange={setFinanceFormOpen}>
            <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingFinanceId ? "Edit Collaboration Finance" : "Add Collaboration Finance"}
                </DialogTitle>
                <DialogDescription>
                  Record partner sponsorship, grant funding, or payment progress.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSaveFinance} className="space-y-3.5">
                <div>
                  <label className="text-xs font-semibold block mb-1">Partner Organization</label>
                  <Input
                    value={financeForm.partnerName}
                    onChange={(e) =>
                      setFinanceForm((p) => ({ ...p, partnerName: e.target.value }))
                    }
                    placeholder="e.g., Zema Dignity Pads"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold block mb-1">Funding Type</label>
                    <select
                      value={financeForm.fundingType}
                      onChange={(e) =>
                        setFinanceForm((p) => ({
                          ...p,
                          fundingType: e.target.value as FinanceFundingType,
                        }))
                      }
                      className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      {FINANCE_FUNDING_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Payment Status</label>
                    <select
                      value={financeForm.status}
                      onChange={(e) =>
                        setFinanceForm((p) => ({
                          ...p,
                          status: e.target.value as FinancePaymentStatus,
                        }))
                      }
                      className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      {FINANCE_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold block mb-1">Committed Amount (ETB)</label>
                    <Input
                      type="number"
                      min={1}
                      value={financeForm.committedAmount}
                      onChange={(e) =>
                        setFinanceForm((p) => ({ ...p, committedAmount: e.target.value }))
                      }
                      placeholder="e.g., 150000"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Paid Amount (ETB)</label>
                    <Input
                      type="number"
                      min={0}
                      value={financeForm.paidAmount}
                      onChange={(e) =>
                        setFinanceForm((p) => ({ ...p, paidAmount: e.target.value }))
                      }
                      placeholder="e.g., 75000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold block mb-1">Invoice Reference</label>
                    <Input
                      value={financeForm.invoiceRef}
                      onChange={(e) =>
                        setFinanceForm((p) => ({ ...p, invoiceRef: e.target.value }))
                      }
                      placeholder="INV-2026-025"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Due Date</label>
                    <Input
                      type="date"
                      value={financeForm.dueDate}
                      onChange={(e) =>
                        setFinanceForm((p) => ({ ...p, dueDate: e.target.value }))
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1">Notes</label>
                  <textarea
                    rows={2}
                    value={financeForm.notes}
                    onChange={(e) => setFinanceForm((p) => ({ ...p, notes: e.target.value }))}
                    placeholder="Payment milestones or contract notes..."
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>

                {financeFormError && <p className="text-xs text-destructive">{financeFormError}</p>}

                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setFinanceFormOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    {editingFinanceId ? "Save Changes" : "Add Finance Record"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          {/* DIALOG: Confirm Delete Finance Record */}
          <Dialog open={Boolean(deletingFinance)} onOpenChange={() => setDeletingFinance(null)}>
            <DialogContent className="max-w-sm">
              <DialogHeader>
                <DialogTitle>Delete Finance Record?</DialogTitle>
                <DialogDescription>
                  Are you sure you want to remove the finance record for &ldquo;
                  {deletingFinance?.partnerName}&rdquo; ({deletingFinance?.invoiceRef})?
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" onClick={() => setDeletingFinance(null)}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={confirmDeleteFinance}>
                  Delete Record
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* SECTION 3: HELP & SUPPORT MANAGEMENT */}
          {activeSection === "help-support" && (
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <CardTitle className="text-lg">Help &amp; Support Directory</CardTitle>
                      <CardDescription>
                        Add, edit, or publish support services. Published entries appear on the user{" "}
                        <span className="font-medium text-foreground">Help &amp; Support</span> page alongside{" "}
                        {ETHIOPIA_HELP_CENTERS.length} built-in Ethiopian helplines.
                      </CardDescription>
                    </div>
                    <Button onClick={openCreateSupport}>
                      <Plus className="h-4 w-4" />
                      Add Help &amp; Support
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Search & Filters */}
                  <div className="grid gap-3 md:grid-cols-3">
                    <div className="relative">
                      <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-3" />
                      <Input
                        value={supportSearch}
                        onChange={(e) => setSupportSearch(e.target.value)}
                        placeholder="Search support services..."
                        aria-label="Search support services"
                        className="pl-9"
                      />
                    </div>
                    <select
                      aria-label="Filter support by category"
                      value={supportCategoryFilter}
                      onChange={(e) => setSupportCategoryFilter(e.target.value)}
                      className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      <option value="All">All Categories</option>
                      {SUPPORT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Filter support by status"
                      value={supportStatusFilter}
                      onChange={(e) =>
                        setSupportStatusFilter(e.target.value as "All" | PublishStatus)
                      }
                      className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      <option value="All">All Statuses</option>
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  {filteredSupportResources.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border p-8 text-center space-y-2">
                      <LifeBuoy className="h-8 w-8 mx-auto text-muted-foreground" />
                      <p className="font-semibold text-sm">
                        {adminSupportResources.length === 0
                          ? "No custom Help & Support services added yet."
                          : "No support services match your current filters."}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Click &ldquo;Add Help &amp; Support&rdquo; to publish a new helpline, clinic, or community desk to the user directory.
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                      {filteredSupportResources.map((item) => (
                        <Card key={item.id} className="overflow-hidden border-border/80">
                          <CardContent className="p-4 space-y-3">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <h3 className="font-display font-bold text-base truncate">
                                  {item.name}
                                </h3>
                                <p className="text-xs text-muted-foreground truncate">
                                  {item.role} • {item.category ?? "General"} • Updated {item.updatedAt}
                                </p>
                              </div>
                              <Badge
                                variant={item.status === "published" ? "success" : "amber"}
                                className="shrink-0"
                              >
                                {item.status === "published" ? "Published" : "Draft"}
                              </Badge>
                            </div>

                            {item.location && (
                              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                                <span className="truncate">{item.location}</span>
                              </div>
                            )}

                            <p className="text-xs text-foreground/85 leading-relaxed line-clamp-2">
                              {item.description}
                            </p>

                            <div className="rounded-xl bg-muted/40 px-3 py-2 text-xs font-medium flex items-center gap-2">
                              <Phone className="h-3.5 w-3.5 text-secondary shrink-0" />
                              <span className="truncate">{item.contactLabel}</span>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                              <div className="flex items-center gap-1.5">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setViewingSupport(item)}
                                >
                                  <Eye className="h-3.5 w-3.5" />
                                  View
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => openEditSupport(item)}
                                >
                                  <Edit3 className="h-3.5 w-3.5" />
                                  Edit
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setDeletingSupport(item)}
                                >
                                  <Trash2 className="h-3.5 w-3.5 text-destructive" />
                                  Delete
                                </Button>
                              </div>

                              <Button
                                size="sm"
                                variant={item.status === "published" ? "secondary" : "default"}
                                onClick={() => toggleSupportPublish(item)}
                              >
                                {item.status === "published" ? "Unpublish" : "Publish"}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* SECTION 3B: DAILY GBV SMS BROADCAST (ETHIO TELECOM PARTNERSHIP) */}
          {activeSection === "daily-sms" && (
            <div className="space-y-6">
              {/* Ethio Telecom Collaboration Banner */}
              <Card className="overflow-hidden border-primary/25 bg-gradient-to-r from-primary/[0.08] via-card to-secondary/[0.08] shadow-sm">
                <CardContent className="p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md shadow-primary/20">
                      <Globe className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-base font-bold">
                          Ethio Telecom Nationwide SMS Collaboration
                        </h3>
                        <Badge variant="success">Partner Active</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        Daily GBV awareness, consent education, and 24/7 helpline alerts are delivered to all mobile subscribers in partnership with Ethio Telecom.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="rounded-xl border border-border/70 bg-background/80 px-3 py-2">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                        Sender ID
                      </p>
                      <p className="font-bold text-foreground mt-0.5">እሷስ / Esuas</p>
                    </div>
                    <div className="rounded-xl border border-border/70 bg-background/80 px-3 py-2">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
                        Coverage
                      </p>
                      <p className="font-bold text-secondary mt-0.5">All Ethiopia</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Summary Cards */}
              <div className="grid gap-4 sm:grid-cols-3">
                <Card className="transition-shadow hover:shadow-md">
                  <CardContent className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Broadcast Reach</p>
                      <p className="font-display text-xl font-bold mt-1">
                        All Ethio Telecom Phones
                      </p>
                      <p className="text-[11px] text-secondary mt-0.5">Nationwide mobile network</p>
                    </div>
                    <div className="rounded-2xl bg-primary/10 p-3 text-primary shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="transition-shadow hover:shadow-md">
                  <CardContent className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Daily Auto-Send</p>
                      <p className="font-display text-xl font-bold mt-1 text-secondary">
                        {dailyAutoEnabled ? `Active · ${dailySendTime}` : "Paused"}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">{smsTargetRegion}</p>
                    </div>
                    <div className="rounded-2xl bg-secondary/10 p-3 text-secondary shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                  </CardContent>
                </Card>
                <Card className="transition-shadow hover:shadow-md">
                  <CardContent className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Total Broadcasts</p>
                      <p className="font-display text-xl font-bold mt-1">{smsLogs.length}</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">Delivered via Ethio Telecom</p>
                    </div>
                    <div className="rounded-2xl bg-primary/10 p-3 text-primary shrink-0">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Composer + Live Mobile Preview */}
              <div className="grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-2 shadow-sm">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <CardTitle className="text-lg">Compose Daily GBV Awareness SMS</CardTitle>
                        <CardDescription>
                          Broadcast daily GBV prevention tips and emergency helplines across the Ethio Telecom network.
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-3 py-1.5">
                        <span className="text-xs font-medium">Daily Auto-Send</span>
                        <Switch
                          checked={dailyAutoEnabled}
                          onCheckedChange={(checked) => {
                            setDailyAutoEnabled(checked);
                            persistSmsState({ dailyAutoEnabled: checked });
                          }}
                        />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-muted-foreground">
                        Quick GBV Awareness Templates
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {DAILY_GBV_SMS_TEMPLATES.map((tpl) => {
                          const isSelected = smsDraft.trim() === tpl.text.trim();
                          return (
                            <button
                              key={tpl.title}
                              type="button"
                              onClick={() => setSmsDraft(tpl.text)}
                              className={`rounded-full border px-3 py-1 text-xs font-medium transition-all ${isSelected
                                ? "border-primary bg-primary text-primary-foreground shadow-xs"
                                : "border-border bg-background hover:border-primary hover:bg-primary/5 hover:text-primary"
                                }`}
                            >
                              {tpl.title}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <form onSubmit={handleSendDailySms} className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-xs font-semibold">SMS Message</label>
                          <span className="text-[11px] text-muted-foreground">
                            {smsDraft.length} chars · {Math.max(1, Math.ceil(smsDraft.length / 160))} SMS segment
                          </span>
                        </div>
                        <textarea
                          rows={4}
                          value={smsDraft}
                          onChange={(e) => setSmsDraft(e.target.value)}
                          placeholder="Write daily GBV awareness SMS message..."
                          className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        />
                      </div>

                      <div className="grid gap-3 sm:grid-cols-3 items-end">
                        <div>
                          <label className="text-xs font-semibold block mb-1">
                            Ethio Telecom Coverage
                          </label>
                          <select
                            value={smsTargetRegion}
                            onChange={(e) => {
                              setSmsTargetRegion(e.target.value);
                              persistSmsState({ smsTargetRegion: e.target.value });
                            }}
                            className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                          >
                            {ETHIO_TELECOM_REGIONS.map((region) => (
                              <option key={region} value={region}>
                                {region}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="text-xs font-semibold block mb-1">Daily Send Time</label>
                          <Input
                            type="time"
                            value={dailySendTime}
                            onChange={(e) => {
                              setDailySendTime(e.target.value);
                              persistSmsState({ dailySendTime: e.target.value });
                            }}
                          />
                        </div>
                        <Button type="submit" className="w-full shadow-sm">
                          <Send className="h-4 w-4" />
                          Send via Ethio Telecom
                        </Button>
                      </div>

                      {smsFeedback && (
                        <div className="rounded-xl border border-secondary/30 bg-secondary/10 px-3 py-2 text-xs font-medium text-secondary">
                          {smsFeedback}
                        </div>
                      )}
                    </form>
                  </CardContent>
                </Card>

                {/* Live Mobile SMS Preview */}
                <Card className="shadow-sm flex flex-col justify-between bg-gradient-to-b from-muted/30 to-card">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-semibold">Live Phone Preview</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex items-center justify-center pt-1 pb-5">
                    <div className="w-full max-w-[270px] rounded-[34px] border-[5px] border-[#2b1a2e]/20 bg-card p-3.5 shadow-xl space-y-3">
                      <div className="mx-auto h-1.5 w-14 rounded-full bg-foreground/15" />
                      <div className="flex items-center justify-between text-[10px] font-semibold text-muted-foreground px-1">
                        <span>Ethio Telecom</span>
                        <span>{dailySendTime}</span>
                      </div>
                      <div className="flex items-center gap-2 border-b border-border/60 pb-2.5">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-[11px] font-bold">
                          እ
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-foreground leading-tight">
                            እሷስ / Esuas
                          </p>
                          <p className="text-[10px] text-muted-foreground">Public Safety SMS</p>
                        </div>
                      </div>
                      <div className="rounded-2xl rounded-tl-sm bg-primary/10 border border-primary/15 p-3 text-xs leading-relaxed text-foreground">
                        {smsDraft.trim() || "Your daily GBV awareness message preview will appear here..."}
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-muted-foreground px-1">
                        <span>{smsTargetRegion}</span>
                        <span className="text-secondary font-semibold">Delivered</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Broadcast History */}
              <Card className="shadow-sm">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Ethio Telecom Broadcast History</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5">
                  {smsLogs.map((log) => (
                    <div
                      key={log.id}
                      className="rounded-xl border border-border/80 bg-muted/20 p-3.5 text-xs space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-foreground">
                          {log.sentAt} • {log.mode}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge variant="outline">{log.carrier}</Badge>
                          <Badge variant="secondary">{log.coverage}</Badge>
                          <Badge variant="success">{log.status}</Badge>
                        </div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{log.message}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}

          {/* SECTION 3C: SUPER ADMIN — MANAGE ADMINS */}
          {activeSection === "admins" && (
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <ShieldCheck className="h-5 w-5 text-primary" />
                        Admin Accounts Management
                      </CardTitle>
                      <CardDescription>
                        Super Admin control: add new administrators, manage roles, or suspend access. Added admins can sign in at{" "}
                        <code className="text-xs font-semibold">/admin/login</code>.
                      </CardDescription>
                    </div>
                    <Button onClick={openCreateAdmin}>
                      <UserPlus className="h-4 w-4" />
                      Add Admin
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="relative max-w-sm">
                    <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-3" />
                    <Input
                      value={adminSearch}
                      onChange={(e) => setAdminSearch(e.target.value)}
                      placeholder="Search admins by name, email, or role..."
                      className="pl-9"
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    {filteredAdmins.map((acc) => (
                      <Card
                        key={acc.id}
                        className="border-border/70 shadow-xs hover:shadow-md transition-all"
                      >
                        <CardContent className="p-4 space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary font-display text-xs font-bold">
                                {acc.name.slice(0, 2).toUpperCase()}
                              </div>
                              <div className="min-w-0">
                                <h3 className="font-display font-bold text-base truncate">
                                  {acc.name}
                                </h3>
                                <p className="text-xs text-muted-foreground truncate">
                                  {acc.email} • Added {acc.createdAt}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <Badge variant={acc.role === "Super Admin" ? "default" : "secondary"}>
                                {acc.role}
                              </Badge>
                              <Badge variant={acc.status === "Active" ? "success" : "amber"}>
                                {acc.status}
                              </Badge>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                            <div className="flex items-center gap-1.5">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => openEditAdmin(acc)}
                              >
                                <Edit3 className="h-3.5 w-3.5" />
                                Edit
                              </Button>
                              {!acc.isPrimary && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setDeletingAdmin(acc)}
                                >
                                  <Trash2 className="h-3.5 w-3.5 text-destructive" />
                                  Delete
                                </Button>
                              )}
                            </div>
                            {!acc.isPrimary && (
                              <Button
                                size="sm"
                                variant={acc.status === "Active" ? "secondary" : "default"}
                                onClick={() => toggleAdminStatus(acc)}
                              >
                                {acc.status === "Active" ? "Suspend" : "Activate"}
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* DIALOG: Add / Edit Admin */}
              <Dialog open={adminFormOpen} onOpenChange={setAdminFormOpen}>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>{editingAdminId ? "Edit Admin Account" : "Add New Admin"}</DialogTitle>
                    <DialogDescription>
                      Create or update an administrator who can sign in to manage platform content and daily SMS.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSaveAdmin} className="space-y-3.5">
                    <div>
                      <label className="text-xs font-semibold block mb-1">Full Name</label>
                      <Input
                        value={adminForm.name}
                        onChange={(e) => setAdminForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="e.g., Selamawit Tadesse"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold block mb-1">Email / Username</label>
                      <Input
                        value={adminForm.email}
                        onChange={(e) => setAdminForm((p) => ({ ...p, email: e.target.value }))}
                        placeholder="e.g., selam@esuas.org"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold block mb-1">Passcode</label>
                      <Input
                        type="password"
                        value={adminForm.passcode}
                        onChange={(e) => setAdminForm((p) => ({ ...p, passcode: e.target.value }))}
                        placeholder="Enter login passcode"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-semibold block mb-1">Role</label>
                        <select
                          value={adminForm.role}
                          onChange={(e) =>
                            setAdminForm((p) => ({ ...p, role: e.target.value as AdminRole }))
                          }
                          className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                        >
                          <option value="Admin">Admin</option>
                          <option value="Super Admin">Super Admin</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-xs font-semibold block mb-1">Status</label>
                        <select
                          value={adminForm.status}
                          onChange={(e) =>
                            setAdminForm((p) => ({
                              ...p,
                              status: e.target.value as AdminAccountStatus,
                            }))
                          }
                          className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                        >
                          <option value="Active">Active</option>
                          <option value="Suspended">Suspended</option>
                        </select>
                      </div>
                    </div>
                    {adminFormError && <p className="text-xs text-destructive">{adminFormError}</p>}
                    <div className="flex justify-end gap-2 pt-2">
                      <Button type="button" variant="outline" onClick={() => setAdminFormOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">
                        {editingAdminId ? "Save Changes" : "Create Admin"}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>

              {/* DIALOG: Confirm Delete Admin */}
              <Dialog open={Boolean(deletingAdmin)} onOpenChange={() => setDeletingAdmin(null)}>
                <DialogContent className="max-w-sm">
                  <DialogHeader>
                    <DialogTitle>Remove Admin Account?</DialogTitle>
                    <DialogDescription>
                      Are you sure you want to remove &ldquo;{deletingAdmin?.name}&rdquo; ({deletingAdmin?.email})?
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button variant="outline" onClick={() => setDeletingAdmin(null)}>
                      Cancel
                    </Button>
                    <Button variant="destructive" onClick={confirmDeleteAdmin}>
                      Remove Admin
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          )}

          {/* SECTION 4: ADMIN SETTINGS */}
          {activeSection === "settings" && (
            <div className="space-y-4 max-w-3xl">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Language</CardTitle>
                  <CardDescription>
                    Choose the display language for the interface.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <LanguageSelector variant="cards" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Appearance &amp; Connectivity</CardTitle>
                  <CardDescription>
                    Configure theme and offline simulation preferences on this device.
                  </CardDescription>
                </CardHeader>
                <CardContent className="divide-y divide-border/70 p-0">
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      {isDark ? (
                        <Moon className="h-4 w-4 text-primary" />
                      ) : (
                        <Sun className="h-4 w-4 text-eswas-coral" />
                      )}
                      <div>
                        <p className="text-sm font-semibold">Dark Mode</p>
                        <p className="text-xs text-muted-foreground">Deep plum evening theme</p>
                      </div>
                    </div>
                    <Switch checked={isDark} onCheckedChange={toggleTheme} />
                  </div>

                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      {isOnline ? (
                        <Wifi className="h-4 w-4 text-secondary" />
                      ) : (
                        <WifiOff className="h-4 w-4 text-eswas-coral" />
                      )}
                      <div>
                        <p className="text-sm font-semibold">Offline-First Simulation</p>
                        <p className="text-xs text-muted-foreground">
                          Preview cached lessons &amp; local RAG knowledge
                        </p>
                      </div>
                    </div>
                    <Switch checked={!isOnline} onCheckedChange={toggleOnlineMode} />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Local Demo Data</CardTitle>
                  <CardDescription>
                    Reset demo lists or clear locally stored device data.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setLessons(INITIAL_LESSONS);
                      setCollaborations(INITIAL_COLLABORATIONS);
                      setSettingsSavedMsg("Admin demo lessons and collaborations restored to defaults.");
                    }}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Admin Demo Content
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={async () => {
                      const result = await clearAllDeviceData();
                      if (result.ok) {
                        setLessons(INITIAL_LESSONS);
                        setCollaborations(INITIAL_COLLABORATIONS);
                        setSettingsSavedMsg("All local device data cleared.");
                      } else {
                        setSettingsSavedMsg(
                          result.error ?? "Failed to clear all locally stored device data."
                        );
                      }
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear All Device Data
                  </Button>
                  {settingsSavedMsg && (
                    <p className="w-full text-xs text-secondary font-medium pt-1">
                      {settingsSavedMsg}
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* SECTION: CHILD LUMI SAFETY VIDEOS */}
          {activeSection === "child-videos" && (
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Video className="h-5 w-5 text-primary" />
                        <span>Children&apos;s Lumi Safety Videos (Ages 5–10)</span>
                      </CardTitle>
                      <CardDescription>
                        Upload or link child-safe videos displayed in the Lumi Videos area for Little Learners (AI chat is disabled for children).
                      </CardDescription>
                    </div>
                    <Button onClick={openCreateChildVideo}>
                      <Plus className="h-4 w-4" />
                      Upload Lumi Video
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Built-in Static Child Videos ({STATIC_CHILD_VIDEOS.length})
                    </p>
                    <div className="grid gap-3 md:grid-cols-2">
                      {STATIC_CHILD_VIDEOS.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-xl border border-border/80 bg-muted/20 p-3 space-y-1"
                        >
                          <div className="flex flex-wrap items-center gap-1.5">
                            <Badge variant="secondary">Static Built-in</Badge>
                            <Badge variant="outline">{item.languageLabel}</Badge>
                            <Badge variant="outline">All Children</Badge>
                          </div>
                          <p className="font-display font-bold text-sm">{item.label}</p>
                          <p className="text-[11px] text-muted-foreground truncate">
                            {item.src}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {adminChildVideos.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border p-8 text-center space-y-2">
                      <Video className="h-8 w-8 mx-auto text-muted-foreground" />
                      <p className="font-semibold text-sm">
                        No custom Lumi safety videos uploaded yet.
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Upload an MP4/WebM video file or paste a video link to publish it immediately to the Children&apos;s Lumi Videos library.
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                      {adminChildVideos.map((video) => (
                        <Card key={video.id} className="border-border/80">
                          <CardContent className="p-4 space-y-3">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                  <Badge variant={video.status === "published" ? "secondary" : "outline"}>
                                    {video.status === "published" ? "Published" : "Draft"}
                                  </Badge>
                                  <Badge variant="outline">
                                    {video.targetPath === "all"
                                      ? "All Children"
                                      : video.targetPath === "girls"
                                        ? "Girls' Path"
                                        : "Boys' Path"}
                                  </Badge>
                                  <Badge variant="outline">{video.language}</Badge>
                                </div>
                                <h4 className="font-display font-bold text-sm truncate">
                                  {video.title}
                                </h4>
                                <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                                  {video.description}
                                </p>
                              </div>
                            </div>
                            <p className="text-[11px] text-muted-foreground truncate">
                              {video.hasUploadedFile
                                ? `Uploaded file: ${video.videoFileName ?? "Local video"}`
                                : `Video URL: ${video.videoUrl}`}
                            </p>
                            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/60">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => openEditChildVideo(video)}
                              >
                                <Edit3 className="h-3.5 w-3.5" /> Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  void updateAdminChildVideo(video.id, {
                                    status: video.status === "published" ? "draft" : "published",
                                  })
                                }
                              >
                                {video.status === "published" ? "Unpublish" : "Publish"}
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-destructive ml-auto"
                                onClick={() => void deleteAdminChildVideo(video.id)}
                              >
                                <Trash2 className="h-3.5 w-3.5" /> Delete
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* DIALOG: Upload / Edit Child Lumi Video */}
          <Dialog
            open={childVideoFormOpen}
            onOpenChange={(open) => {
              if (!open) {
                resetChildVideoPreview("");
                setChildVideoBlob(null);
              }
              setChildVideoFormOpen(open);
            }}
          >
            <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingChildVideoId ? "Edit Lumi Child Video" : "Upload Lumi Child Video"}
                </DialogTitle>
                <DialogDescription>
                  Published videos appear on the Children&apos;s Lumi Videos page (Ages 5–10) without AI chat.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={(e) => void handleSaveChildVideo(e)} className="space-y-3.5">
                <div>
                  <label className="text-xs font-semibold block mb-1">Video Title</label>
                  <Input
                    value={childVideoForm.title}
                    onChange={(e) =>
                      setChildVideoForm((p) => ({ ...p, title: e.target.value }))
                    }
                    placeholder="e.g., Safe vs. Unsafe Secrets"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1">Description</label>
                  <Input
                    value={childVideoForm.description}
                    onChange={(e) =>
                      setChildVideoForm((p) => ({ ...p, description: e.target.value }))
                    }
                    placeholder="Short child-friendly explanation"
                  />
                </div>
                <div className="space-y-2 rounded-xl border border-border p-3 bg-muted/25">
                  <label className="text-xs font-semibold flex items-center gap-1.5">
                    <Video className="h-3.5 w-3.5 text-primary" />
                    <span>Upload Video File or Paste Video URL</span>
                  </label>
                  <Input
                    value={childVideoForm.videoUrl}
                    onChange={(e) => {
                      const val = e.target.value;
                      setChildVideoBlob(null);
                      resetChildVideoPreview(val);
                      setChildVideoForm((p) => ({
                        ...p,
                        videoUrl: val,
                        videoFileName: "",
                      }));
                    }}
                    placeholder="Paste YouTube or MP4 video URL..."
                    className="bg-background"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold hover:bg-muted">
                      <Upload className="h-3.5 w-3.5 text-primary" />
                      <span>Choose Video File</span>
                      <input
                        type="file"
                        accept="video/*"
                        className="sr-only"
                        onChange={handleChildLumiVideoFile}
                      />
                    </label>
                    {childVideoForm.videoFileName && (
                      <span className="text-xs text-muted-foreground truncate">
                        Selected: {childVideoForm.videoFileName}
                      </span>
                    )}
                  </div>
                  {(childVideoPreviewUrl || childVideoForm.videoUrl.trim()) && (
                    <div className="pt-2">
                      {getYouTubeEmbedUrl(childVideoPreviewUrl || childVideoForm.videoUrl) ? (
                        <iframe
                          src={
                            getYouTubeEmbedUrl(childVideoPreviewUrl || childVideoForm.videoUrl) ?? ""
                          }
                          title="Child video preview"
                          className="w-full aspect-video rounded-xl border border-border"
                        />
                      ) : (
                        <video
                          src={childVideoPreviewUrl || childVideoForm.videoUrl}
                          controls
                          playsInline
                          className="w-full aspect-video rounded-xl border border-border bg-black"
                        />
                      )}
                    </div>
                  )}
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="text-xs font-semibold block mb-1">Learning Path</label>
                    <select
                      aria-label="Target learning path"
                      value={childVideoForm.targetPath}
                      onChange={(e) =>
                        setChildVideoForm((p) => ({
                          ...p,
                          targetPath: e.target.value as "all" | ChildLearningPath,
                        }))
                      }
                      className="h-10 w-full rounded-xl border border-input bg-background px-2.5 text-xs"
                    >
                      <option value="all">All Children</option>
                      <option value="girls">Girls&apos; Path</option>
                      <option value="boys">Boys&apos; Path</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Language</label>
                    <select
                      aria-label="Video language"
                      value={childVideoForm.language}
                      onChange={(e) =>
                        setChildVideoForm((p) => ({
                          ...p,
                          language: e.target.value as SupportedLanguage | "All",
                        }))
                      }
                      className="h-10 w-full rounded-xl border border-input bg-background px-2.5 text-xs"
                    >
                      <option value="All">All</option>
                      <option value="English">English</option>
                      <option value="Amharic">Amharic</option>
                      <option value="Afaan Oromoo">Afaan Oromoo</option>
                      <option value="Somali">Somali</option>
                      <option value="Tigrinya">Tigrinya</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Status</label>
                    <select
                      aria-label="Video status"
                      value={childVideoForm.status}
                      onChange={(e) =>
                        setChildVideoForm((p) => ({
                          ...p,
                          status: e.target.value as PublishStatus,
                        }))
                      }
                      className="h-10 w-full rounded-xl border border-input bg-background px-2.5 text-xs"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                </div>
                {childVideoError && (
                  <p role="alert" className="text-xs font-medium text-destructive">
                    {childVideoError}
                  </p>
                )}
                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setChildVideoFormOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={childVideoSaving}>
                    {childVideoSaving
                      ? "Saving..."
                      : editingChildVideoId
                        ? "Save Changes"
                        : "Save Video"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          {/* DIALOG: Add / Edit Help & Support */}
          <Dialog open={supportFormOpen} onOpenChange={setSupportFormOpen}>
            <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingSupportId ? "Edit Help & Support Service" : "Add Help & Support Service"}
                </DialogTitle>
                <DialogDescription>
                  Published services are displayed immediately on the user Help &amp; Support page.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSaveSupport} className="space-y-3.5">
                <div>
                  <label className="text-xs font-semibold block mb-1">Service / Organization Name</label>
                  <Input
                    value={supportForm.name}
                    onChange={(e) => setSupportForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="e.g., Hawassa Safe Women's Desk"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold block mb-1">Role / Service Type</label>
                    <Input
                      value={supportForm.role}
                      onChange={(e) => setSupportForm((p) => ({ ...p, role: e.target.value }))}
                      placeholder="e.g., Counseling & Legal Aid"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Category</label>
                    <select
                      value={supportForm.category}
                      onChange={(e) => setSupportForm((p) => ({ ...p, category: e.target.value }))}
                      className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      {SUPPORT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold block mb-1">Location</label>
                    <Input
                      value={supportForm.location}
                      onChange={(e) => setSupportForm((p) => ({ ...p, location: e.target.value }))}
                      placeholder="e.g., Addis Ababa / Nationwide"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Availability</label>
                    <Input
                      value={supportForm.availability}
                      onChange={(e) =>
                        setSupportForm((p) => ({ ...p, availability: e.target.value }))
                      }
                      placeholder="e.g., 24/7 or Mon–Fri"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={supportForm.description}
                    onChange={(e) => setSupportForm((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Describe what support this service provides..."
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1">Contact Details / Label</label>
                  <Input
                    value={supportForm.contactLabel}
                    onChange={(e) => setSupportForm((p) => ({ ...p, contactLabel: e.target.value }))}
                    placeholder="e.g., 7711 (Toll-Free) • Walk-in Mon–Fri"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold block mb-1">
                      Phone Numbers (comma-separated, optional)
                    </label>
                    <Input
                      value={supportForm.phoneNumbersText}
                      onChange={(e) =>
                        setSupportForm((p) => ({ ...p, phoneNumbersText: e.target.value }))
                      }
                      placeholder="e.g., 7711, +251115508783"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Status</label>
                    <select
                      value={supportForm.status}
                      onChange={(e) =>
                        setSupportForm((p) => ({ ...p, status: e.target.value as PublishStatus }))
                      }
                      className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      <option value="published">Published (Visible to users)</option>
                      <option value="draft">Draft (Admin only)</option>
                    </select>
                  </div>
                </div>

                {supportFormError && <p className="text-xs text-destructive">{supportFormError}</p>}

                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setSupportFormOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    {editingSupportId ? "Save Changes" : "Add Support Service"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          {/* DIALOG: View Help & Support */}
          <Dialog open={Boolean(viewingSupport)} onOpenChange={() => setViewingSupport(null)}>
            <DialogContent className="max-w-lg">
              {viewingSupport && (
                <>
                  <DialogHeader>
                    <DialogTitle>{viewingSupport.name}</DialogTitle>
                    <DialogDescription>
                      {viewingSupport.role} • {viewingSupport.category ?? "General"} •{" "}
                      {viewingSupport.availability}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Badge variant={viewingSupport.status === "published" ? "success" : "amber"}>
                        {viewingSupport.status === "published" ? "Published" : "Draft"}
                      </Badge>
                      {viewingSupport.location && (
                        <Badge variant="outline">{viewingSupport.location}</Badge>
                      )}
                    </div>
                    <p className="text-foreground/90 leading-relaxed">{viewingSupport.description}</p>
                    <div className="rounded-xl border border-border bg-muted/40 p-3 text-xs space-y-1.5">
                      <p>
                        <strong className="text-foreground">Contact:</strong>{" "}
                        <span className="text-muted-foreground">{viewingSupport.contactLabel}</span>
                      </p>
                      {viewingSupport.phoneNumbers && viewingSupport.phoneNumbers.length > 0 && (
                        <p>
                          <strong className="text-foreground">Phone Numbers:</strong>{" "}
                          <span className="text-muted-foreground">
                            {viewingSupport.phoneNumbers.join(", ")}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>

          {/* DIALOG: Confirm Delete Help & Support */}
          <Dialog open={Boolean(deletingSupport)} onOpenChange={() => setDeletingSupport(null)}>
            <DialogContent className="max-w-sm">
              <DialogHeader>
                <DialogTitle>Delete Help &amp; Support Service?</DialogTitle>
                <DialogDescription>
                  Are you sure you want to remove &ldquo;{deletingSupport?.name}&rdquo;? It will also be
                  removed from the user Help &amp; Support directory.
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" onClick={() => setDeletingSupport(null)}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={confirmDeleteSupport}>
                  Delete Service
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* DIALOG: Add / Edit Lesson */}
          <Dialog open={lessonFormOpen} onOpenChange={setLessonFormOpen}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <div className="flex flex-wrap items-center justify-between gap-2 pr-6">
                  <div>
                    <DialogTitle>{editingLessonId ? "Edit Lesson" : "Add New Lesson"}</DialogTitle>
                    <DialogDescription>
                      Add a video link or upload a video/file, and preview how it looks.
                    </DialogDescription>
                  </div>
                  <div className="inline-flex rounded-xl border border-border bg-muted/40 p-1 gap-1">
                    <button
                      type="button"
                      onClick={() => setLessonPreviewMode(false)}
                      className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${!lessonPreviewMode
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setLessonPreviewMode(true)}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${lessonPreviewMode
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Preview
                    </button>
                  </div>
                </div>
              </DialogHeader>

              {lessonPreviewMode ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">
                      <LessonTypeIcon type={lessonForm.type} />
                      {lessonForm.type}
                    </Badge>
                    <Badge variant="default">{lessonForm.ageGroup}</Badge>
                    {lessonForm.ageGroup === "Ages 5–10" && (
                      <Badge variant="secondary">
                        {lessonForm.targetGender === "All"
                          ? "Male & Female"
                          : lessonForm.targetGender}
                      </Badge>
                    )}
                    <Badge variant={lessonForm.status === "published" ? "success" : "amber"}>
                      {lessonForm.status === "published" ? "Published" : "Draft"}
                    </Badge>
                    {lessonForm.category && <Badge variant="secondary">{lessonForm.category}</Badge>}
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold">
                      {lessonForm.title.trim() || "Untitled Lesson"}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {lessonForm.description.trim() || "No description provided yet."}
                    </p>
                  </div>

                  {isPreviewableImageUrl(lessonForm.thumbnail) && (
                    <div className="overflow-hidden rounded-xl border border-border bg-muted/20">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={lessonForm.thumbnail}
                        alt={lessonForm.title || "Lesson thumbnail"}
                        className="max-h-52 w-full object-cover"
                      />
                    </div>
                  )}

                  {lessonForm.videoUrl.trim() && (
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold flex items-center gap-1.5">
                        <PlayCircle className="h-4 w-4 text-primary" />
                        Video Preview
                        {lessonForm.videoFileName && (
                          <span className="text-muted-foreground font-normal">
                            ({lessonForm.videoFileName})
                          </span>
                        )}
                      </p>
                      {getYouTubeEmbedUrl(lessonForm.videoUrl) ? (
                        <iframe
                          src={getYouTubeEmbedUrl(lessonForm.videoUrl) ?? ""}
                          title="Lesson video preview"
                          className="w-full aspect-video rounded-xl border border-border"
                          allowFullScreen
                        />
                      ) : (
                        <video
                          src={lessonForm.videoUrl}
                          controls
                          className="w-full max-h-64 rounded-xl border border-border bg-black"
                        />
                      )}
                    </div>
                  )}

                  {lessonForm.attachmentUrl && (
                    <div className="rounded-xl border border-border bg-muted/30 p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold flex items-center gap-1.5 truncate">
                          <Paperclip className="h-3.5 w-3.5 text-secondary shrink-0" />
                          {lessonForm.attachmentName || "Attached File"}
                        </span>
                        <a
                          href={lessonForm.attachmentUrl}
                          target="_blank"
                          rel="noreferrer"
                          download={lessonForm.attachmentName || undefined}
                          className="font-semibold text-primary underline shrink-0"
                        >
                          Open / Download
                        </a>
                      </div>
                      {lessonForm.attachmentType.startsWith("image/") && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={lessonForm.attachmentUrl}
                          alt={lessonForm.attachmentName || "Attached image"}
                          className="max-h-48 rounded-lg border border-border object-contain"
                        />
                      )}
                    </div>
                  )}

                  <div className="rounded-xl border border-border bg-card p-3.5 text-xs leading-relaxed">
                    <p className="font-semibold text-foreground mb-1">Lesson Content</p>
                    <p className="text-muted-foreground whitespace-pre-line">
                      {lessonForm.content.trim() || "No lesson content added yet."}
                    </p>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setLessonPreviewMode(false)}
                    >
                      Back to Edit
                    </Button>
                    <Button type="button" onClick={() => setLessonFormOpen(false)}>
                      Close
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSaveLesson} className="space-y-3.5">
                  <div>
                    <label className="text-xs font-semibold block mb-1">Lesson Title</label>
                    <Input
                      value={lessonForm.title}
                      onChange={(e) => setLessonForm((p) => ({ ...p, title: e.target.value }))}
                      placeholder="e.g., Safe Secrets & Trusted Adults"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold block mb-1">Age Group</label>
                      <select
                        value={lessonForm.ageGroup}
                        onChange={(e) => {
                          const nextAge = e.target.value as LessonAgeGroup;
                          setLessonForm((p) => ({
                            ...p,
                            ageGroup: nextAge,
                            type:
                              nextAge !== "Ages 5–10" && p.type === "Video"
                                ? "Text"
                                : p.type,
                            videoUrl: nextAge !== "Ages 5–10" ? "" : p.videoUrl,
                            videoFileName: nextAge !== "Ages 5–10" ? "" : p.videoFileName,
                          }));
                        }}
                        className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                      >
                        {LESSON_AGE_GROUPS.map((age) => (
                          <option key={age} value={age}>
                            {age}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold block mb-1">Lesson Type</label>
                      <select
                        value={
                          lessonForm.ageGroup !== "Ages 5–10" && lessonForm.type === "Video"
                            ? "Text"
                            : lessonForm.type
                        }
                        onChange={(e) =>
                          setLessonForm((p) => ({ ...p, type: e.target.value as LessonType }))
                        }
                        className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                      >
                        {(lessonForm.ageGroup === "Ages 5–10"
                          ? LESSON_TYPES
                          : LESSON_TYPES.filter((t) => t !== "Video")
                        ).map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {lessonForm.ageGroup === "Ages 5–10" && (
                    <div>
                      <label className="text-xs font-semibold block mb-1">
                        Ages 5–10 Target Option (Male / Female)
                      </label>
                      <select
                        value={lessonForm.targetGender}
                        onChange={(e) =>
                          setLessonForm((p) => ({
                            ...p,
                            targetGender: e.target.value as LessonTargetGender,
                          }))
                        }
                        className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                      >
                        <option value="All">All (Male &amp; Female)</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold block mb-1">Category</label>
                      <Input
                        value={lessonForm.category}
                        onChange={(e) => setLessonForm((p) => ({ ...p, category: e.target.value }))}
                        placeholder="e.g., Body Autonomy"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold block mb-1">Status</label>
                      <select
                        value={lessonForm.status}
                        onChange={(e) =>
                          setLessonForm((p) => ({ ...p, status: e.target.value as PublishStatus }))
                        }
                        className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                      >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                      </select>
                    </div>
                  </div>

                  {/* Thumbnail URL or Upload */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold block">Thumbnail URL or Image Upload</label>
                    <div className="flex flex-wrap gap-2">
                      <Input
                        value={lessonForm.thumbnail}
                        onChange={(e) => setLessonForm((p) => ({ ...p, thumbnail: e.target.value }))}
                        placeholder="https://images.eswas.demo/thumbnails/lesson.webp"
                        className="flex-1 min-w-[180px]"
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-input bg-background px-3 py-2 text-xs font-medium hover:bg-muted">
                        <Upload className="h-3.5 w-3.5 text-primary" />
                        Upload Image
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleLessonThumbnailUpload}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>

                  {/* Video Link or Video File Upload (Ages 5–10 only) */}
                  {lessonForm.ageGroup === "Ages 5–10" && (
                    <div className="rounded-xl border border-border bg-muted/20 p-3 space-y-2">
                      <label className="text-xs font-semibold flex items-center gap-1.5">
                        <Video className="h-3.5 w-3.5 text-primary" />
                        Video Link or Video Upload (Ages 5–10)
                      </label>
                      <div className="flex flex-wrap gap-2">
                        <Input
                          value={lessonForm.videoUrl}
                          onChange={(e) =>
                            setLessonForm((p) => ({
                              ...p,
                              videoUrl: e.target.value,
                              videoFileName: "",
                            }))
                          }
                          placeholder="Paste YouTube or MP4 video URL..."
                          className="flex-1 min-w-[180px]"
                        />
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-input bg-background px-3 py-2 text-xs font-medium hover:bg-muted">
                          <Upload className="h-3.5 w-3.5 text-primary" />
                          Upload Video
                          <input
                            type="file"
                            accept="video/*"
                            onChange={handleLessonVideoUpload}
                            className="sr-only"
                          />
                        </label>
                      </div>
                      {lessonForm.videoFileName && (
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span className="truncate">Uploaded video: {lessonForm.videoFileName}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setLessonForm((p) => ({ ...p, videoUrl: "", videoFileName: "" }))
                            }
                            className="inline-flex items-center gap-1 text-destructive hover:underline shrink-0"
                          >
                            <X className="h-3 w-3" /> Remove
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Lesson File Upload */}
                  <div className="rounded-xl border border-border bg-muted/20 p-3 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="text-xs font-semibold flex items-center gap-1.5">
                        <Paperclip className="h-3.5 w-3.5 text-secondary" />
                        File Upload (PDF, Document, Worksheet, or Image)
                      </label>
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-input bg-background px-3 py-1.5 text-xs font-medium hover:bg-muted">
                        <Upload className="h-3.5 w-3.5 text-secondary" />
                        Choose File
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.png,.jpg,.jpeg,.webp"
                          onChange={handleLessonAttachmentUpload}
                          className="sr-only"
                        />
                      </label>
                    </div>
                    {lessonForm.attachmentName ? (
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="truncate">Attached: {lessonForm.attachmentName}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setLessonForm((p) => ({
                              ...p,
                              attachmentUrl: "",
                              attachmentName: "",
                              attachmentType: "",
                            }))
                          }
                          className="inline-flex items-center gap-1 text-destructive hover:underline shrink-0"
                        >
                          <X className="h-3 w-3" /> Remove
                        </button>
                      </div>
                    ) : (
                      <p className="text-[11px] text-muted-foreground">
                        Optional: attach a PDF guide, worksheet, slides, or image for this lesson.
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-semibold block mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={lessonForm.description}
                      onChange={(e) => setLessonForm((p) => ({ ...p, description: e.target.value }))}
                      placeholder="Short overview of what learners practice in this lesson..."
                      className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold block mb-1">
                      {lessonForm.type === "Video"
                        ? "Video Narration & Key Takeaways"
                        : lessonForm.type === "Image Puzzle"
                          ? "Puzzle Pairs & Clues"
                          : "Lesson Text Content"}
                    </label>
                    <textarea
                      rows={3}
                      value={lessonForm.content}
                      onChange={(e) => setLessonForm((p) => ({ ...p, content: e.target.value }))}
                      placeholder="Enter the lesson content, video notes, or puzzle items..."
                      className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>

                  {lessonFormError && (
                    <p className="text-xs font-medium text-destructive">{lessonFormError}</p>
                  )}

                  <div className="flex flex-wrap justify-between gap-2 pt-2">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => setLessonPreviewMode(true)}
                    >
                      <Eye className="h-4 w-4" />
                      Preview Lesson
                    </Button>
                    <div className="flex gap-2">
                      <Button type="button" variant="outline" onClick={() => setLessonFormOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit">{editingLessonId ? "Save Changes" : "Create Lesson"}</Button>
                    </div>
                  </div>
                </form>
              )}
            </DialogContent>
          </Dialog>

          {/* DIALOG: View / Preview Lesson */}
          <Dialog open={Boolean(viewingLesson)} onOpenChange={() => setViewingLesson(null)}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              {viewingLesson && (
                <>
                  <DialogHeader>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <Badge variant="outline">
                        <LessonTypeIcon type={viewingLesson.type} />
                        {viewingLesson.type}
                      </Badge>
                      <Badge variant="default">{viewingLesson.ageGroup}</Badge>
                      {viewingLesson.ageGroup === "Ages 5–10" && viewingLesson.targetGender && (
                        <Badge variant="secondary">
                          {viewingLesson.targetGender === "All"
                            ? "Male & Female"
                            : viewingLesson.targetGender}
                        </Badge>
                      )}
                      <Badge variant={viewingLesson.status === "published" ? "success" : "amber"}>
                        {viewingLesson.status === "published" ? "Published" : "Draft"}
                      </Badge>
                    </div>
                    <DialogTitle>{viewingLesson.title}</DialogTitle>
                    <DialogDescription>
                      {viewingLesson.category} • Updated {viewingLesson.updatedAt}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-3 text-sm">
                    {isPreviewableImageUrl(viewingLesson.thumbnail) ? (
                      <div className="overflow-hidden rounded-xl border border-border bg-muted/20">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={viewingLesson.thumbnail}
                          alt={viewingLesson.title}
                          className="max-h-52 w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="rounded-xl border border-border bg-muted/40 p-3 text-xs text-muted-foreground">
                        <strong className="text-foreground">Thumbnail:</strong> {viewingLesson.thumbnail}
                      </div>
                    )}

                    <p className="text-foreground/90 leading-relaxed">{viewingLesson.description}</p>

                    {viewingLesson.videoUrl && (
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold flex items-center gap-1.5">
                          <PlayCircle className="h-4 w-4 text-primary" />
                          Lesson Video
                          {viewingLesson.videoFileName && (
                            <span className="text-muted-foreground font-normal">
                              ({viewingLesson.videoFileName})
                            </span>
                          )}
                        </p>
                        {getYouTubeEmbedUrl(viewingLesson.videoUrl) ? (
                          <iframe
                            src={getYouTubeEmbedUrl(viewingLesson.videoUrl) ?? ""}
                            title={viewingLesson.title}
                            className="w-full aspect-video rounded-xl border border-border"
                            allowFullScreen
                          />
                        ) : (
                          <video
                            src={viewingLesson.videoUrl}
                            controls
                            className="w-full max-h-64 rounded-xl border border-border bg-black"
                          />
                        )}
                      </div>
                    )}

                    {viewingLesson.attachmentUrl && (
                      <div className="rounded-xl border border-border bg-muted/30 p-3 space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold flex items-center gap-1.5 truncate">
                            <Paperclip className="h-3.5 w-3.5 text-secondary shrink-0" />
                            {viewingLesson.attachmentName || "Attached File"}
                          </span>
                          <a
                            href={viewingLesson.attachmentUrl}
                            target="_blank"
                            rel="noreferrer"
                            download={viewingLesson.attachmentName || undefined}
                            className="font-semibold text-primary underline shrink-0"
                          >
                            Open / Download
                          </a>
                        </div>
                        {viewingLesson.attachmentType?.startsWith("image/") && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={viewingLesson.attachmentUrl}
                            alt={viewingLesson.attachmentName || "Attached file"}
                            className="max-h-48 rounded-lg border border-border object-contain"
                          />
                        )}
                      </div>
                    )}

                    <div className="rounded-xl border border-border bg-card p-3.5 text-xs leading-relaxed">
                      <p className="font-semibold text-foreground mb-1">Lesson Content</p>
                      <p className="text-muted-foreground whitespace-pre-line">{viewingLesson.content}</p>
                    </div>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>

          {/* DIALOG: Confirm Delete Lesson */}
          <Dialog open={Boolean(deletingLesson)} onOpenChange={() => setDeletingLesson(null)}>
            <DialogContent className="max-w-sm">
              <DialogHeader>
                <DialogTitle>Delete Lesson?</DialogTitle>
                <DialogDescription>
                  Are you sure you want to remove &ldquo;{deletingLesson?.title}&rdquo; from the demo
                  catalog? This only affects local state.
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" onClick={() => setDeletingLesson(null)}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={confirmDeleteLesson}>
                  Delete Lesson
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* DIALOG: Add / Edit Collaboration */}
          <Dialog open={collabFormOpen} onOpenChange={setCollabFormOpen}>
            <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingCollabId ? "Edit Collaboration Post" : "Add Collaboration Post"}
                </DialogTitle>
                <DialogDescription>
                  Feature a verified partner organization, NGO, or women-focused service.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSaveCollab} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold block mb-1">Organization Name</label>
                    <Input
                      value={collabForm.organizationName}
                      onChange={(e) =>
                        setCollabForm((p) => ({ ...p, organizationName: e.target.value }))
                      }
                      placeholder="e.g., Zema Dignity Pads"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Logo / Initials</label>
                    <Input
                      value={collabForm.logo}
                      onChange={(e) => setCollabForm((p) => ({ ...p, logo: e.target.value }))}
                      placeholder="ZD"
                      maxLength={6}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold block mb-1">Category</label>
                    <select
                      value={collabForm.category}
                      onChange={(e) =>
                        setCollabForm((p) => ({
                          ...p,
                          category: e.target.value as CollaborationCategory,
                        }))
                      }
                      className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      {COLLAB_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Status</label>
                    <select
                      value={collabForm.status}
                      onChange={(e) =>
                        setCollabForm((p) => ({ ...p, status: e.target.value as PublishStatus }))
                      }
                      className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1">
                    Product / Service Description
                  </label>
                  <textarea
                    rows={3}
                    value={collabForm.description}
                    onChange={(e) => setCollabForm((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Describe how this partner supports women and families..."
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1">
                    Promotional Image URL / Reference
                  </label>
                  <Input
                    value={collabForm.promotionalImage}
                    onChange={(e) =>
                      setCollabForm((p) => ({ ...p, promotionalImage: e.target.value }))
                    }
                    placeholder="https://images.eswas.demo/partners/promo.webp"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold block mb-1">
                    Website / Contact Information
                  </label>
                  <Input
                    value={collabForm.websiteOrContact}
                    onChange={(e) =>
                      setCollabForm((p) => ({ ...p, websiteOrContact: e.target.value }))
                    }
                    placeholder="https://partner.example.org • contact@partner.example.org"
                  />
                </div>

                {collabFormError && (
                  <p className="text-xs font-medium text-destructive">{collabFormError}</p>
                )}

                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setCollabFormOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    {editingCollabId ? "Save Changes" : "Create Collaboration"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>

          {/* DIALOG: View Collaboration */}
          <Dialog open={Boolean(viewingCollab)} onOpenChange={() => setViewingCollab(null)}>
            <DialogContent className="max-w-lg">
              {viewingCollab && (
                <>
                  <DialogHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-secondary-foreground font-display text-sm font-bold">
                        {viewingCollab.logo.slice(0, 3)}
                      </div>
                      <div>
                        <DialogTitle>{viewingCollab.organizationName}</DialogTitle>
                        <DialogDescription>
                          {viewingCollab.category} • Updated {viewingCollab.updatedAt}
                        </DialogDescription>
                      </div>
                    </div>
                  </DialogHeader>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Badge variant={viewingCollab.status === "published" ? "success" : "amber"}>
                        {viewingCollab.status === "published" ? "Published" : "Draft"}
                      </Badge>
                    </div>
                    <p className="text-foreground/90 leading-relaxed">{viewingCollab.description}</p>
                    <div className="rounded-xl border border-border bg-muted/40 p-3 text-xs space-y-1.5">
                      <p>
                        <strong className="text-foreground">Promotional Image:</strong>{" "}
                        <span className="text-muted-foreground">{viewingCollab.promotionalImage}</span>
                      </p>
                      <p>
                        <strong className="text-foreground">Website / Contact:</strong>{" "}
                        <span className="text-muted-foreground">{viewingCollab.websiteOrContact}</span>
                      </p>
                    </div>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>

          {/* DIALOG: Confirm Delete Collaboration */}
          <Dialog open={Boolean(deletingCollab)} onOpenChange={() => setDeletingCollab(null)}>
            <DialogContent className="max-w-sm">
              <DialogHeader>
                <DialogTitle>Delete Collaboration Post?</DialogTitle>
                <DialogDescription>
                  Are you sure you want to remove &ldquo;{deletingCollab?.organizationName}&rdquo;? This
                  only affects local demo state.
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" onClick={() => setDeletingCollab(null)}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={confirmDeleteCollab}>
                  Delete Post
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </main>
      </div>
    </div>
  );
}
