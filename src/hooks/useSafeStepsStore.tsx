"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { NextIntlClientProvider } from "next-intl";
import { AGE_PROFILES, getInitialProfileForAge } from "@/data";
import { organizeAdultLessonsForTrack } from "@/data/adult";
import { getLessonsForChildPath } from "@/data/child-paths";
import { resolveLocalizedLessons } from "@/data/translations";
import {
  detectBrowserLocale,
  getMessages,
  languageToLocale,
  LOCALE_STORAGE_KEY,
  localeToLanguage,
  normalizeSupportedLanguage,
} from "@/lib/i18n";
import { ragEngine } from "@/lib/rag/retriever";
import { getAllowedAgeSwitchTargets } from "@/lib/age-access";
import {
  applySpaceProgressToLessons,
  createIndexedDBBackend,
  createSpaceRecord,
  LEGACY_CHILD_IDENTITY_STORAGE_KEYS,
  migrateLegacyLocalStorageToSpaces,
  sanitizeParentEducatorRecord,
} from "@/lib/learning-spaces-db";
import {
  createEmptyVaultPayload,
  createEncryptedVault,
  decryptVaultRecordWithKey,
  encryptVaultPayloadWithKey,
  generateOpaqueRecordId,
  unlockEncryptedVault,
  validatePassphraseStrength,
  VaultCryptoError,
} from "@/lib/adult-vault-crypto";
import {
  applyAdultTrackProgressToLessons,
  createIndexedDBVaultBackend,
  inspectLegacyAdultStorage,
  LEGACY_ADULT_STORAGE_KEY,
  LegacyAdultInspection,
} from "@/lib/adult-vault-db";
import {
  applyLessonCompletionToSnapshot,
  applyLessonProgressToSnapshot,
  applyStorybookProgressToMap,
  canAccessLearningSpace,
  createInitialSnapshot,
  getGuestBucketKey,
  GuestProgressBucketKey,
  GuestProgressMap,
  ProgressSnapshot,
  resolveRestorableSpace,
} from "@/lib/learning-spaces-runtime";
import { clearAllEsuasDeviceData } from "@/lib/device-data-clear";
import {
  ACTIVE_SESSION_STORAGE_KEY,
  ACTIVITY_THROTTLE_MS,
  createInactiveSessionState,
  LEGACY_SESSION_LOCAL_KEYS,
  LEGACY_TUTOR_LOCAL_KEYS,
  restoreSessionFromStorage,
  saveSessionDescriptor,
  SessionManagerController,
} from "@/lib/session-manager";
import {
  executeOrderedQuickExit,
  NEUTRAL_EXIT_TITLE,
  RequestGenerationTracker,
} from "@/lib/quick-exit";
import { stopSpeaking } from "@/lib/speech";
import {
  buildMinimizedExternalChatPayload,
  containsSensitiveTutorDisclosure,
  createDefaultTutorConsentState,
  declineTextExternalConsent,
  declineVoiceExternalConsent,
  grantTextExternalConsent,
  grantVoiceExternalConsent,
  sanitizeExternalAiError,
  TutorPrivacyConsentState,
} from "@/lib/ai-tutor-privacy";
import { evaluateSafetyQuizUncertainty } from "@/lib/safety-rules";
import {
  buildInitialTutorGreeting,
  containsPotentialIdentifyingInfo,
  DEFAULT_ACCESSIBILITY,
  DEFAULT_PARENT_EDUCATOR,
  getAnonymousHandle,
  INITIAL_FAMILY_MISSIONS,
  INITIAL_MODERATOR_LOGS,
} from "@/stores/safesteps-helpers";
import { createIndexedDBChildVideoBackend } from "@/lib/child-videos-db";
import {
  AccessibilitySettings,
  AdminChildVideo,
  AdminSupportResource,
  AdultTrack,
  AdultTrackProgress,
  AdultVaultPayload,
  AgeGroup,
  AgeGroupProfile,
  AnonymousLearningSpace,
  BadgeItem,
  ChildAgeBand,
  ChildAvatarId,
  ChildLearningPath,
  ChildProgressRecord,
  CommunityCategory,
  DemoRegistrationInput,
  EthiopianRegion,
  FamilyMission,
  LessonItem,
  LessonStatus,
  LocaleCode,
  ManagedChildProfile,
  ModeratorLogEntry,
  ParentEducatorSettings,
  RegisteredDemoAccount,
  SafetyCoachingAlert,
  SafetyTopicFlag,
  SpaceAvatarId,
  StorybookProgressMap,
  TutorMessage,
  VaultEncryptedRecord,
  VaultNote,
  VoluntarySupportRequest,
} from "@/types/dashboard";

const THEME_KEY = "safesteps_theme_v1";
const ACCESSIBILITY_KEY = "safesteps_accessibility_v1";
const PARENT_KEY = "safesteps_parent_educator_v1";
const TEEN_REGION_KEY = "safesteps_teen_region_v1";
const ADMIN_SUPPORT_KEY = "eswas_admin_support_resources_v1";
const ADMIN_CHILD_VIDEOS_KEY = "eswas_admin_child_videos_v1";
const ACTIVE_SPACE_SESSION_KEY = "eswas_active_space_session_v1";
const GUEST_PROGRESS_SESSION_KEY = "eswas_guest_progress_v1";
const SAVE_INVITE_DISMISSED_KEY = "eswas_save_invite_dismissed_v1";

function mergeSeedLessonsWithSaved(
  seedLessons: LessonItem[],
  savedLessons: LessonItem[] | undefined
): LessonItem[] {
  if (!Array.isArray(savedLessons) || savedLessons.length === 0) {
    return seedLessons;
  }
  const savedById = new Map(savedLessons.map((l) => [l.id, l]));
  const merged = seedLessons.map((seed) => {
    const saved = savedById.get(seed.id);
    if (!saved) return seed;
    return {
      ...seed,
      status: saved.status,
      progressPercent: saved.progressPercent,
    };
  });

  // Unlock any newly appended lesson directly following a completed lesson in the same module/scope
  const prevStatusByKey: Record<string, LessonStatus> = {};
  return merged.map((lesson) => {
    const key = lesson.adultTrackScope ?? lesson.learningPathScope ?? lesson.moduleId;
    const prevStatus = prevStatusByKey[key];
    const nextLesson =
      prevStatus === "completed" && lesson.status === "locked"
        ? { ...lesson, status: "current" as const }
        : lesson;
    prevStatusByKey[key] = nextLesson.status;
    return nextLesson;
  });
}

interface SafeStepsContextValue {
  ageGroup: AgeGroup;
  adultTrack: AdultTrack | null;
  childPath: ChildLearningPath | null;
  selectedTeenRegion: EthiopianRegion;
  profile: AgeGroupProfile;
  allCommunityPostsForModerator: {
    ageGroup: AgeGroup;
    post: AgeGroupProfile["communityPosts"][number];
  }[];
  moderatorLogs: ModeratorLogEntry[];
  accessibility: AccessibilitySettings;
  locale: LocaleCode;
  setLocale: (next: LocaleCode) => void;
  parentEducator: ParentEducatorSettings;
  familyMissions: FamilyMission[];
  safetyAlerts: SafetyCoachingAlert[];
  missedTopicCounts: Record<SafetyTopicFlag, number>;
  isDark: boolean;
  isOnline: boolean;
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;
  searchQuery: string;
  isLoggedOut: boolean;
  hasHydrated: boolean;
  sessionActive: boolean;
  sessionNotice: "expired" | null;
  dismissSessionNotice: () => void;
  recordSessionActivity: () => void;
  endSession: (reason?: "switched" | "expired") => void;
  triggerQuickExit: () => void;
  childSessionLocked: boolean;
  teenSessionLocked: boolean;
  pendingAgeTarget: AgeGroup | null;
  tutorMessages: TutorMessage[];
  isTutorResponding: boolean;
  registeredAccounts: RegisteredDemoAccount[];
  managedChildren: ManagedChildProfile[];
  activeChildId: string | null;
  activeChild: ManagedChildProfile | null;
  childProgressById: Record<string, ChildProgressRecord>;
  learningSpaces: AnonymousLearningSpace[];
  activeSpace: AnonymousLearningSpace | null;
  activeSpaceId: string | null;
  spacesReady: boolean;
  hasCompletedLessonInSession: boolean;
  saveInviteDismissed: boolean;
  dismissSaveInvite: () => void;
  createLearningSpace: (options?: {
    avatarId?: SpaceAvatarId;
    captureGuestProgress?: boolean;
  }) => Promise<AnonymousLearningSpace | null>;
  selectLearningSpace: (spaceId: string) => boolean;
  continueAsGuest: () => void;
  deleteLearningSpace: (spaceId: string) => Promise<void>;
  vaultUnlocked: boolean;
  vaultPayload: AdultVaultPayload | null;
  checkVaultExists: () => Promise<boolean>;
  createAdultVault: (passphrase: string) => Promise<{ ok: boolean; error?: string }>;
  unlockAdultVault: (passphrase: string) => Promise<{ ok: boolean; error?: string }>;
  lockVault: () => void;
  saveCurrentTrackToVault: (track?: AdultTrack) => Promise<boolean>;
  resumeTrackFromVault: (track: AdultTrack) => void;
  saveVaultNote: (input: {
    id?: string;
    title: string;
    content: string;
    track: AdultTrack | "general";
  }) => Promise<boolean>;
  deleteVaultNote: (noteId: string) => Promise<boolean>;
  saveVaultSafetyPlan: (input: {
    id?: string;
    title: string;
    safePlace: string;
    trustedContacts: string;
    importantItems: string;
    steps: string[];
  }) => Promise<boolean>;
  deleteVaultSafetyPlan: (planId: string) => Promise<boolean>;
  deleteVaultTrackProgress: (track: AdultTrack) => Promise<boolean>;
  inspectLegacyAdultData: () => LegacyAdultInspection;
  importLegacyAdultDataToVault: (options: {
    importProgress: boolean;
    importReflections: boolean;
  }) => Promise<{ ok: boolean; error?: string }>;
  deleteEntireVault: () => Promise<void>;
  setAgeGroup: (next: AgeGroup) => void;
  cancelAgeSwitch: () => void;
  confirmAgeSwitchWithPasscode: (code: string) => boolean;
  toggleTheme: () => void;
  toggleOnlineMode: () => void;
  toggleSidebarCollapsed: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  setSearchQuery: (q: string) => void;
  updateAccessibility: (updates: Partial<AccessibilitySettings>) => void;
  updateParentEducator: (updates: Partial<ParentEducatorSettings>) => void;
  updateFamilyProfile: (updates: {
    familyNickname: string;
    childAvatarId: ChildAvatarId;
    childAgeBand: ChildAgeBand;
    childPin?: string;
  }) => void;
  recordQuizAttempt: (lessonId: string, selectedAnswers: Record<string, number>) => void;
  toggleMissionComplete: (missionId: string) => void;
  acknowledgeSafetyAlert: (alertId: string) => void;
  completeLessonQuiz: (lessonId: string) => {
    unlockedNextId: string | null;
    xpGained: number;
    candyGained: number;
    completedModuleTitle: string | null;
  };
  childCandySummary: {
    totalCandies: number;
    awardedLessonIds: string[];
    completedModulesCount: number;
    totalModulesCount: number;
    totalLessonsCount: number;
  };
  updateLessonProgress: (lessonId: string, percent: number) => void;
  activeChildStorybookProgress: StorybookProgressMap;
  updateChildStorybookProgress: (
    bookId: string,
    pageIndex: number,
    totalPages: number
  ) => void;
  savePrivateReflection: (lessonId: string, lessonTitle: string, text: string) => void;
  togglePostReaction: (postId: string) => void;
  addCommunityPost: (
    category: CommunityCategory,
    content: string
  ) => { ok: boolean; error?: string };
  addCommunityComment: (postId: string, text: string) => { ok: boolean; error?: string };
  reportCommunityPost: (postId: string, reason?: string) => void;
  moderateCommunityPost: (
    targetAgeGroup: AgeGroup,
    postId: string,
    decision: "approved" | "removed",
    note: string
  ) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  toggleEventRsvp: (eventId: string) => void;
  submitVoluntarySupportRequest: (
    topic: string,
    preferredChannel: VoluntarySupportRequest["preferredChannel"],
    note: string
  ) => void;
  sendTutorMessage: (
    text: string,
    lessonContextTitle?: string,
    options?: { allowExternal?: boolean }
  ) => Promise<TutorMessage | null>;
  resetTutorChat: () => void;
  tutorConsent: TutorPrivacyConsentState;
  grantTutorTextConsent: () => void;
  declineTutorTextConsent: () => void;
  grantTutorVoiceConsent: () => void;
  declineTutorVoiceConsent: () => void;
  resetTutorConsent: () => void;
  logout: () => void;
  signInAsAgeGroup: (group: AgeGroup) => void;
  unlockChildSession: () => void;
  unlockTeenSession: () => void;
  enterLearningPath: (
    group: AgeGroup,
    track?: AdultTrack | null,
    nextChildPath?: ChildLearningPath | null
  ) => void;
  selectChildPath: (path: ChildLearningPath) => void;
  selectAdultTrack: (track: AdultTrack) => void;
  setSelectedTeenRegion: (region: EthiopianRegion) => void;
  registerDemoProfile: (input: DemoRegistrationInput) => RegisteredDemoAccount;
  selectActiveChild: (childId: string) => void;
  addManagedChild: (input: {
    nickname: string;
    age: number;
    learningPath?: ChildLearningPath;
    gender?: "prefer_not_to_say" | "girl" | "boy";
    avatarId: ChildAvatarId;
    pin?: string;
  }) => ManagedChildProfile;
  setChildLearningPath: (childId: string, path: ChildLearningPath) => void;
  chooseLegacyChildPath: (path: ChildLearningPath) => void;
  getChildCompletionSummary: (childId: string) => {
    completed: number;
    total: number;
    percent: number;
  };
  resetCurrentAgeDemoData: () => void;
  clearAllDeviceData: () => Promise<{ ok: boolean; error?: string }>;
  adminSupportResources: AdminSupportResource[];
  addAdminSupportResource: (
    resource: Omit<AdminSupportResource, "id" | "updatedAt">
  ) => AdminSupportResource;
  updateAdminSupportResource: (
    id: string,
    updates: Partial<Omit<AdminSupportResource, "id">>
  ) => void;
  deleteAdminSupportResource: (id: string) => void;
  adminChildVideos: AdminChildVideo[];
  addAdminChildVideo: (
    video: Omit<AdminChildVideo, "id" | "updatedAt">,
    fileBlob?: Blob | null
  ) => Promise<AdminChildVideo>;
  updateAdminChildVideo: (
    id: string,
    updates: Partial<Omit<AdminChildVideo, "id">>,
    fileBlob?: Blob | null
  ) => Promise<void>;
  deleteAdminChildVideo: (id: string) => Promise<void>;
}

const SafeStepsContext = createContext<SafeStepsContextValue | null>(null);

function deriveChildCandySummary(
  lessons: LessonItem[],
  progressRecord?: ChildProgressRecord
): {
  totalCandies: number;
  awardedLessonIds: string[];
  completedModulesCount: number;
  totalModulesCount: number;
  totalLessonsCount: number;
} {
  const moduleGroups = new Map<string, LessonItem[]>();
  lessons.forEach((l) => {
    const list = moduleGroups.get(l.moduleId) ?? [];
    list.push(l);
    moduleGroups.set(l.moduleId, list);
  });

  const awardedSet = new Set<string>(progressRecord?.awardedCandyLessonIds ?? []);
  lessons.forEach((l) => {
    if (l.status === "completed") {
      awardedSet.add(l.id);
    }
  });

  let completedModulesCount = 0;
  moduleGroups.forEach((groupLessons, modId) => {
    if (groupLessons.length > 0 && groupLessons.every((l) => l.status === "completed")) {
      completedModulesCount += 1;
      awardedSet.add(`mod:${modId}`);
    }
  });

  const completedLessonIds = lessons
    .filter((l) => l.status === "completed")
    .map((l) => l.id);
  const totalCandies = Math.max(
    completedLessonIds.length,
    Array.from(awardedSet).filter((id) => !id.startsWith("mod:")).length
  );

  return {
    totalCandies,
    awardedLessonIds: Array.from(awardedSet),
    completedModulesCount,
    totalModulesCount: moduleGroups.size,
    totalLessonsCount: Math.max(1, lessons.length),
  };
}

export function SafeStepsProvider({ children }: { children: React.ReactNode }) {
  const [ageGroup, setAgeGroupState] = useState<AgeGroup>("child");
  const [adultTrack, setAdultTrack] = useState<AdultTrack | null>(null);
  const [childPath, setChildPath] = useState<ChildLearningPath | null>(null);
  const [selectedTeenRegion, setSelectedTeenRegionState] =
    useState<EthiopianRegion>("Addis Ababa");
  const [profilesByAge, setProfilesByAge] = useState<Record<AgeGroup, AgeGroupProfile>>(() => ({
    child: getInitialProfileForAge("child"),
    teen: getInitialProfileForAge("teen"),
    adult: getInitialProfileForAge("adult"),
  }));
  const [accessibility, setAccessibility] =
    useState<AccessibilitySettings>(DEFAULT_ACCESSIBILITY);
  const [parentEducator, setParentEducator] =
    useState<ParentEducatorSettings>(DEFAULT_PARENT_EDUCATOR);
  const [familyMissions, setFamilyMissions] =
    useState<FamilyMission[]>(INITIAL_FAMILY_MISSIONS);
  const [safetyAlerts, setSafetyAlerts] = useState<SafetyCoachingAlert[]>([]);
  const [missedTopicCounts, setMissedTopicCounts] = useState<
    Record<SafetyTopicFlag, number>
  >({
    unsafe_secrets: 14,
    body_autonomy: 9,
    saying_no: 7,
    respect_protector: 5,
  });
  const [moderatorLogs, setModeratorLogs] =
    useState<ModeratorLogEntry[]>(INITIAL_MODERATOR_LOGS);

  const [isDark, setIsDark] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionNotice, setSessionNotice] = useState<"expired" | null>(null);
  const [childSessionLocked, setChildSessionLocked] = useState(false);
  const [teenSessionLocked, setTeenSessionLocked] = useState(false);
  const [pendingAgeTarget, setPendingAgeTarget] = useState<AgeGroup | null>(null);
  const [registeredAccounts] = useState<RegisteredDemoAccount[]>([]);
  const [managedChildren] = useState<ManagedChildProfile[]>([]);
  const [activeChildId] = useState<string | null>(null);
  const [childProgressById] = useState<Record<string, ChildProgressRecord>>({});
  const [learningSpaces, setLearningSpaces] = useState<AnonymousLearningSpace[]>([]);
  const [activeSpaceId, setActiveSpaceId] = useState<string | null>(null);
  const [spacesReady, setSpacesReady] = useState(false);
  const [guestProgress, setGuestProgress] = useState<GuestProgressMap>({});
  // Guest storybook progress stays in temporary React memory only (never localStorage or IndexedDB)
  const [guestStorybookProgressByBucket, setGuestStorybookProgressByBucket] =
    useState<Partial<Record<GuestProgressBucketKey, StorybookProgressMap>>>({});
  const [hasCompletedLessonInSession, setHasCompletedLessonInSession] = useState(false);
  const [saveInviteDismissed, setSaveInviteDismissed] = useState(false);
  const [adultTrackOverlays, setAdultTrackOverlays] = useState<
    Partial<Record<AdultTrack, AdultTrackProgress>>
  >({});
  const vaultKeyRef = useRef<CryptoKey | null>(null);
  const vaultRecordRef = useRef<VaultEncryptedRecord | null>(null);
  const [vaultPayload, setVaultPayload] = useState<AdultVaultPayload | null>(null);
  const sessionTimerRef = useRef<number | null>(null);
  const lastActivitySignalRef = useRef<number>(0);
  const expireHandlerRef = useRef<() => void>(() => { });
  const vaultTimeoutHandlerRef = useRef<() => void>(() => { });
  const requestTrackerRef = useRef<RequestGenerationTracker>(new RequestGenerationTracker());
  const sessionControllerRef = useRef<SessionManagerController | null>(null);
  if (!sessionControllerRef.current) {
    sessionControllerRef.current = new SessionManagerController({
      onExpire: () => expireHandlerRef.current(),
      onVaultTimeout: () => vaultTimeoutHandlerRef.current(),
    });
  }
  const [isTutorResponding, setIsTutorResponding] = useState(false);
  const [tutorConsent, setTutorConsent] = useState<TutorPrivacyConsentState>(() =>
    createDefaultTutorConsentState()
  );
  const [adminSupportResources, setAdminSupportResources] = useState<
    AdminSupportResource[]
  >([]);
  const [adminChildVideos, setAdminChildVideos] = useState<AdminChildVideo[]>([]);

  const [tutorByAge, setTutorByAge] = useState<Record<AgeGroup, TutorMessage[]>>(() => ({
    child: [buildInitialTutorGreeting(AGE_PROFILES.child, true)],
    teen: [buildInitialTutorGreeting(AGE_PROFILES.teen, true)],
    adult: [buildInitialTutorGreeting(AGE_PROFILES.adult, true)],
  }));

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === "dark") {
        setIsDark(true);
        document.documentElement.classList.add("dark");
      }

      // Remove legacy localStorage session/age flags so fresh browser entry never auto-reopens previous experiences.
      LEGACY_SESSION_LOCAL_KEYS.forEach((key) => localStorage.removeItem(key));
      LEGACY_TUTOR_LOCAL_KEYS.forEach((key) => localStorage.removeItem(key));

      const savedRegion = localStorage.getItem(TEEN_REGION_KEY) as EthiopianRegion | null;
      if (
        savedRegion &&
        ["Addis Ababa", "Amhara", "Oromia", "Afar", "Somali", "Tigray"].includes(savedRegion)
      ) {
        setSelectedTeenRegionState(savedRegion);
      }

      const savedLocale = localStorage.getItem(LOCALE_STORAGE_KEY);
      const savedA11y = localStorage.getItem(ACCESSIBILITY_KEY);
      if (savedA11y) {
        const parsedA11y = JSON.parse(savedA11y) as Partial<AccessibilitySettings>;
        const resolvedLang = savedLocale
          ? localeToLanguage(savedLocale)
          : normalizeSupportedLanguage(parsedA11y.language);
        setAccessibility({
          ...DEFAULT_ACCESSIBILITY,
          ...parsedA11y,
          language: resolvedLang,
        });
      } else {
        const detectedLocale = savedLocale
          ? languageToLocale(savedLocale)
          : detectBrowserLocale();
        setAccessibility({
          ...DEFAULT_ACCESSIBILITY,
          language: localeToLanguage(detectedLocale),
        });
      }

      const savedParent = localStorage.getItem(PARENT_KEY);
      if (savedParent) {
        const parsedParent = JSON.parse(savedParent) as Record<string, unknown>;
        const sanitizedParent = sanitizeParentEducatorRecord(parsedParent) as Partial<ParentEducatorSettings>;
        setParentEducator({
          ...DEFAULT_PARENT_EDUCATOR,
          ...sanitizedParent,
          pinConfigured: false,
          guardianPasscode: "",
          agePasscodes: { ...DEFAULT_PARENT_EDUCATOR.agePasscodes },
          familyNickname: DEFAULT_PARENT_EDUCATOR.familyNickname,
        });
      }

      const rawAdminSupport = localStorage.getItem(ADMIN_SUPPORT_KEY);
      if (rawAdminSupport) {
        const parsedSupport = JSON.parse(rawAdminSupport) as AdminSupportResource[];
        if (Array.isArray(parsedSupport)) {
          setAdminSupportResources(parsedSupport);
        }
      }

      const rawAdminChildVideos = localStorage.getItem(ADMIN_CHILD_VIDEOS_KEY);
      if (rawAdminChildVideos) {
        const parsedVideos = JSON.parse(rawAdminChildVideos) as AdminChildVideo[];
        if (Array.isArray(parsedVideos)) {
          setAdminChildVideos(parsedVideos);
        }
      }

      let restoredSessionStatus: "none" | "restored" | "expired" = "none";
      try {
        const storage = typeof sessionStorage !== "undefined" ? sessionStorage : null;
        const restored = restoreSessionFromStorage(
          storage,
          Date.now(),
          typeof performance !== "undefined" ? performance.now() : null
        );
        restoredSessionStatus = restored.status;
        if (restored.status === "restored" && restored.state.ageGroup) {
          sessionControllerRef.current?.restoreState(restored.state);
          setAgeGroupState(restored.state.ageGroup);
          setChildPath(restored.state.childPath);
          setAdultTrack(restored.state.adultTrack);
          setChildSessionLocked(restored.state.childSessionLocked);
          setTeenSessionLocked(restored.state.teenSessionLocked);
          setSessionActive(true);

          const rawGuest = sessionStorage.getItem(GUEST_PROGRESS_SESSION_KEY);
          if (rawGuest) {
            const parsedGuest = JSON.parse(rawGuest) as GuestProgressMap;
            if (parsedGuest && typeof parsedGuest === "object") {
              setGuestProgress(parsedGuest);
            }
          }
          if (sessionStorage.getItem(SAVE_INVITE_DISMISSED_KEY) === "1") {
            setSaveInviteDismissed(true);
          }
        } else {
          sessionStorage.removeItem(ACTIVE_SPACE_SESSION_KEY);
          sessionStorage.removeItem(GUEST_PROGRESS_SESSION_KEY);
          sessionStorage.removeItem(SAVE_INVITE_DISMISSED_KEY);
          if (restored.status === "expired") {
            setSessionNotice("expired");
          }
        }
      } catch {
        // Ignore sessionStorage errors
      }
      void restoredSessionStatus;
    } catch {
      // Safe fallback to defaults
    } finally {
      setHasHydrated(true);
    }

    let cancelled = false;
    (async () => {
      try {
        const backend = createIndexedDBBackend();
        await migrateLegacyLocalStorageToSpaces(backend, localStorage);
        const spaces = await backend.listSpaces();
        if (cancelled) return;
        setLearningSpaces(spaces);

        const restoredSession = sessionControllerRef.current?.getState();
        const sessionSpaceId =
          restoredSession?.active && typeof sessionStorage !== "undefined"
            ? sessionStorage.getItem(ACTIVE_SPACE_SESSION_KEY)
            : null;
        if (sessionSpaceId) {
          const matched = resolveRestorableSpace(spaces, sessionSpaceId, restoredSession);
          if (matched) {
            setActiveSpaceId(matched.id);
            setAgeGroupState(matched.ageGroup);
            if (matched.ageGroup === "child") {
              setChildPath(matched.childPath);
            }
          } else if (typeof sessionStorage !== "undefined") {
            sessionStorage.removeItem(ACTIVE_SPACE_SESSION_KEY);
          }
        }
      } catch {
        // Safe fallback to Guest Mode if IndexedDB is unavailable
      } finally {
        if (!cancelled) {
          setSpacesReady(true);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Apply font scaling, high-contrast classes, and active locale cleanly on <html>
  const locale = useMemo(
    () => languageToLocale(accessibility.language),
    [accessibility.language]
  );

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = "ltr";
    root.classList.remove("a11y-font-large", "a11y-font-xl", "a11y-high-contrast");
    if (accessibility.fontSize === "large") root.classList.add("a11y-font-large");
    if (accessibility.fontSize === "xl") root.classList.add("a11y-font-xl");
    if (accessibility.highContrast) root.classList.add("a11y-high-contrast");
  }, [accessibility.fontSize, accessibility.highContrast, locale]);

  const persistProfile = useCallback((_group: AgeGroup, _nextProfile: AgeGroupProfile) => {
    // Plaintext profiles (including Adult Guest/Locked progress) are never auto-persisted to localStorage.
    void _group;
    void _nextProfile;
  }, []);

  const updateProfileForGroup = useCallback(
    (group: AgeGroup, updater: (prev: AgeGroupProfile) => AgeGroupProfile) => {
      setProfilesByAge((prevMap) => {
        const updated = updater(prevMap[group]);
        persistProfile(group, updated);
        return { ...prevMap, [group]: updated };
      });
    },
    [persistProfile]
  );

  const updateActiveProfile = useCallback(
    (updater: (prev: AgeGroupProfile) => AgeGroupProfile) => {
      updateProfileForGroup(ageGroup, updater);
    },
    [ageGroup, updateProfileForGroup]
  );

  const clearVaultMemory = useCallback(() => {
    vaultKeyRef.current = null;
    vaultRecordRef.current = null;
    setVaultPayload(null);
    setAdultTrackOverlays({});
    setProfilesByAge((prev) => ({
      ...prev,
      adult: getInitialProfileForAge("adult"),
    }));
    setTutorByAge((prev) => ({
      ...prev,
      adult: [buildInitialTutorGreeting(AGE_PROFILES.adult, isOnline)],
    }));
  }, [isOnline]);

  const clearScheduledSessionTimer = useCallback(() => {
    if (typeof window !== "undefined" && sessionTimerRef.current !== null) {
      window.clearTimeout(sessionTimerRef.current);
      sessionTimerRef.current = null;
    }
  }, []);

  const clearTemporaryStorageAndLocalSessionKeys = useCallback(() => {
    try {
      if (typeof sessionStorage !== "undefined") {
        sessionStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
        sessionStorage.removeItem(ACTIVE_SPACE_SESSION_KEY);
        sessionStorage.removeItem(GUEST_PROGRESS_SESSION_KEY);
        sessionStorage.removeItem(SAVE_INVITE_DISMISSED_KEY);
      }
      if (typeof localStorage !== "undefined") {
        LEGACY_SESSION_LOCAL_KEYS.forEach((key) => localStorage.removeItem(key));
        LEGACY_TUTOR_LOCAL_KEYS.forEach((key) => localStorage.removeItem(key));
        LEGACY_CHILD_IDENTITY_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
      }
    } catch {
      // Ignore storage cleanup errors
    }
  }, []);

  const performSessionCleanup = useCallback(
    (reason: "switched" | "expired") => {
      requestTrackerRef.current.cancelAll();
      stopSpeaking();
      setIsTutorResponding(false);
      clearScheduledSessionTimer();
      clearVaultMemory();
      sessionControllerRef.current?.restoreState(createInactiveSessionState());
      clearTemporaryStorageAndLocalSessionKeys();

      setSessionActive(false);
      setSessionNotice(reason === "expired" ? "expired" : null);
      setActiveSpaceId(null);
      setGuestProgress({});
      setGuestStorybookProgressByBucket({});
      setHasCompletedLessonInSession(false);
      setSaveInviteDismissed(false);
      setChildPath(null);
      setAdultTrack(null);
      setChildSessionLocked(false);
      setTeenSessionLocked(false);
      setPendingAgeTarget(null);
      setSearchQuery("");
      setMobileMenuOpen(false);
      setIsLoggedOut(false);
      setAgeGroupState("child");
      setProfilesByAge({
        child: getInitialProfileForAge("child"),
        teen: getInitialProfileForAge("teen"),
        adult: getInitialProfileForAge("adult"),
      });
      setTutorByAge({
        child: [buildInitialTutorGreeting(AGE_PROFILES.child, isOnline)],
        teen: [buildInitialTutorGreeting(AGE_PROFILES.teen, isOnline)],
        adult: [buildInitialTutorGreeting(AGE_PROFILES.adult, isOnline)],
      });
      setTutorConsent(createDefaultTutorConsentState());
    },
    [clearScheduledSessionTimer, clearTemporaryStorageAndLocalSessionKeys, clearVaultMemory, isOnline]
  );

  expireHandlerRef.current = () => {
    performSessionCleanup("expired");
  };
  vaultTimeoutHandlerRef.current = () => {
    clearVaultMemory();
  };

  const rescheduleSessionTimer = useCallback(() => {
    clearScheduledSessionTimer();
    if (typeof window === "undefined") return;
    const controller = sessionControllerRef.current;
    if (!controller || !controller.getState().active) return;
    const evalResult = controller.evaluateNow();
    if (!controller.getState().active || evalResult.nextWakeupDelayMs === null) return;
    const delayMs = Math.max(0, Math.min(evalResult.nextWakeupDelayMs, 2_147_483_647));
    sessionTimerRef.current = window.setTimeout(() => {
      sessionTimerRef.current = null;
      sessionControllerRef.current?.evaluateNow();
      rescheduleSessionTimer();
    }, delayMs);
  }, [clearScheduledSessionTimer]);

  const lockVault = useCallback(() => {
    clearVaultMemory();
    sessionControllerRef.current?.markVaultLocked();
    rescheduleSessionTimer();
  }, [clearVaultMemory, rescheduleSessionTimer]);

  const endSession = useCallback(
    (reason: "switched" | "expired" = "switched") => {
      performSessionCleanup(reason);
    },
    [performSessionCleanup]
  );

  const dismissSessionNotice = useCallback(() => {
    setSessionNotice(null);
  }, []);

  const triggerQuickExit = useCallback(() => {
    executeOrderedQuickExit({
      cancelPendingRequests: () => {
        requestTrackerRef.current.cancelAll();
        setIsTutorResponding(false);
      },
      stopAudio: () => {
        stopSpeaking();
      },
      lockVault,
      endSession: () => {
        performSessionCleanup("switched");
      },
      navigateNeutral: (targetPath) => {
        if (typeof document !== "undefined") {
          document.title = NEUTRAL_EXIT_TITLE;
        }
        if (typeof window !== "undefined") {
          window.location.replace(targetPath);
        }
      },
    });
  }, [lockVault, performSessionCleanup]);

  const recordSessionActivity = useCallback(() => {
    const controller = sessionControllerRef.current;
    if (!controller || !controller.getState().active) return;
    const evalResult = controller.recordActivity();
    if (!controller.getState().active || evalResult.sessionExpired) {
      return;
    }
    if (typeof sessionStorage !== "undefined") {
      saveSessionDescriptor(sessionStorage, controller.getState());
    }
    rescheduleSessionTimer();
  }, [rescheduleSessionTimer]);

  useEffect(() => {
    if (ageGroup !== "adult" && (vaultKeyRef.current || vaultPayload !== null)) {
      lockVault();
    }
  }, [ageGroup, lockVault, vaultPayload]);

  useEffect(() => {
    if (!hasHydrated) return;
    if (sessionActive) {
      rescheduleSessionTimer();
    } else {
      clearScheduledSessionTimer();
    }
    return () => {
      clearScheduledSessionTimer();
    };
  }, [clearScheduledSessionTimer, hasHydrated, rescheduleSessionTimer, sessionActive]);

  useEffect(() => {
    if (!hasHydrated) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        sessionControllerRef.current?.handleVisibilityHidden();
        if (vaultKeyRef.current || vaultPayload !== null) {
          lockVault();
        }
      } else {
        sessionControllerRef.current?.evaluateNow();
        rescheduleSessionTimer();
      }
    };

    const handleBackgroundFreeze = () => {
      sessionControllerRef.current?.handleVisibilityHidden();
      if (vaultKeyRef.current || vaultPayload !== null) {
        lockVault();
      }
    };

    const handleFocusCheck = () => {
      sessionControllerRef.current?.evaluateNow();
      rescheduleSessionTimer();
    };

    const handleMeaningfulInteraction = () => {
      if (!sessionControllerRef.current?.getState().active) return;
      const now = Date.now();
      if (now - lastActivitySignalRef.current < ACTIVITY_THROTTLE_MS) {
        return;
      }
      lastActivitySignalRef.current = now;
      recordSessionActivity();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("freeze", handleBackgroundFreeze);
    window.addEventListener("pagehide", handleBackgroundFreeze);
    window.addEventListener("focus", handleFocusCheck);
    window.addEventListener("pageshow", handleFocusCheck);

    if (sessionActive) {
      window.addEventListener("pointerdown", handleMeaningfulInteraction, { passive: true });
      window.addEventListener("keydown", handleMeaningfulInteraction, { passive: true });
      window.addEventListener("touchstart", handleMeaningfulInteraction, { passive: true });
      window.addEventListener("scroll", handleMeaningfulInteraction, { passive: true });
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("freeze", handleBackgroundFreeze);
      window.removeEventListener("pagehide", handleBackgroundFreeze);
      window.removeEventListener("focus", handleFocusCheck);
      window.removeEventListener("pageshow", handleFocusCheck);
      window.removeEventListener("pointerdown", handleMeaningfulInteraction);
      window.removeEventListener("keydown", handleMeaningfulInteraction);
      window.removeEventListener("touchstart", handleMeaningfulInteraction);
      window.removeEventListener("scroll", handleMeaningfulInteraction);
    };
  }, [hasHydrated, lockVault, recordSessionActivity, rescheduleSessionTimer, sessionActive, vaultPayload]);

  const applyAgeGroupSwitch = useCallback(
    (next: AgeGroup) => {
      if (next !== "adult") {
        lockVault();
      }
      setAgeGroupState(next);
      setSearchQuery("");
      setMobileMenuOpen(false);
      setIsLoggedOut(false);
      setPendingAgeTarget(null);
      setSessionActive(true);
      if (sessionControllerRef.current) {
        const nextState = sessionControllerRef.current.startSession({
          ageGroup: next,
          childPath: next === "child" ? childPath : null,
          adultTrack: next === "adult" ? adultTrack : null,
        });
        if (typeof sessionStorage !== "undefined") {
          saveSessionDescriptor(sessionStorage, nextState);
        }
        rescheduleSessionTimer();
      }
    },
    [adultTrack, childPath, lockVault, rescheduleSessionTimer]
  );

  const setAgeGroup = useCallback(
    (next: AgeGroup) => {
      if (next === ageGroup && !isLoggedOut) {
        setMobileMenuOpen(false);
        return;
      }
      const allowed = getAllowedAgeSwitchTargets(ageGroup);
      if (!allowed.includes(next)) {
        setMobileMenuOpen(false);
        return;
      }
      applyAgeGroupSwitch(next);
      if (next === "child") {
        setChildSessionLocked(true);
      } else if (next === "teen") {
        setTeenSessionLocked(true);
      }
    },
    [ageGroup, applyAgeGroupSwitch, isLoggedOut]
  );

  const cancelAgeSwitch = useCallback(() => {
    setPendingAgeTarget(null);
  }, []);

  const confirmAgeSwitchWithPasscode = useCallback((_code: string) => {
    void _code;
    return false;
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
        localStorage.setItem(THEME_KEY, "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem(THEME_KEY, "light");
      }
      return next;
    });
  }, []);

  const toggleOnlineMode = useCallback(() => {
    setIsOnline((prev) => !prev);
  }, []);

  const toggleSidebarCollapsed = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const updateAccessibility = useCallback((updates: Partial<AccessibilitySettings>) => {
    setAccessibility((prev) => {
      const normalizedLang = updates.language
        ? normalizeSupportedLanguage(updates.language)
        : prev.language;
      const next = { ...prev, ...updates, language: normalizedLang };
      try {
        localStorage.setItem(ACCESSIBILITY_KEY, JSON.stringify(next));
        localStorage.setItem(LOCALE_STORAGE_KEY, languageToLocale(normalizedLang));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const setLocale = useCallback(
    (nextLocale: LocaleCode) => {
      updateAccessibility({ language: localeToLanguage(nextLocale) });
    },
    [updateAccessibility]
  );

  const updateParentEducator = useCallback((updates: Partial<ParentEducatorSettings>) => {
    setParentEducator((prev) => {
      const next: ParentEducatorSettings = {
        ...prev,
        ...updates,
        pinConfigured: false,
        guardianPasscode: "",
        agePasscodes: { ...DEFAULT_PARENT_EDUCATOR.agePasscodes },
        familyNickname: DEFAULT_PARENT_EDUCATOR.familyNickname,
      };
      try {
        const sanitized = sanitizeParentEducatorRecord(
          next as unknown as Record<string, unknown>
        );
        localStorage.setItem(PARENT_KEY, JSON.stringify(sanitized));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const activeSpace = useMemo(() => {
    if (!activeSpaceId) return null;
    const found = learningSpaces.find((s) => s.id === activeSpaceId) ?? null;
    return canAccessLearningSpace(found, { ageGroup, childPath }) ? found : null;
  }, [activeSpaceId, ageGroup, childPath, learningSpaces]);

  const activeChild: ManagedChildProfile | null = null;

  const persistGuestProgressMap = useCallback((nextMap: GuestProgressMap) => {
    try {
      sessionStorage.setItem(GUEST_PROGRESS_SESSION_KEY, JSON.stringify(nextMap));
    } catch {
      // Ignore sessionStorage errors
    }
  }, []);

  const activeChildStorybookProgress = useMemo<StorybookProgressMap>(() => {
    if (activeSpace && activeSpace.ageGroup === "child") {
      return activeSpace.storybookProgressById ?? {};
    }
    const bucketKey = getGuestBucketKey("child", childPath);
    return guestStorybookProgressByBucket[bucketKey] ?? {};
  }, [activeSpace, childPath, guestStorybookProgressByBucket]);

  const currentChildSnapshot = useMemo<ProgressSnapshot>(() => {
    if (activeSpace && activeSpace.ageGroup === "child") {
      return activeSpace;
    }
    const bucketKey = getGuestBucketKey("child", childPath);
    return (
      guestProgress[bucketKey] ??
      createInitialSnapshot("child", profilesByAge.child)
    );
  }, [activeSpace, childPath, guestProgress, profilesByAge.child]);

  const currentTeenSnapshot = useMemo<ProgressSnapshot>(() => {
    if (activeSpace && activeSpace.ageGroup === "teen") {
      return activeSpace;
    }
    return (
      guestProgress.teen ??
      createInitialSnapshot("teen", profilesByAge.teen)
    );
  }, [activeSpace, guestProgress.teen, profilesByAge.teen]);

  const activeChildProfile = useMemo<AgeGroupProfile>(() => {
    const base = profilesByAge.child;

    const buildModuleBadges = (lessons: LessonItem[], baseBadges: BadgeItem[]) => {
      const moduleMap = new Map<string, { title: string; lessons: LessonItem[] }>();
      lessons.forEach((l) => {
        const entry = moduleMap.get(l.moduleId) ?? { title: l.moduleTitle, lessons: [] };
        entry.lessons.push(l);
        moduleMap.set(l.moduleId, entry);
      });

      const moduleBadges: BadgeItem[] = [];
      moduleMap.forEach((entry, modId) => {
        if (entry.lessons.length > 0 && entry.lessons.every((l) => l.status === "completed")) {
          moduleBadges.push({
            id: `mod-badge-${modId}`,
            title: `${entry.title.replace(/^Module \d+:\s*/i, "")} Star`,
            description: `Completed all lessons in ${entry.title}.`,
            earned: true,
            earnedDate: "Unlocked",
            iconName: "award",
            xpBonus: 50,
          });
        }
      });
      return [...baseBadges, ...moduleBadges];
    };

    const effectivePath = activeSpace?.ageGroup === "child" ? activeSpace.childPath : childPath;
    const baseLessons = getLessonsForChildPath(effectivePath);
    const mergedLessons = applySpaceProgressToLessons(baseLessons, {
      ...currentChildSnapshot,
      ageGroup: "child",
      childPath: effectivePath,
    });
    const xpTotal = currentChildSnapshot.xpTotal;
    const earnedSet = new Set(currentChildSnapshot.earnedBadgeIds);
    const completedCount = mergedLessons.filter((l) => l.status === "completed").length;
    const updatedBaseBadges = base.badges.map((b) => ({
      ...b,
      earned: earnedSet.has(b.id) || (b.id === "cb-3" && completedCount >= 2),
    }));
    return {
      ...base,
      displayName: activeSpace ? activeSpace.label : base.displayName,
      learnerFirstName: activeSpace ? activeSpace.label : base.learnerFirstName,
      avatarInitials: activeSpace ? "LS" : base.avatarInitials,
      xpTotal,
      level: Math.max(1, Math.floor(xpTotal / 250) + 1),
      xpToNextLevel: (Math.floor(xpTotal / 250) + 1) * 250,
      lessons: mergedLessons,
      badges: buildModuleBadges(mergedLessons, updatedBaseBadges),
    };
  }, [activeSpace, childPath, currentChildSnapshot, profilesByAge.child]);

  const activeTeenProfile = useMemo<AgeGroupProfile>(() => {
    const base = profilesByAge.teen;
    const resolvedLessons = applySpaceProgressToLessons(base.lessons, {
      ...currentTeenSnapshot,
      ageGroup: "teen",
      childPath: null,
    });
    const earnedSet = new Set(currentTeenSnapshot.earnedBadgeIds);
    const completedCount = resolvedLessons.filter((l) => l.status === "completed").length;
    const xpTotal = currentTeenSnapshot.xpTotal;
    return {
      ...base,
      displayName: activeSpace?.ageGroup === "teen" ? activeSpace.label : base.displayName,
      learnerFirstName:
        activeSpace?.ageGroup === "teen" ? activeSpace.label : base.learnerFirstName,
      avatarInitials: activeSpace?.ageGroup === "teen" ? "TS" : base.avatarInitials,
      xpTotal,
      level: xpTotal >= base.xpToNextLevel ? base.level + 1 : base.level,
      lessons: resolvedLessons,
      badges: base.badges.map((b) => ({
        ...b,
        earned: earnedSet.has(b.id) || (b.id.endsWith("-3") && completedCount >= 2),
      })),
    };
  }, [activeSpace, currentTeenSnapshot, profilesByAge.teen]);

  const childCandySummary = useMemo(() => {
    const progressForCandy: ChildProgressRecord = {
      lessonStatusById: {},
      lessonPercentById: currentChildSnapshot.lessonProgressById,
      xpTotal: currentChildSnapshot.xpTotal,
      earnedBadgeIds: currentChildSnapshot.earnedBadgeIds,
      awardedCandyLessonIds: currentChildSnapshot.awardedCandyModuleIds,
    };
    return deriveChildCandySummary(activeChildProfile.lessons, progressForCandy);
  }, [activeChildProfile.lessons, currentChildSnapshot]);

  const activeAdultProfile = useMemo<AgeGroupProfile>(() => {
    const base = profilesByAge.adult;
    const effectiveTrack = adultTrack ?? "campus-work";
    const organized = organizeAdultLessonsForTrack(base.lessons, effectiveTrack);
    const overlay = adultTrackOverlays[effectiveTrack] ?? null;
    const filteredLessons = applyAdultTrackProgressToLessons(organized, overlay);
    const xpTotal = overlay ? overlay.xpTotal : base.xpTotal;
    const earnedSet = new Set(overlay ? overlay.earnedBadgeIds : []);
    const completedCount = filteredLessons.filter((l) => l.status === "completed").length;
    return {
      ...base,
      xpTotal,
      level: xpTotal >= base.xpToNextLevel ? base.level + 1 : base.level,
      lessons: filteredLessons,
      badges: base.badges.map((b) => ({
        ...b,
        earned: b.earned || earnedSet.has(b.id) || (b.id.endsWith("-3") && completedCount >= 2),
      })),
    };
  }, [adultTrack, adultTrackOverlays, profilesByAge.adult]);

  const activeProfile = useMemo<AgeGroupProfile>(() => {
    const raw =
      ageGroup === "child"
        ? activeChildProfile
        : ageGroup === "teen"
          ? activeTeenProfile
          : activeAdultProfile;
    if (locale === "en") return raw;
    return {
      ...raw,
      lessons: resolveLocalizedLessons(raw.lessons, locale),
    };
  }, [activeAdultProfile, activeChildProfile, activeTeenProfile, ageGroup, locale]);

  const completeLessonQuiz = useCallback(
    (lessonId: string) => {
      let unlockedNextId: string | null = null;
      let xpGained = 0;
      let candyGained = 0;
      let completedModuleTitle: string | null = null;

      // Unlock matching Family Mission if this is a child level
      setFamilyMissions((prevMissions) =>
        prevMissions.map((m) => (m.lessonId === lessonId ? { ...m, unlocked: true } : m))
      );

      if (ageGroup === "child" || ageGroup === "teen") {
        const currentSnapshot =
          ageGroup === "child" ? currentChildSnapshot : currentTeenSnapshot;
        const activeLessons =
          ageGroup === "child"
            ? activeChildProfile.lessons
            : activeTeenProfile.lessons;
        const result = applyLessonCompletionToSnapshot(
          currentSnapshot,
          activeLessons,
          lessonId,
          ageGroup
        );

        if (activeSpace && activeSpace.ageGroup === ageGroup) {
          const updatedSpace: AnonymousLearningSpace = {
            ...activeSpace,
            ...result.nextSnapshot,
            updatedAt: new Date().toISOString(),
          };
          setLearningSpaces((prev) =>
            prev.map((s) => (s.id === updatedSpace.id ? updatedSpace : s))
          );
          void createIndexedDBBackend()
            .putSpace(updatedSpace)
            .catch(() => undefined);
        } else {
          const bucketKey = getGuestBucketKey(
            ageGroup,
            ageGroup === "child" ? childPath : null
          );
          setGuestProgress((prev) => {
            const nextMap: GuestProgressMap = {
              ...prev,
              [bucketKey]: result.nextSnapshot,
            };
            persistGuestProgressMap(nextMap);
            return nextMap;
          });
          setHasCompletedLessonInSession(true);
        }

        return {
          unlockedNextId: result.unlockedNextId,
          xpGained: result.xpGained,
          candyGained: result.candyGained,
          completedModuleTitle: result.completedModuleTitle,
        };
      }

      if (ageGroup === "adult") {
        const effectiveTrack = adultTrack ?? "campus-work";
        const organized = organizeAdultLessonsForTrack(
          profilesByAge.adult.lessons,
          effectiveTrack
        );
        const existingOverlay = adultTrackOverlays[effectiveTrack];
        const currentLessons = applyAdultTrackProgressToLessons(
          organized,
          existingOverlay ?? null
        );
        const targetIndex = currentLessons.findIndex((l) => l.id === lessonId);
        if (targetIndex === -1) {
          return {
            unlockedNextId: null,
            xpGained: 0,
            candyGained: 0,
            completedModuleTitle: null,
          };
        }

        const targetLesson = currentLessons[targetIndex];
        const wasAlreadyCompleted = targetLesson.status === "completed";
        xpGained = wasAlreadyCompleted ? 0 : targetLesson.xpReward;

        const nextTarget =
          currentLessons
            .slice(targetIndex + 1)
            .find(
              (l) =>
                l.status === "locked" &&
                (l.adultTrackScope ?? "shared") ===
                (targetLesson.adultTrackScope ?? "shared")
            ) ?? currentLessons.slice(targetIndex + 1).find((l) => l.status === "locked");

        if (nextTarget && nextTarget.status === "locked") {
          unlockedNextId = nextTarget.id;
        }

        const completedIds = new Set(
          existingOverlay?.completedLessonIds ??
          currentLessons.filter((l) => l.status === "completed").map((l) => l.id)
        );
        completedIds.add(lessonId);

        const unlockedIds = new Set(
          existingOverlay?.unlockedLessonIds ??
          currentLessons.filter((l) => l.status === "current").map((l) => l.id)
        );
        if (unlockedNextId) {
          unlockedIds.add(unlockedNextId);
        }

        const progressById: Record<string, number> = {
          ...(existingOverlay?.lessonProgressById ?? {}),
          [lessonId]: 100,
        };
        if (unlockedNextId) {
          progressById[unlockedNextId] = Math.max(
            progressById[unlockedNextId] ?? 0,
            10
          );
        }

        const earnedBadges = new Set(
          existingOverlay?.earnedBadgeIds ??
          profilesByAge.adult.badges.filter((b) => b.earned).map((b) => b.id)
        );
        if (completedIds.size >= 2) {
          earnedBadges.add("ab-3");
        }

        const baseXp = existingOverlay?.xpTotal ?? profilesByAge.adult.xpTotal;
        const nextOverlay: AdultTrackProgress = {
          completedLessonIds: Array.from(completedIds),
          lessonProgressById: progressById,
          unlockedLessonIds: Array.from(unlockedIds),
          xpTotal: baseXp + xpGained,
          earnedBadgeIds: Array.from(earnedBadges),
          savedAt: new Date().toISOString(),
        };

        // Ephemeral in-memory overlay only (never silently written to unencrypted storage)
        setAdultTrackOverlays((prev) => ({
          ...prev,
          [effectiveTrack]: nextOverlay,
        }));
      }

      return { unlockedNextId, xpGained, candyGained, completedModuleTitle };
    },
    [
      activeChildProfile.lessons,
      activeSpace,
      activeTeenProfile.lessons,
      adultTrack,
      adultTrackOverlays,
      ageGroup,
      childPath,
      currentChildSnapshot,
      currentTeenSnapshot,
      persistGuestProgressMap,
      profilesByAge.adult,
    ]
  );

  const updateFamilyProfile = useCallback(
    (updates: {
      familyNickname: string;
      childAvatarId: ChildAvatarId;
      childAgeBand: ChildAgeBand;
      childPin?: string;
    }) => {
      // Checkpoint 7.1: Never persist nicknames or plaintext PINs for child profiles.
      void updates.familyNickname;
      void updates.childPin;
      updateParentEducator({
        pinConfigured: false,
        familyNickname: "",
        childAvatarId: updates.childAvatarId,
        childAgeBand: updates.childAgeBand,
        guardianPasscode: "",
        agePasscodes: {
          child: "",
          teen: "",
          adult: "",
        },
      });
      updateProfileForGroup("child", (prev) => ({
        ...prev,
        ageRangeLabel: `Ages ${updates.childAgeBand}`,
      }));
    },
    [updateParentEducator, updateProfileForGroup]
  );

  const recordQuizAttempt = useCallback(
    (lessonId: string, selectedAnswers: Record<string, number>) => {
      const lesson = activeProfile.lessons.find((l) => l.id === lessonId);
      if (!lesson) return;

      // Update anonymous aggregate missed topic counts
      lesson.quiz.forEach((q) => {
        if (q.safetyTopic && selectedAnswers[q.id] !== q.correctIndex) {
          setMissedTopicCounts((prev) => ({
            ...prev,
            [q.safetyTopic!]: (prev[q.safetyTopic!] ?? 0) + 1,
          }));
        }
      });

      // Rule-based uncertainty check (no AI)
      const evalResult = evaluateSafetyQuizUncertainty(lesson.quiz, selectedAnswers);
      if (evalResult.needsParentChat && evalResult.flaggedTopic) {
        setSafetyAlerts((prev) => {
          const alreadyExists = prev.some(
            (a) => a.topic === evalResult.flaggedTopic && !a.acknowledged
          );
          if (alreadyExists) return prev;
          return [
            {
              id: `alert-${Date.now()}`,
              topic: evalResult.flaggedTopic!,
              title: evalResult.coachingTitle,
              tip: evalResult.coachingTip,
              createdAt: "Just now",
              acknowledged: false,
            },
            ...prev,
          ];
        });
      }
    },
    [activeProfile.lessons]
  );

  const toggleMissionComplete = useCallback(
    (missionId: string) => {
      setFamilyMissions((prev) =>
        prev.map((m) => {
          if (m.id !== missionId) return m;
          const nextCompleted = !m.completed;
          updateParentEducator({
            familyStreakWeeks: Math.max(
              0,
              parentEducator.familyStreakWeeks + (nextCompleted ? 1 : -1)
            ),
          });
          return { ...m, completed: nextCompleted };
        })
      );
    },
    [parentEducator.familyStreakWeeks, updateParentEducator]
  );

  const acknowledgeSafetyAlert = useCallback((alertId: string) => {
    setSafetyAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, acknowledged: true } : a))
    );
  }, []);

  const updateLessonProgress = useCallback(
    (lessonId: string, percent: number) => {
      if (ageGroup === "child" || ageGroup === "teen") {
        const currentSnapshot =
          ageGroup === "child" ? currentChildSnapshot : currentTeenSnapshot;
        const nextSnapshot = applyLessonProgressToSnapshot(
          currentSnapshot,
          lessonId,
          percent
        );
        if (nextSnapshot === currentSnapshot) return;

        if (activeSpace && activeSpace.ageGroup === ageGroup) {
          const updatedSpace: AnonymousLearningSpace = {
            ...activeSpace,
            ...nextSnapshot,
            updatedAt: new Date().toISOString(),
          };
          setLearningSpaces((prev) =>
            prev.map((s) => (s.id === updatedSpace.id ? updatedSpace : s))
          );
          void createIndexedDBBackend()
            .putSpace(updatedSpace)
            .catch(() => undefined);
        } else {
          const bucketKey = getGuestBucketKey(
            ageGroup,
            ageGroup === "child" ? childPath : null
          );
          setGuestProgress((prev) => {
            const nextMap: GuestProgressMap = {
              ...prev,
              [bucketKey]: nextSnapshot,
            };
            persistGuestProgressMap(nextMap);
            return nextMap;
          });
        }
        return;
      }

      if (ageGroup === "adult") {
        const effectiveTrack = adultTrack ?? "campus-work";
        const organized = organizeAdultLessonsForTrack(
          profilesByAge.adult.lessons,
          effectiveTrack
        );
        const existingOverlay = adultTrackOverlays[effectiveTrack];
        const currentLessons = applyAdultTrackProgressToLessons(
          organized,
          existingOverlay ?? null
        );
        const target = currentLessons.find((l) => l.id === lessonId);
        if (!target || target.status === "completed") return;
        const prevPct = existingOverlay?.lessonProgressById[lessonId] ?? target.progressPercent;
        if (percent <= prevPct) return;

        const baseOverlay: AdultTrackProgress = existingOverlay ?? {
          completedLessonIds: currentLessons
            .filter((l) => l.status === "completed")
            .map((l) => l.id),
          lessonProgressById: {},
          unlockedLessonIds: currentLessons
            .filter((l) => l.status === "current")
            .map((l) => l.id),
          xpTotal: profilesByAge.adult.xpTotal,
          earnedBadgeIds: profilesByAge.adult.badges
            .filter((b) => b.earned)
            .map((b) => b.id),
          savedAt: new Date().toISOString(),
        };

        setAdultTrackOverlays((prev) => ({
          ...prev,
          [effectiveTrack]: {
            ...baseOverlay,
            lessonProgressById: {
              ...baseOverlay.lessonProgressById,
              [lessonId]: percent,
            },
            savedAt: new Date().toISOString(),
          },
        }));
      }
    },
    [
      activeSpace,
      adultTrack,
      adultTrackOverlays,
      ageGroup,
      childPath,
      currentChildSnapshot,
      currentTeenSnapshot,
      persistGuestProgressMap,
      profilesByAge.adult.badges,
      profilesByAge.adult.lessons,
      profilesByAge.adult.xpTotal,
    ]
  );

  const updateChildStorybookProgress = useCallback(
    (bookId: string, pageIndex: number, totalPages: number) => {
      if (activeSpace && activeSpace.ageGroup === "child") {
        const nextMap = applyStorybookProgressToMap(
          activeSpace.storybookProgressById,
          bookId,
          pageIndex,
          totalPages
        );
        if (nextMap === (activeSpace.storybookProgressById ?? {})) return;
        const updatedSpace: AnonymousLearningSpace = {
          ...activeSpace,
          storybookProgressById: nextMap,
          updatedAt: new Date().toISOString(),
        };
        setLearningSpaces((prev) =>
          prev.map((s) => (s.id === updatedSpace.id ? updatedSpace : s))
        );
        void createIndexedDBBackend()
          .putSpace(updatedSpace)
          .catch(() => undefined);
        return;
      }

      const bucketKey = getGuestBucketKey("child", childPath);
      setGuestStorybookProgressByBucket((prev) => {
        const prevMap = prev[bucketKey];
        const nextMap = applyStorybookProgressToMap(prevMap, bookId, pageIndex, totalPages);
        if (nextMap === (prevMap ?? {})) return prev;
        return {
          ...prev,
          [bucketKey]: nextMap,
        };
      });
    },
    [activeSpace, childPath]
  );

  const savePrivateReflection = useCallback(
    (lessonId: string, lessonTitle: string, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      updateActiveProfile((prev) => ({
        ...prev,
        privateReflections: [
          {
            id: `ref-${Date.now()}`,
            lessonId,
            lessonTitle,
            text: trimmed,
            savedAt: "Today (Private)",
          },
          ...prev.privateReflections,
        ],
      }));
    },
    [updateActiveProfile]
  );

  const togglePostReaction = useCallback(
    (postId: string) => {
      updateActiveProfile((prev) => ({
        ...prev,
        communityPosts: prev.communityPosts.map((p) =>
          p.id === postId
            ? {
              ...p,
              userReacted: !p.userReacted,
              reactions: p.userReacted ? Math.max(0, p.reactions - 1) : p.reactions + 1,
            }
            : p
        ),
      }));
    },
    [updateActiveProfile]
  );

  const addCommunityPost = useCallback(
    (category: CommunityCategory, content: string): { ok: boolean; error?: string } => {
      const trimmed = content.trim();
      if (!trimmed) return { ok: false, error: "Please write a message first." };
      if (ageGroup === "child") {
        return {
          ok: false,
          error: "Children's Kindness Corner is read-only to keep young learners protected.",
        };
      }

      const piiIssue = containsPotentialIdentifyingInfo(trimmed);
      if (piiIssue) {
        return { ok: false, error: piiIssue };
      }

      const handle = getAnonymousHandle(ageGroup, "post");
      updateActiveProfile((prev) => ({
        ...prev,
        communityPosts: [
          {
            id: `post-${Date.now()}`,
            anonymousAuthor: handle,
            avatarColor: ageGroup === "adult" ? "bg-secondary" : "bg-primary",
            category,
            content: trimmed,
            reactions: 0,
            userReacted: false,
            commentCount: 0,
            timestamp: "Pending Review (Demo)",
            moderationStatus: "pending",
            comments: [],
          },
          ...prev.communityPosts,
        ],
        badges: prev.badges.map((b) =>
          b.title === "Community Contributor" && !b.earned
            ? { ...b, earned: true, earnedDate: "Today" }
            : b
        ),
      }));

      return { ok: true };
    },
    [ageGroup, updateActiveProfile]
  );

  const addCommunityComment = useCallback(
    (postId: string, text: string): { ok: boolean; error?: string } => {
      const trimmed = text.trim();
      if (!trimmed) return { ok: false, error: "Reply cannot be empty." };
      if (ageGroup === "child") {
        return { ok: false, error: "Comments are disabled in the protected children's space." };
      }
      const piiIssue = containsPotentialIdentifyingInfo(trimmed);
      if (piiIssue) return { ok: false, error: piiIssue };

      const author = getAnonymousHandle(ageGroup, "comment");
      updateActiveProfile((prev) => ({
        ...prev,
        communityPosts: prev.communityPosts.map((p) =>
          p.id === postId
            ? {
              ...p,
              commentCount: p.commentCount + 1,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  author,
                  text: trimmed,
                  timestamp: "Just now (Demo)",
                },
              ],
            }
            : p
        ),
      }));
      return { ok: true };
    },
    [ageGroup, updateActiveProfile]
  );

  const reportCommunityPost = useCallback(
    (postId: string, reason = "Flagged by community member for safety review") => {
      updateActiveProfile((prev) => ({
        ...prev,
        communityPosts: prev.communityPosts.map((p) =>
          p.id === postId
            ? { ...p, reported: true, reportReason: reason, moderationStatus: "flagged" }
            : p
        ),
      }));
    },
    [updateActiveProfile]
  );

  const moderateCommunityPost = useCallback(
    (
      targetAgeGroup: AgeGroup,
      postId: string,
      decision: "approved" | "removed",
      note: string
    ) => {
      let excerpt = "";
      updateProfileForGroup(targetAgeGroup, (prev) => ({
        ...prev,
        communityPosts: prev.communityPosts.map((p) => {
          if (p.id !== postId) return p;
          excerpt = p.content.slice(0, 64) + (p.content.length > 64 ? "..." : "");
          return {
            ...p,
            moderationStatus: decision,
            reported: decision === "approved" ? false : p.reported,
          };
        }),
      }));

      setModeratorLogs((prev) => [
        {
          id: `mod-${Date.now()}`,
          action: decision === "approved" ? "Approved" : "Removed",
          postId,
          postExcerpt: excerpt || postId,
          note: note.trim() || (decision === "approved" ? "Cleared by moderator" : "Removed for safety"),
          timestamp: "Just now (Demo)",
        },
        ...prev,
      ]);
    },
    [updateProfileForGroup]
  );

  const markNotificationRead = useCallback(
    (id: string) => {
      updateActiveProfile((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
      }));
    },
    [updateActiveProfile]
  );

  const markAllNotificationsRead = useCallback(() => {
    updateActiveProfile((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, [updateActiveProfile]);

  const toggleEventRsvp = useCallback(
    (eventId: string) => {
      updateActiveProfile((prev) => ({
        ...prev,
        events: prev.events.map((ev) =>
          ev.id === eventId ? { ...ev, rsvped: !ev.rsvped } : ev
        ),
      }));
    },
    [updateActiveProfile]
  );

  const submitVoluntarySupportRequest = useCallback(
    (
      topic: string,
      preferredChannel: VoluntarySupportRequest["preferredChannel"],
      note: string
    ) => {
      updateActiveProfile((prev) => ({
        ...prev,
        voluntarySupportRequests: [
          {
            id: `sup-${Date.now()}`,
            topic,
            preferredChannel,
            note: note.trim() || "Learner-initiated discreet guidance request",
            createdAt: "Just now (Local Demo)",
          },
          ...prev.voluntarySupportRequests,
        ],
      }));
    },
    [updateActiveProfile]
  );

  const persistAdminSupport = useCallback((next: AdminSupportResource[]) => {
    try {
      localStorage.setItem(ADMIN_SUPPORT_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key !== ADMIN_SUPPORT_KEY) return;
      try {
        const parsed = e.newValue ? (JSON.parse(e.newValue) as AdminSupportResource[]) : [];
        if (Array.isArray(parsed)) {
          setAdminSupportResources(parsed);
        }
      } catch {
        // Ignore malformed storage event
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const addAdminSupportResource = useCallback(
    (resource: Omit<AdminSupportResource, "id" | "updatedAt">): AdminSupportResource => {
      const created: AdminSupportResource = {
        ...resource,
        id: `adm-sup-${Date.now()}`,
        updatedAt: new Date().toISOString().slice(0, 10),
      };
      setAdminSupportResources((prev) => {
        const next = [created, ...prev];
        persistAdminSupport(next);
        return next;
      });
      return created;
    },
    [persistAdminSupport]
  );

  const updateAdminSupportResource = useCallback(
    (id: string, updates: Partial<Omit<AdminSupportResource, "id">>) => {
      const today = new Date().toISOString().slice(0, 10);
      setAdminSupportResources((prev) => {
        const next = prev.map((item) =>
          item.id === id ? { ...item, ...updates, updatedAt: today } : item
        );
        persistAdminSupport(next);
        return next;
      });
    },
    [persistAdminSupport]
  );

  const deleteAdminSupportResource = useCallback(
    (id: string) => {
      setAdminSupportResources((prev) => {
        const next = prev.filter((item) => item.id !== id);
        persistAdminSupport(next);
        return next;
      });
    },
    [persistAdminSupport]
  );

  const persistAdminChildVideos = useCallback((next: AdminChildVideo[]) => {
    try {
      localStorage.setItem(ADMIN_CHILD_VIDEOS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  useEffect(() => {
    const handleVideoStorage = (e: StorageEvent) => {
      if (e.key !== ADMIN_CHILD_VIDEOS_KEY) return;
      try {
        const parsed = e.newValue ? (JSON.parse(e.newValue) as AdminChildVideo[]) : [];
        if (Array.isArray(parsed)) {
          setAdminChildVideos(parsed);
        }
      } catch {
        // Ignore malformed storage event
      }
    };
    window.addEventListener("storage", handleVideoStorage);
    return () => window.removeEventListener("storage", handleVideoStorage);
  }, []);

  const addAdminChildVideo = useCallback(
    async (
      video: Omit<AdminChildVideo, "id" | "updatedAt">,
      fileBlob?: Blob | null
    ): Promise<AdminChildVideo> => {
      const id = `adm-vid-${Date.now()}`;
      let storedInDb = Boolean(video.hasUploadedFile);
      if (fileBlob) {
        try {
          await createIndexedDBChildVideoBackend().putVideoBlob(id, fileBlob);
          storedInDb = true;
        } catch {
          storedInDb = false;
        }
      }
      const created: AdminChildVideo = {
        ...video,
        id,
        videoUrl: storedInDb ? "" : video.videoUrl,
        hasUploadedFile: storedInDb,
        updatedAt: new Date().toISOString().slice(0, 10),
      };
      setAdminChildVideos((prev) => {
        const next = [created, ...prev];
        persistAdminChildVideos(next);
        return next;
      });
      return created;
    },
    [persistAdminChildVideos]
  );

  const updateAdminChildVideo = useCallback(
    async (
      id: string,
      updates: Partial<Omit<AdminChildVideo, "id">>,
      fileBlob?: Blob | null
    ) => {
      let nextHasUploadedFile = updates.hasUploadedFile;
      let nextVideoUrl = updates.videoUrl;
      if (fileBlob) {
        try {
          await createIndexedDBChildVideoBackend().putVideoBlob(id, fileBlob);
          nextHasUploadedFile = true;
          nextVideoUrl = "";
        } catch {
          nextHasUploadedFile = false;
        }
      } else if (nextHasUploadedFile === false) {
        try {
          await createIndexedDBChildVideoBackend().deleteVideoBlob(id);
        } catch {
          // Ignore blob cleanup failure
        }
      }
      const today = new Date().toISOString().slice(0, 10);
      setAdminChildVideos((prev) => {
        const next = prev.map((item) =>
          item.id === id
            ? {
                ...item,
                ...updates,
                ...(nextHasUploadedFile !== undefined
                  ? { hasUploadedFile: nextHasUploadedFile }
                  : {}),
                ...(nextVideoUrl !== undefined ? { videoUrl: nextVideoUrl } : {}),
                updatedAt: today,
              }
            : item
        );
        persistAdminChildVideos(next);
        return next;
      });
    },
    [persistAdminChildVideos]
  );

  const deleteAdminChildVideo = useCallback(
    async (id: string) => {
      try {
        await createIndexedDBChildVideoBackend().deleteVideoBlob(id);
      } catch {
        // Ignore blob cleanup errors
      }
      setAdminChildVideos((prev) => {
        const next = prev.filter((item) => item.id !== id);
        persistAdminChildVideos(next);
        return next;
      });
    },
    [persistAdminChildVideos]
  );

  const grantTutorTextConsent = useCallback(() => {
    setTutorConsent((prev) => grantTextExternalConsent(prev));
  }, []);

  const declineTutorTextConsent = useCallback(() => {
    setTutorConsent((prev) => declineTextExternalConsent(prev));
  }, []);

  const grantTutorVoiceConsent = useCallback(() => {
    setTutorConsent((prev) => grantVoiceExternalConsent(prev));
  }, []);

  const declineTutorVoiceConsent = useCallback(() => {
    setTutorConsent((prev) => declineVoiceExternalConsent(prev));
  }, []);

  const resetTutorConsent = useCallback(() => {
    setTutorConsent(createDefaultTutorConsentState());
  }, []);

  const sendTutorMessage = useCallback(
    async (
      text: string,
      lessonContextTitle?: string,
      options?: { allowExternal?: boolean }
    ): Promise<TutorMessage | null> => {
      // Children's AI chat is disabled for child safety (available for Teens and Adults only)
      if (ageGroup === "child") return null;

      const trimmed = text.trim();
      if (!trimmed) return null;

      const targetAge = ageGroup;
      const targetLanguage = accessibility.language;
      const allowExternal =
        options?.allowExternal ?? tutorConsent.textConsent === "granted";
      const sensitiveWarning = containsSensitiveTutorDisclosure(trimmed);

      const reqHandle = requestTrackerRef.current.beginRequest();

      const initialMode: TutorMessage["sourceMode"] =
        allowExternal && isOnline && targetLanguage !== "English" && !sensitiveWarning
          ? "Hasab AI Multilingual"
          : "Simulated Offline RAG";

      const userMsg: TutorMessage = {
        id: `u-${Date.now()}`,
        sender: "user",
        text: trimmed,
        timestamp: "Just now",
        sourceMode: initialMode,
        language: targetLanguage,
        lessonContextTitle,
      };

      recordSessionActivity();

      setTutorByAge((prev) => {
        if (!reqHandle.isCurrent()) return prev;
        const updated = [...prev[targetAge], userMsg];
        return { ...prev, [targetAge]: updated };
      });

      setIsTutorResponding(true);
      try {
        // Sensitive personal/survivor disclosures never leave the device.
        if (sensitiveWarning) {
          const localSafe = ragEngine.generateResponse({
            query: trimmed,
            ageGroup: targetAge,
            language: targetLanguage,
            lessonTitle: lessonContextTitle,
            simpleLanguageMode: accessibility.simpleLanguageMode,
            isOnline: false,
          });
          if (!reqHandle.isCurrent()) return null;

          const replyMsg: TutorMessage = {
            id: `t-${Date.now() + 1}`,
            sender: "tutor",
            text: localSafe.answerText,
            timestamp: "Just now",
            sourceMode: "Simulated Offline RAG",
            language: targetLanguage,
            lessonContextTitle,
            sources: localSafe.sources,
            unavailableNotice: localSafe.unavailableNotice,
            translatedByHasab: false,
            warning: sensitiveWarning,
          };

          setTutorByAge((prev) => {
            if (!reqHandle.isCurrent()) return prev;
            const updated = [...prev[targetAge], replyMsg];
            return { ...prev, [targetAge]: updated };
          });
          return replyMsg;
        }

        // Local retrieval is always the default mode with zero external transmission.
        const localResult = ragEngine.generateResponse({
          query: trimmed,
          ageGroup: targetAge,
          language: targetLanguage,
          lessonTitle: lessonContextTitle,
          simpleLanguageMode: accessibility.simpleLanguageMode,
          isOnline: false,
        });

        let answerText = localResult.answerText;
        let sourceMode: TutorMessage["sourceMode"] = "Simulated Offline RAG";
        let sources = localResult.sources;
        let unavailableNotice = localResult.unavailableNotice;
        let translatedByHasab = false;
        let warning: string | undefined;

        // External Hasab AI runs only after explicit typed-message consent and only sends minimized query/language.
        if (allowExternal && isOnline && targetLanguage !== "English") {
          const minimizedPayload = buildMinimizedExternalChatPayload({
            query: trimmed,
            language: targetLanguage,
            explicitConsent: true,
          });

          if (minimizedPayload) {
            try {
              const response = await fetch("/api/hasab/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                signal: reqHandle.signal,
                body: JSON.stringify(minimizedPayload),
              });

              if (!reqHandle.isCurrent()) {
                return null;
              }

              if (response.ok) {
                const data = (await response.json()) as {
                  englishQuery?: string;
                  blockedSensitive?: boolean;
                  warning?: string;
                };
                if (!reqHandle.isCurrent()) {
                  return null;
                }
                if (data.blockedSensitive) {
                  warning = data.warning;
                } else if (data.englishQuery) {
                  const retrieved = ragEngine.generateResponse({
                    query: data.englishQuery,
                    ageGroup: targetAge,
                    language: "English",
                    lessonTitle: lessonContextTitle,
                    simpleLanguageMode: accessibility.simpleLanguageMode,
                    isOnline: false,
                  });

                  const translateRes = await fetch("/api/hasab/translate", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    signal: reqHandle.signal,
                    body: JSON.stringify({
                      texts: [retrieved.answerText],
                      sourceLanguage: "English",
                      targetLanguage,
                      cacheStatic: false,
                    }),
                  });

                  if (!reqHandle.isCurrent()) {
                    return null;
                  }

                  if (translateRes.ok) {
                    const tData = (await translateRes.json()) as {
                      translations?: string[];
                      translatedByHasab?: boolean;
                    };
                    if (!reqHandle.isCurrent()) {
                      return null;
                    }
                    if (tData.translations?.[0]) {
                      answerText = tData.translations[0];
                      sources = retrieved.sources;
                      unavailableNotice = retrieved.unavailableNotice;
                      sourceMode = tData.translatedByHasab
                        ? "Hasab AI Multilingual"
                        : "Simulated Offline RAG";
                      translatedByHasab = Boolean(tData.translatedByHasab);
                    }
                  }
                }
              }
            } catch (err) {
              if (!reqHandle.isCurrent()) {
                return null;
              }
              warning = sanitizeExternalAiError(err);
            }
          }
        }

        if (!reqHandle.isCurrent()) {
          return null;
        }

        const replyMsg: TutorMessage = {
          id: `t-${Date.now() + 1}`,
          sender: "tutor",
          text: answerText,
          timestamp: "Just now",
          sourceMode,
          language: targetLanguage,
          lessonContextTitle,
          sources,
          unavailableNotice,
          translatedByHasab,
          warning,
        };

        setTutorByAge((prev) => {
          if (!reqHandle.isCurrent()) return prev;
          const updated = [...prev[targetAge], replyMsg];
          return { ...prev, [targetAge]: updated };
        });

        return replyMsg;
      } finally {
        reqHandle.release();
        if (reqHandle.isCurrent()) {
          setIsTutorResponding(false);
        }
      }
    },
    [
      accessibility.language,
      accessibility.simpleLanguageMode,
      ageGroup,
      isOnline,
      recordSessionActivity,
      tutorConsent.textConsent,
    ]
  );

  const resetTutorChat = useCallback(() => {
    const active = profilesByAge[ageGroup];
    const initial = [buildInitialTutorGreeting(active, isOnline)];
    setTutorByAge((prev) => ({ ...prev, [ageGroup]: initial }));
  }, [ageGroup, isOnline, profilesByAge]);

  const logout = useCallback(() => {
    setIsLoggedOut(false);
  }, []);

  const signInAsAgeGroup = useCallback(
    (group: AgeGroup) => {
      applyAgeGroupSwitch(group);
    },
    [applyAgeGroupSwitch]
  );

  const unlockChildSession = useCallback(() => {
    setChildSessionLocked(false);
  }, []);

  const unlockTeenSession = useCallback(() => {
    setTeenSessionLocked(false);
  }, []);

  const selectChildPath = useCallback(
    (path: ChildLearningPath) => {
      const currentActive = activeSpaceId
        ? learningSpaces.find((s) => s.id === activeSpaceId) ?? null
        : null;
      if (
        activeSpaceId &&
        !canAccessLearningSpace(currentActive, { ageGroup: "child", childPath: path })
      ) {
        setActiveSpaceId(null);
        try {
          sessionStorage.removeItem(ACTIVE_SPACE_SESSION_KEY);
        } catch {
          // Ignore
        }
      }
      if (childPath !== path) {
        const targetBucket = getGuestBucketKey("child", path);
        setGuestStorybookProgressByBucket((prev) => {
          const preserved = prev[targetBucket];
          return preserved ? { [targetBucket]: preserved } : {};
        });
      }
      setChildPath(path);
      if (sessionControllerRef.current?.getState().active) {
        const nextState = sessionControllerRef.current.startSession({
          ageGroup: "child",
          childPath: path,
          adultTrack: null,
        });
        if (typeof sessionStorage !== "undefined") {
          saveSessionDescriptor(sessionStorage, nextState);
        }
        rescheduleSessionTimer();
      }
    },
    [activeSpaceId, childPath, learningSpaces, rescheduleSessionTimer]
  );

  const dismissSaveInvite = useCallback(() => {
    setSaveInviteDismissed(true);
    try {
      sessionStorage.setItem(SAVE_INVITE_DISMISSED_KEY, "1");
    } catch {
      // Ignore
    }
  }, []);

  const createLearningSpace = useCallback(
    async (options?: {
      avatarId?: SpaceAvatarId;
      captureGuestProgress?: boolean;
    }): Promise<AnonymousLearningSpace | null> => {
      if (ageGroup !== "child" && ageGroup !== "teen") return null;
      if (ageGroup === "child" && childPath !== "girls" && childPath !== "boys") {
        return null;
      }
      const targetChildPath = ageGroup === "child" ? childPath : null;
      const bucketKey = getGuestBucketKey(ageGroup, targetChildPath);
      const guestSnap =
        options?.captureGuestProgress !== false
          ? guestProgress[bucketKey] ?? createInitialSnapshot(ageGroup, profilesByAge[ageGroup])
          : createInitialSnapshot(ageGroup, profilesByAge[ageGroup]);

      const guestStorybookSnap =
        ageGroup === "child" && options?.captureGuestProgress !== false
          ? guestStorybookProgressByBucket[bucketKey]
          : undefined;

      const newSpace = createSpaceRecord({
        ageGroup,
        childPath: targetChildPath,
        avatarId: options?.avatarId ?? null,
        existingSpaces: learningSpaces,
        completedLessonIds: guestSnap.completedLessonIds,
        lessonProgressById: guestSnap.lessonProgressById,
        unlockedLessonIds: guestSnap.unlockedLessonIds,
        storybookProgressById: guestStorybookSnap,
        xpTotal: guestSnap.xpTotal,
        earnedBadgeIds: guestSnap.earnedBadgeIds,
        awardedCandyModuleIds: guestSnap.awardedCandyModuleIds,
        unlockedMissionIds: guestSnap.unlockedMissionIds,
      });

      try {
        const backend = createIndexedDBBackend();
        await backend.putSpace(newSpace);
      } catch {
        // If IndexedDB fails, do not fake a saved space
        return null;
      }

      if (guestStorybookSnap) {
        setGuestStorybookProgressByBucket((prev) => {
          if (!prev[bucketKey]) return prev;
          const next = { ...prev };
          delete next[bucketKey];
          return next;
        });
      }
      setLearningSpaces((prev) => [...prev, newSpace]);
      setActiveSpaceId(newSpace.id);
      try {
        sessionStorage.setItem(ACTIVE_SPACE_SESSION_KEY, newSpace.id);
      } catch {
        // Ignore
      }
      return newSpace;
    },
    [
      ageGroup,
      childPath,
      guestProgress,
      guestStorybookProgressByBucket,
      learningSpaces,
      profilesByAge,
    ]
  );

  const selectLearningSpace = useCallback(
    (spaceId: string): boolean => {
      const target = learningSpaces.find((s) => s.id === spaceId) ?? null;
      if (!target || !canAccessLearningSpace(target, { ageGroup, childPath })) {
        return false;
      }
      lockVault();
      setActiveSpaceId(target.id);
      setAgeGroupState(target.ageGroup);
      if (target.ageGroup === "child") {
        setChildPath(target.childPath);
      }
      setChildSessionLocked(target.ageGroup === "child");
      setTeenSessionLocked(target.ageGroup === "teen");
      setSessionActive(true);
      setSessionNotice(null);
      if (sessionControllerRef.current) {
        const nextState = sessionControllerRef.current.startSession({
          ageGroup: target.ageGroup,
          childPath: target.ageGroup === "child" ? target.childPath : null,
          adultTrack: null,
        });
        if (typeof sessionStorage !== "undefined") {
          sessionStorage.setItem(ACTIVE_SPACE_SESSION_KEY, target.id);
          saveSessionDescriptor(sessionStorage, nextState);
        }
        rescheduleSessionTimer();
      }
      return true;
    },
    [ageGroup, childPath, learningSpaces, lockVault, rescheduleSessionTimer]
  );

  const continueAsGuest = useCallback(() => {
    setActiveSpaceId(null);
    try {
      sessionStorage.removeItem(ACTIVE_SPACE_SESSION_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const deleteLearningSpace = useCallback(
    async (spaceId: string) => {
      try {
        const backend = createIndexedDBBackend();
        await backend.deleteSpace(spaceId);
      } catch {
        // Ignore deletion errors if DB is unavailable
      }
      // Clean any orphaned pre-7.2 storybook key for the deleted space
      try {
        if (typeof localStorage !== "undefined") {
          localStorage.removeItem(`eswas-child-storybooks-v1:${spaceId}`);
        }
      } catch {
        // Ignore
      }
      setLearningSpaces((prev) => prev.filter((s) => s.id !== spaceId));
      if (activeSpaceId === spaceId) {
        setActiveSpaceId(null);
        setGuestStorybookProgressByBucket({});
        try {
          sessionStorage.removeItem(ACTIVE_SPACE_SESSION_KEY);
        } catch {
          // Ignore
        }
      }
    },
    [activeSpaceId]
  );

  const persistVaultPayload = useCallback(
    async (nextPayload: AdultVaultPayload): Promise<boolean> => {
      const key = vaultKeyRef.current;
      const meta = vaultRecordRef.current;
      if (!key || !meta) return false;
      try {
        const nextRecord = await encryptVaultPayloadWithKey({
          vaultId: meta.id,
          key,
          saltB64: meta.saltB64,
          iterations: meta.iterations,
          payload: nextPayload,
          createdAt: meta.createdAt,
        });
        const backend = createIndexedDBVaultBackend();
        await backend.putVault(nextRecord);
        vaultRecordRef.current = nextRecord;
        setVaultPayload(nextPayload);
        recordSessionActivity();
        return true;
      } catch {
        return false;
      }
    },
    [recordSessionActivity]
  );

  const checkVaultExists = useCallback(async (): Promise<boolean> => {
    try {
      const existing = await createIndexedDBVaultBackend().getPrimaryVault();
      return Boolean(existing);
    } catch {
      return false;
    }
  }, []);

  const createAdultVault = useCallback(
    async (passphrase: string): Promise<{ ok: boolean; error?: string }> => {
      const strengthError = validatePassphraseStrength(passphrase);
      if (strengthError) {
        return { ok: false, error: strengthError };
      }
      try {
        const backend = createIndexedDBVaultBackend();
        const existing = await backend.getPrimaryVault();
        if (existing) {
          return {
            ok: false,
            error: "A Private Vault already exists on this device. Unlock it or delete it first.",
          };
        }
        const initialPayload = createEmptyVaultPayload();
        const { record, key } = await createEncryptedVault(passphrase, initialPayload);
        await backend.putVault(record);
        vaultKeyRef.current = key;
        vaultRecordRef.current = record;
        setVaultPayload(initialPayload);
        sessionControllerRef.current?.markVaultUnlocked();
        rescheduleSessionTimer();
        return { ok: true };
      } catch (err) {
        const message =
          err instanceof VaultCryptoError
            ? err.message
            : "Could not create encrypted vault in browser storage.";
        return { ok: false, error: message };
      }
    },
    [rescheduleSessionTimer]
  );

  const unlockAdultVault = useCallback(
    async (passphrase: string): Promise<{ ok: boolean; error?: string }> => {
      if (!passphrase) {
        return { ok: false, error: "Please enter your passphrase." };
      }
      try {
        const backend = createIndexedDBVaultBackend();
        const existing = await backend.getPrimaryVault();
        if (!existing) {
          return { ok: false, error: "No Private Vault found on this device." };
        }
        const { record, key, payload } = await unlockEncryptedVault(existing, passphrase);
        vaultKeyRef.current = key;
        vaultRecordRef.current = record;
        setVaultPayload(payload);
        sessionControllerRef.current?.markVaultUnlocked();
        rescheduleSessionTimer();
        return { ok: true };
      } catch (err) {
        const message =
          err instanceof VaultCryptoError
            ? err.message
            : "Unable to unlock vault. Please check your passphrase.";
        return { ok: false, error: message };
      }
    },
    [rescheduleSessionTimer]
  );

  const saveCurrentTrackToVault = useCallback(
    async (track?: AdultTrack): Promise<boolean> => {
      if (!vaultPayload) return false;
      const targetTrack = track ?? adultTrack ?? "campus-work";
      const organized = organizeAdultLessonsForTrack(
        profilesByAge.adult.lessons,
        targetTrack
      );
      const overlay = adultTrackOverlays[targetTrack];
      const currentLessons = applyAdultTrackProgressToLessons(organized, overlay ?? null);

      const snapshot: AdultTrackProgress = overlay ?? {
        completedLessonIds: currentLessons
          .filter((l) => l.status === "completed")
          .map((l) => l.id),
        lessonProgressById: Object.fromEntries(
          currentLessons
            .filter((l) => l.progressPercent > 0)
            .map((l) => [l.id, l.progressPercent])
        ),
        unlockedLessonIds: currentLessons
          .filter((l) => l.status === "current")
          .map((l) => l.id),
        xpTotal: profilesByAge.adult.xpTotal,
        earnedBadgeIds: profilesByAge.adult.badges
          .filter((b) => b.earned)
          .map((b) => b.id),
        savedAt: new Date().toISOString(),
      };

      const nextPayload: AdultVaultPayload = {
        ...vaultPayload,
        campusWorkProgress:
          targetTrack === "campus-work" ? snapshot : vaultPayload.campusWorkProgress,
        homeFamilyProgress:
          targetTrack === "home-family" ? snapshot : vaultPayload.homeFamilyProgress,
      };
      return persistVaultPayload(nextPayload);
    },
    [adultTrack, adultTrackOverlays, persistVaultPayload, profilesByAge.adult, vaultPayload]
  );

  const resumeTrackFromVault = useCallback(
    (track: AdultTrack) => {
      if (!vaultPayload) return;
      const saved =
        track === "campus-work"
          ? vaultPayload.campusWorkProgress
          : vaultPayload.homeFamilyProgress;
      setAdultTrack(track);
      if (sessionControllerRef.current?.getState().active) {
        const nextState = {
          ...sessionControllerRef.current.getState(),
          adultTrack: track,
        };
        sessionControllerRef.current.restoreState(nextState);
        if (typeof sessionStorage !== "undefined") {
          saveSessionDescriptor(sessionStorage, nextState);
        }
      }
      recordSessionActivity();
      if (saved) {
        setAdultTrackOverlays((prev) => ({
          ...prev,
          [track]: saved,
        }));
      }
    },
    [recordSessionActivity, vaultPayload]
  );

  const saveVaultNote = useCallback(
    async (input: {
      id?: string;
      title: string;
      content: string;
      track: AdultTrack | "general";
    }): Promise<boolean> => {
      if (!vaultPayload) return false;
      const trimmedContent = input.content.trim();
      if (!trimmedContent) return false;
      const now = new Date().toISOString();
      const trimmedTitle = input.title.trim() || "Private Note";

      const existingIdx = input.id
        ? vaultPayload.notes.findIndex((n) => n.id === input.id)
        : -1;
      const nextNotes = [...vaultPayload.notes];
      if (existingIdx >= 0) {
        nextNotes[existingIdx] = {
          ...nextNotes[existingIdx],
          title: trimmedTitle,
          content: trimmedContent,
          track: input.track,
          updatedAt: now,
        };
      } else {
        nextNotes.unshift({
          id: generateOpaqueRecordId("note"),
          title: trimmedTitle,
          content: trimmedContent,
          track: input.track,
          createdAt: now,
          updatedAt: now,
        });
      }

      return persistVaultPayload({
        ...vaultPayload,
        notes: nextNotes,
      });
    },
    [persistVaultPayload, vaultPayload]
  );

  const deleteVaultNote = useCallback(
    async (noteId: string): Promise<boolean> => {
      if (!vaultPayload) return false;
      return persistVaultPayload({
        ...vaultPayload,
        notes: vaultPayload.notes.filter((n) => n.id !== noteId),
      });
    },
    [persistVaultPayload, vaultPayload]
  );

  const saveVaultSafetyPlan = useCallback(
    async (input: {
      id?: string;
      title: string;
      safePlace: string;
      trustedContacts: string;
      importantItems: string;
      steps: string[];
    }): Promise<boolean> => {
      if (!vaultPayload) return false;
      const now = new Date().toISOString();
      const title = input.title.trim() || "Personal Safety Plan";
      const cleanSteps = input.steps.map((s) => s.trim()).filter(Boolean);
      const existingIdx = input.id
        ? vaultPayload.safetyPlans.findIndex((p) => p.id === input.id)
        : -1;
      const nextPlans = [...vaultPayload.safetyPlans];
      if (existingIdx >= 0) {
        nextPlans[existingIdx] = {
          ...nextPlans[existingIdx],
          title,
          safePlace: input.safePlace.trim(),
          trustedContacts: input.trustedContacts.trim(),
          importantItems: input.importantItems.trim(),
          steps: cleanSteps,
          updatedAt: now,
        };
      } else {
        nextPlans.unshift({
          id: generateOpaqueRecordId("plan"),
          title,
          safePlace: input.safePlace.trim(),
          trustedContacts: input.trustedContacts.trim(),
          importantItems: input.importantItems.trim(),
          steps: cleanSteps,
          createdAt: now,
          updatedAt: now,
        });
      }

      return persistVaultPayload({
        ...vaultPayload,
        safetyPlans: nextPlans,
      });
    },
    [persistVaultPayload, vaultPayload]
  );

  const deleteVaultSafetyPlan = useCallback(
    async (planId: string): Promise<boolean> => {
      if (!vaultPayload) return false;
      return persistVaultPayload({
        ...vaultPayload,
        safetyPlans: vaultPayload.safetyPlans.filter((p) => p.id !== planId),
      });
    },
    [persistVaultPayload, vaultPayload]
  );

  const deleteVaultTrackProgress = useCallback(
    async (track: AdultTrack): Promise<boolean> => {
      if (!vaultPayload) return false;
      return persistVaultPayload({
        ...vaultPayload,
        campusWorkProgress:
          track === "campus-work" ? null : vaultPayload.campusWorkProgress,
        homeFamilyProgress:
          track === "home-family" ? null : vaultPayload.homeFamilyProgress,
      });
    },
    [persistVaultPayload, vaultPayload]
  );

  const inspectLegacyAdultData = useCallback((): LegacyAdultInspection => {
    try {
      const raw = localStorage.getItem(LEGACY_ADULT_STORAGE_KEY);
      return inspectLegacyAdultStorage(raw);
    } catch {
      return inspectLegacyAdultStorage(null);
    }
  }, []);

  const importLegacyAdultDataToVault = useCallback(
    async (options: {
      importProgress: boolean;
      importReflections: boolean;
    }): Promise<{ ok: boolean; error?: string }> => {
      const key = vaultKeyRef.current;
      if (!key || !vaultPayload) {
        return { ok: false, error: "Unlock the Private Vault before migrating legacy data." };
      }
      try {
        const raw = localStorage.getItem(LEGACY_ADULT_STORAGE_KEY);
        const inspected = inspectLegacyAdultStorage(raw);
        if (!inspected.hasLegacyData) {
          return { ok: true };
        }

        const now = new Date().toISOString();
        const importedNotes: VaultNote[] = options.importReflections
          ? inspected.reflections.map((r) => ({
            id: generateOpaqueRecordId("note"),
            title: r.lessonTitle || "Migrated Note",
            content: r.text,
            track: "general",
            createdAt: now,
            updatedAt: now,
          }))
          : [];

        const nextPayload: AdultVaultPayload = {
          ...vaultPayload,
          campusWorkProgress:
            options.importProgress && inspected.campusWorkProgress
              ? vaultPayload.campusWorkProgress ?? inspected.campusWorkProgress
              : vaultPayload.campusWorkProgress,
          homeFamilyProgress:
            options.importProgress && inspected.homeFamilyProgress
              ? vaultPayload.homeFamilyProgress ?? inspected.homeFamilyProgress
              : vaultPayload.homeFamilyProgress,
          notes: [...importedNotes, ...vaultPayload.notes],
        };

        const saved = await persistVaultPayload(nextPayload);
        if (!saved) {
          return { ok: false, error: "Failed to encrypt and save legacy records." };
        }

        const backend = createIndexedDBVaultBackend();
        const verifiedRecord = await backend.getPrimaryVault();
        if (!verifiedRecord) {
          return { ok: false, error: "Verification read-back from IndexedDB failed." };
        }
        await decryptVaultRecordWithKey(verifiedRecord, key);

        localStorage.removeItem(LEGACY_ADULT_STORAGE_KEY);
        return { ok: true };
      } catch {
        return {
          ok: false,
          error: "Could not verify encrypted legacy migration; original data was left intact.",
        };
      }
    },
    [persistVaultPayload, vaultPayload]
  );

  const deleteEntireVault = useCallback(async () => {
    try {
      await createIndexedDBVaultBackend().clearAllVaults();
    } catch {
      // Ignore
    }
    lockVault();
  }, [lockVault]);

  const enterLearningPath = useCallback(
    (
      group: AgeGroup,
      track: AdultTrack | null = null,
      nextChildPath: ChildLearningPath | null = null
    ) => {
      lockVault();
      clearTemporaryStorageAndLocalSessionKeys();

      setAgeGroupState(group);
      setAdultTrack(group === "adult" ? track : null);
      setChildPath(group === "child" ? nextChildPath : null);
      // Fresh entry always starts in Guest Mode — never auto-reopen a previously used space
      setActiveSpaceId(null);
      setGuestProgress({});
      setGuestStorybookProgressByBucket({});
      setHasCompletedLessonInSession(false);
      setSaveInviteDismissed(false);
      setSearchQuery("");
      setMobileMenuOpen(false);
      setIsLoggedOut(false);
      setPendingAgeTarget(null);
      setSessionNotice(null);
      setSessionActive(true);
      setTutorByAge({
        child: [buildInitialTutorGreeting(AGE_PROFILES.child, isOnline)],
        teen: [buildInitialTutorGreeting(AGE_PROFILES.teen, isOnline)],
        adult: [buildInitialTutorGreeting(AGE_PROFILES.adult, isOnline)],
      });
      setTutorConsent(createDefaultTutorConsentState());
      const shouldLockChild = group === "child";
      const shouldLockTeen = group === "teen";
      setChildSessionLocked(shouldLockChild);
      setTeenSessionLocked(shouldLockTeen);

      if (sessionControllerRef.current) {
        const nextState = sessionControllerRef.current.startSession({
          ageGroup: group,
          childPath: group === "child" ? nextChildPath : null,
          adultTrack: group === "adult" ? track : null,
        });
        if (typeof sessionStorage !== "undefined") {
          saveSessionDescriptor(sessionStorage, nextState);
        }
        rescheduleSessionTimer();
      }
    },
    [clearTemporaryStorageAndLocalSessionKeys, isOnline, lockVault, rescheduleSessionTimer]
  );

  // Checkpoint 7.1: Obsolete legacy registration/child-profile mutators no longer
  // write child identity records, nicknames, or plaintext PINs to localStorage.
  const registerDemoProfile = useCallback(
    (input: DemoRegistrationInput): RegisteredDemoAccount => ({
      id: "anonymous-session",
      ageGroup: input.ageGroup,
      adultTrack: input.adultTrack,
      displayName: "Anonymous Learner",
      ageLabel: input.ageLabel,
      guardianConsentStatus: input.guardianConsentStatus,
      createdAt: new Date().toISOString(),
    }),
    []
  );

  const selectActiveChild = useCallback((_childId: string) => {
    void _childId;
  }, []);

  const addManagedChild = useCallback(
    (input: {
      nickname: string;
      age: number;
      learningPath?: ChildLearningPath;
      gender?: "prefer_not_to_say" | "girl" | "boy";
      avatarId: ChildAvatarId;
      pin?: string;
    }): ManagedChildProfile => {
      void input.nickname;
      void input.pin;
      const clampedAge = Math.min(10, Math.max(5, input.age));
      return {
        id: "anonymous-child-path",
        nickname: "Learner",
        age: clampedAge,
        ageBand: clampedAge >= 8 ? "8-10" : "5-7",
        learningPath: input.learningPath,
        avatarId: input.avatarId,
        createdAt: new Date().toISOString(),
      };
    },
    []
  );

  const setChildLearningPath = useCallback(
    (_childId: string, path: ChildLearningPath) => {
      void _childId;
      selectChildPath(path);
    },
    [selectChildPath]
  );

  const chooseLegacyChildPath = useCallback(
    (path: ChildLearningPath) => {
      selectChildPath(path);
    },
    [selectChildPath]
  );

  const getChildCompletionSummary = useCallback(
    (_childId: string) => {
      void _childId;
      const completed = activeChildProfile.lessons.filter((l) => l.status === "completed").length;
      const total = Math.max(1, activeChildProfile.lessons.length);
      return {
        completed,
        total,
        percent: Math.round((completed / total) * 100),
      };
    },
    [activeChildProfile.lessons]
  );

  const resetCurrentAgeDemoData = useCallback(() => {
    if (ageGroup === "child" || ageGroup === "teen") {
      const bucketKey = getGuestBucketKey(
        ageGroup,
        ageGroup === "child" ? childPath : null
      );
      setActiveSpaceId(null);
      setGuestProgress((prev) => {
        const nextMap = { ...prev };
        delete nextMap[bucketKey];
        persistGuestProgressMap(nextMap);
        return nextMap;
      });
      setGuestStorybookProgressByBucket((prev) => {
        if (!prev[bucketKey]) return prev;
        const nextMap = { ...prev };
        delete nextMap[bucketKey];
        return nextMap;
      });
      try {
        sessionStorage.removeItem(ACTIVE_SPACE_SESSION_KEY);
      } catch {
        // Ignore
      }
    } else {
      const fresh = getInitialProfileForAge(ageGroup);
      persistProfile(ageGroup, fresh);
      setProfilesByAge((prev) => ({ ...prev, [ageGroup]: fresh }));
    }
    const freshBase = getInitialProfileForAge(ageGroup);
    const initialTutor = [buildInitialTutorGreeting(freshBase, isOnline)];
    setTutorByAge((prev) => ({
      ...prev,
      [ageGroup]: initialTutor,
    }));
  }, [ageGroup, childPath, isOnline, persistGuestProgressMap, persistProfile]);

  const clearAllDeviceData = useCallback(async (): Promise<{ ok: boolean; error?: string }> => {
    clearScheduledSessionTimer();
    sessionControllerRef.current?.restoreState(createInactiveSessionState());

    const result = await clearAllEsuasDeviceData({
      localStorage: typeof localStorage !== "undefined" ? localStorage : null,
      sessionStorage: typeof sessionStorage !== "undefined" ? sessionStorage : null,
      spacesBackend: createIndexedDBBackend(),
      vaultBackend: createIndexedDBVaultBackend(),
    });

    clearTemporaryStorageAndLocalSessionKeys();
    lockVault();
    setSessionActive(false);
    setSessionNotice(null);
    if (result.ok) {
      setLearningSpaces([]);
      setActiveSpaceId(null);
    } else {
      try {
        const remainingSpaces = await createIndexedDBBackend().listSpaces();
        setLearningSpaces(remainingSpaces);
      } catch {
        // Keep current list on failure
      }
    }
    setGuestProgress({});
    setGuestStorybookProgressByBucket({});
    setHasCompletedLessonInSession(false);
    setSaveInviteDismissed(false);
    setChildSessionLocked(false);
    setTeenSessionLocked(false);
    setAdultTrack(null);
    setChildPath(null);
    setAgeGroupState("child");
    setProfilesByAge({
      child: getInitialProfileForAge("child"),
      teen: getInitialProfileForAge("teen"),
      adult: getInitialProfileForAge("adult"),
    });
    setTutorByAge({
      child: [buildInitialTutorGreeting(AGE_PROFILES.child, isOnline)],
      teen: [buildInitialTutorGreeting(AGE_PROFILES.teen, true)],
      adult: [buildInitialTutorGreeting(AGE_PROFILES.adult, true)],
    });
    setTutorConsent(createDefaultTutorConsentState());
    setAdminSupportResources([]);
    setAdminChildVideos([]);

    if (!result.ok) {
      return {
        ok: false,
        error: result.errors[0] ?? "Failed to clear all locally stored device data.",
      };
    }
    return { ok: true };
  }, [
    clearScheduledSessionTimer,
    clearTemporaryStorageAndLocalSessionKeys,
    isOnline,
    lockVault,
  ]);

  const selectAdultTrack = useCallback(
    (track: AdultTrack) => {
      setAdultTrack(track);
      if (sessionControllerRef.current?.getState().active) {
        const nextState = sessionControllerRef.current.startSession({
          ageGroup: "adult",
          childPath: null,
          adultTrack: track,
        });
        if (typeof sessionStorage !== "undefined") {
          saveSessionDescriptor(sessionStorage, nextState);
        }
        rescheduleSessionTimer();
      }
    },
    [rescheduleSessionTimer]
  );

  const setSelectedTeenRegion = useCallback((region: EthiopianRegion) => {
    setSelectedTeenRegionState(region);
    try {
      localStorage.setItem(TEEN_REGION_KEY, region);
    } catch {
      // Ignore
    }
  }, []);

  const allCommunityPostsForModerator = useMemo(
    () =>
      (["teen", "adult", "child"] as AgeGroup[]).flatMap((grp) =>
        profilesByAge[grp].communityPosts.map((post) => ({
          ageGroup: grp,
          post,
        }))
      ),
    [profilesByAge]
  );

  const value = useMemo<SafeStepsContextValue>(
    () => ({
      ageGroup,
      adultTrack,
      childPath,
      selectedTeenRegion,
      profile: activeProfile,
      allCommunityPostsForModerator,
      moderatorLogs,
      accessibility,
      locale,
      setLocale,
      parentEducator,
      familyMissions,
      safetyAlerts,
      missedTopicCounts,
      isDark,
      isOnline,
      sidebarCollapsed,
      mobileMenuOpen,
      searchQuery,
      isLoggedOut,
      hasHydrated,
      sessionActive,
      sessionNotice,
      dismissSessionNotice,
      recordSessionActivity,
      endSession,
      triggerQuickExit,
      childSessionLocked,
      teenSessionLocked,
      pendingAgeTarget,
      tutorMessages: tutorByAge[ageGroup],
      isTutorResponding,
      registeredAccounts,
      managedChildren,
      activeChildId,
      activeChild,
      childProgressById,
      learningSpaces,
      activeSpace,
      activeSpaceId,
      spacesReady,
      hasCompletedLessonInSession,
      saveInviteDismissed,
      dismissSaveInvite,
      createLearningSpace,
      selectLearningSpace,
      continueAsGuest,
      deleteLearningSpace,
      childCandySummary,
      setAgeGroup,
      cancelAgeSwitch,
      confirmAgeSwitchWithPasscode,
      toggleTheme,
      toggleOnlineMode,
      toggleSidebarCollapsed,
      setMobileMenuOpen,
      setSearchQuery,
      updateAccessibility,
      updateParentEducator,
      updateFamilyProfile,
      recordQuizAttempt,
      toggleMissionComplete,
      acknowledgeSafetyAlert,
      completeLessonQuiz,
      updateLessonProgress,
      activeChildStorybookProgress,
      updateChildStorybookProgress,
      savePrivateReflection,
      togglePostReaction,
      addCommunityPost,
      addCommunityComment,
      reportCommunityPost,
      moderateCommunityPost,
      markNotificationRead,
      markAllNotificationsRead,
      toggleEventRsvp,
      submitVoluntarySupportRequest,
      sendTutorMessage,
      resetTutorChat,
      tutorConsent,
      grantTutorTextConsent,
      declineTutorTextConsent,
      grantTutorVoiceConsent,
      declineTutorVoiceConsent,
      resetTutorConsent,
      logout,
      signInAsAgeGroup,
      unlockChildSession,
      unlockTeenSession,
      enterLearningPath,
      selectChildPath,
      selectAdultTrack,
      setSelectedTeenRegion,
      registerDemoProfile,
      selectActiveChild,
      addManagedChild,
      setChildLearningPath,
      chooseLegacyChildPath,
      getChildCompletionSummary,
      resetCurrentAgeDemoData,
      clearAllDeviceData,
      adminSupportResources,
      addAdminSupportResource,
      updateAdminSupportResource,
      deleteAdminSupportResource,
      adminChildVideos,
      addAdminChildVideo,
      updateAdminChildVideo,
      deleteAdminChildVideo,
      vaultUnlocked: Boolean(vaultPayload),
      vaultPayload,
      checkVaultExists,
      createAdultVault,
      unlockAdultVault,
      lockVault,
      saveCurrentTrackToVault,
      resumeTrackFromVault,
      saveVaultNote,
      deleteVaultNote,
      saveVaultSafetyPlan,
      deleteVaultSafetyPlan,
      deleteVaultTrackProgress,
      inspectLegacyAdultData,
      importLegacyAdultDataToVault,
      deleteEntireVault,
    }),
    [
      ageGroup,
      adultTrack,
      childPath,
      selectedTeenRegion,
      activeProfile,
      allCommunityPostsForModerator,
      moderatorLogs,
      accessibility,
      locale,
      setLocale,
      parentEducator,
      familyMissions,
      safetyAlerts,
      missedTopicCounts,
      isDark,
      isOnline,
      sidebarCollapsed,
      mobileMenuOpen,
      searchQuery,
      isLoggedOut,
      hasHydrated,
      sessionActive,
      sessionNotice,
      dismissSessionNotice,
      recordSessionActivity,
      endSession,
      triggerQuickExit,
      childSessionLocked,
      teenSessionLocked,
      pendingAgeTarget,
      tutorByAge,
      isTutorResponding,
      registeredAccounts,
      managedChildren,
      activeChildId,
      activeChild,
      childProgressById,
      learningSpaces,
      activeSpace,
      activeSpaceId,
      spacesReady,
      hasCompletedLessonInSession,
      saveInviteDismissed,
      dismissSaveInvite,
      createLearningSpace,
      selectLearningSpace,
      continueAsGuest,
      deleteLearningSpace,
      childCandySummary,
      setAgeGroup,
      cancelAgeSwitch,
      confirmAgeSwitchWithPasscode,
      toggleTheme,
      toggleOnlineMode,
      toggleSidebarCollapsed,
      setMobileMenuOpen,
      updateAccessibility,
      updateParentEducator,
      updateFamilyProfile,
      recordQuizAttempt,
      toggleMissionComplete,
      acknowledgeSafetyAlert,
      completeLessonQuiz,
      updateLessonProgress,
      activeChildStorybookProgress,
      updateChildStorybookProgress,
      savePrivateReflection,
      togglePostReaction,
      addCommunityPost,
      addCommunityComment,
      reportCommunityPost,
      moderateCommunityPost,
      markNotificationRead,
      markAllNotificationsRead,
      toggleEventRsvp,
      submitVoluntarySupportRequest,
      sendTutorMessage,
      resetTutorChat,
      tutorConsent,
      grantTutorTextConsent,
      declineTutorTextConsent,
      grantTutorVoiceConsent,
      declineTutorVoiceConsent,
      resetTutorConsent,
      logout,
      signInAsAgeGroup,
      unlockChildSession,
      unlockTeenSession,
      enterLearningPath,
      selectChildPath,
      selectAdultTrack,
      setSelectedTeenRegion,
      registerDemoProfile,
      selectActiveChild,
      addManagedChild,
      setChildLearningPath,
      chooseLegacyChildPath,
      getChildCompletionSummary,
      resetCurrentAgeDemoData,
      clearAllDeviceData,
      adminSupportResources,
      addAdminSupportResource,
      updateAdminSupportResource,
      deleteAdminSupportResource,
      adminChildVideos,
      addAdminChildVideo,
      updateAdminChildVideo,
      deleteAdminChildVideo,
      vaultPayload,
      checkVaultExists,
      createAdultVault,
      unlockAdultVault,
      lockVault,
      saveCurrentTrackToVault,
      resumeTrackFromVault,
      saveVaultNote,
      deleteVaultNote,
      saveVaultSafetyPlan,
      deleteVaultSafetyPlan,
      deleteVaultTrackProgress,
      inspectLegacyAdultData,
      importLegacyAdultDataToVault,
      deleteEntireVault,
    ]
  );

  const messages = useMemo(() => getMessages(locale), [locale]);

  return (
    <SafeStepsContext.Provider value={value}>
      <NextIntlClientProvider
        locale={locale}
        messages={messages}
        timeZone="Africa/Addis_Ababa"
        onError={(err) => {
          if (process.env.NODE_ENV === "development") {
            console.warn("[next-intl]", err.message);
          }
        }}
        getMessageFallback={({ namespace, key }) =>
          namespace ? `${namespace}.${key}` : key
        }
      >
        {children}
      </NextIntlClientProvider>
    </SafeStepsContext.Provider>
  );
}

export function useSafeSteps() {
  const ctx = useContext(SafeStepsContext);
  if (!ctx) {
    throw new Error("useSafeSteps must be used inside SafeStepsProvider");
  }
  return ctx;
}
