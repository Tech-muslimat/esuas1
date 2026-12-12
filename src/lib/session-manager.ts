import type {
  AdultTrack,
  AgeGroup,
  ChildLearningPath,
} from "../types/dashboard.ts";

export const ACTIVE_SESSION_STORAGE_KEY = "eswas_active_session_v1";

export const LEGACY_SESSION_LOCAL_KEYS = [
  "safesteps_active_age_group_v1",
  "safesteps_adult_track_v1",
  "safesteps_child_path_v1",
  "safesteps_child_session_lock_v1",
  "safesteps_teen_session_lock_v1",
] as const;

export const LEGACY_TUTOR_LOCAL_KEYS = [
  "safesteps_isolated_tutor_v2_child",
  "safesteps_isolated_tutor_v2_teen",
  "safesteps_isolated_tutor_v2_adult",
] as const;

export const SESSION_TIMEOUT_MS: Record<AgeGroup, number> = {
  child: 30 * 60 * 1000, // 30 minutes
  teen: 15 * 60 * 1000, // 15 minutes
  adult: 15 * 60 * 1000, // 15 minutes
};

export const VAULT_INACTIVITY_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes
export const MAX_BACKWARD_CLOCK_SKEW_MS = 60 * 1000; // 1 minute tolerance for NTP jitter
export const ACTIVITY_THROTTLE_MS = 5 * 1000;

export interface SessionStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface ManagedSessionState {
  active: boolean;
  ageGroup: AgeGroup | null;
  childPath: ChildLearningPath | null;
  adultTrack: AdultTrack | null;
  childSessionLocked: boolean;
  teenSessionLocked: boolean;
  startedAtMs: number | null;
  lastActivityAtMs: number | null;
  lastActivityMonotonicMs: number | null;
  vaultUnlocked: boolean;
  vaultUnlockedAtMs: number | null;
  vaultLastActivityAtMs: number | null;
  vaultLastActivityMonotonicMs: number | null;
}

export interface PersistedSessionDescriptor {
  version: 1;
  active: true;
  ageGroup: AgeGroup;
  childPath: ChildLearningPath | null;
  adultTrack: AdultTrack | null;
  childSessionLocked: boolean;
  teenSessionLocked: boolean;
  startedAtMs: number;
  lastActivityAtMs: number;
}

export interface SessionTimeoutEvaluation {
  sessionExpired: boolean;
  vaultExpired: boolean;
  sessionRemainingMs: number | null;
  vaultRemainingMs: number | null;
  nextWakeupDelayMs: number | null;
}

export type SessionClock = {
  now: () => number;
  monotonicNow?: () => number;
};

export function createInactiveSessionState(): ManagedSessionState {
  return {
    active: false,
    ageGroup: null,
    childPath: null,
    adultTrack: null,
    childSessionLocked: false,
    teenSessionLocked: false,
    startedAtMs: null,
    lastActivityAtMs: null,
    lastActivityMonotonicMs: null,
    vaultUnlocked: false,
    vaultUnlockedAtMs: null,
    vaultLastActivityAtMs: null,
    vaultLastActivityMonotonicMs: null,
  };
}

export function startManagedSession(
  input: {
    ageGroup: AgeGroup;
    childPath?: ChildLearningPath | null;
    adultTrack?: AdultTrack | null;
  },
  nowMs: number,
  monotonicNowMs: number | null = null
): ManagedSessionState {
  return {
    active: true,
    ageGroup: input.ageGroup,
    childPath: input.ageGroup === "child" ? input.childPath ?? null : null,
    adultTrack: input.ageGroup === "adult" ? input.adultTrack ?? null : null,
    childSessionLocked: input.ageGroup === "child",
    teenSessionLocked: input.ageGroup === "teen",
    startedAtMs: nowMs,
    lastActivityAtMs: nowMs,
    lastActivityMonotonicMs: monotonicNowMs,
    vaultUnlocked: false,
    vaultUnlockedAtMs: null,
    vaultLastActivityAtMs: null,
    vaultLastActivityMonotonicMs: null,
  };
}

export function getSessionTimeoutForAge(ageGroup: AgeGroup): number {
  return SESSION_TIMEOUT_MS[ageGroup];
}

function computeElapsedMs(
  lastWallMs: number | null,
  nowWallMs: number,
  lastMonoMs: number | null,
  nowMonoMs: number | null,
  timeoutMs: number
): number {
  if (lastWallMs === null) return timeoutMs;
  const wallElapsed = nowWallMs - lastWallMs;
  const monoElapsed =
    lastMonoMs !== null && nowMonoMs !== null
      ? Math.max(0, nowMonoMs - lastMonoMs)
      : null;

  if (wallElapsed < 0) {
    // System clock moved backward: prefer monotonic timer when available; otherwise treat large jumps conservatively.
    if (monoElapsed !== null) {
      return monoElapsed;
    }
    if (Math.abs(wallElapsed) > MAX_BACKWARD_CLOCK_SKEW_MS) {
      return timeoutMs;
    }
    return 0;
  }

  return monoElapsed !== null ? Math.max(wallElapsed, monoElapsed) : wallElapsed;
}

export function evaluateSessionTimeouts(
  state: ManagedSessionState,
  nowMs: number,
  monotonicNowMs: number | null = null
): SessionTimeoutEvaluation {
  if (!state.active || !state.ageGroup) {
    return {
      sessionExpired: false,
      vaultExpired: false,
      sessionRemainingMs: null,
      vaultRemainingMs: null,
      nextWakeupDelayMs: null,
    };
  }

  const sessionTimeoutMs = getSessionTimeoutForAge(state.ageGroup);
  const sessionElapsed = computeElapsedMs(
    state.lastActivityAtMs,
    nowMs,
    state.lastActivityMonotonicMs,
    monotonicNowMs,
    sessionTimeoutMs
  );
  const sessionRemainingMs = Math.max(0, sessionTimeoutMs - sessionElapsed);
  const sessionExpired = sessionElapsed >= sessionTimeoutMs;

  let vaultExpired = false;
  let vaultRemainingMs: number | null = null;
  if (state.vaultUnlocked && state.ageGroup === "adult") {
    const vaultElapsed = computeElapsedMs(
      state.vaultLastActivityAtMs,
      nowMs,
      state.vaultLastActivityMonotonicMs,
      monotonicNowMs,
      VAULT_INACTIVITY_TIMEOUT_MS
    );
    vaultRemainingMs = Math.max(0, VAULT_INACTIVITY_TIMEOUT_MS - vaultElapsed);
    vaultExpired = sessionExpired || vaultElapsed >= VAULT_INACTIVITY_TIMEOUT_MS;
  }

  const nextWakeupDelayMs = sessionExpired
    ? 0
    : vaultRemainingMs !== null
      ? Math.min(sessionRemainingMs, vaultRemainingMs)
      : sessionRemainingMs;

  return {
    sessionExpired,
    vaultExpired,
    sessionRemainingMs,
    vaultRemainingMs,
    nextWakeupDelayMs,
  };
}

export function markSessionVaultUnlocked(
  state: ManagedSessionState,
  nowMs: number,
  monotonicNowMs: number | null = null
): ManagedSessionState {
  if (!state.active || state.ageGroup !== "adult") {
    return state;
  }
  return {
    ...state,
    lastActivityAtMs: nowMs,
    lastActivityMonotonicMs: monotonicNowMs,
    vaultUnlocked: true,
    vaultUnlockedAtMs: nowMs,
    vaultLastActivityAtMs: nowMs,
    vaultLastActivityMonotonicMs: monotonicNowMs,
  };
}

export function markSessionVaultLocked(
  state: ManagedSessionState
): ManagedSessionState {
  if (!state.vaultUnlocked && state.vaultUnlockedAtMs === null) {
    return state;
  }
  return {
    ...state,
    vaultUnlocked: false,
    vaultUnlockedAtMs: null,
    vaultLastActivityAtMs: null,
    vaultLastActivityMonotonicMs: null,
  };
}

export function recordSessionActivity(
  state: ManagedSessionState,
  nowMs: number,
  monotonicNowMs: number | null = null
): {
  nextState: ManagedSessionState;
  evaluation: SessionTimeoutEvaluation;
  changed: boolean;
} {
  const evaluation = evaluateSessionTimeouts(state, nowMs, monotonicNowMs);
  if (!state.active) {
    return { nextState: state, evaluation, changed: false };
  }

  if (evaluation.sessionExpired) {
    return {
      nextState: createInactiveSessionState(),
      evaluation,
      changed: true,
    };
  }

  const baseState = evaluation.vaultExpired ? markSessionVaultLocked(state) : state;

  const nextState: ManagedSessionState = {
    ...baseState,
    lastActivityAtMs: nowMs,
    lastActivityMonotonicMs: monotonicNowMs,
    vaultLastActivityAtMs:
      baseState.vaultUnlocked && baseState.ageGroup === "adult"
        ? nowMs
        : baseState.vaultLastActivityAtMs,
    vaultLastActivityMonotonicMs:
      baseState.vaultUnlocked && baseState.ageGroup === "adult"
        ? monotonicNowMs
        : baseState.vaultLastActivityMonotonicMs,
  };

  return {
    nextState,
    evaluation,
    changed: true,
  };
}

export function serializeSessionDescriptor(
  state: ManagedSessionState
): PersistedSessionDescriptor | null {
  if (!state.active || !state.ageGroup || state.startedAtMs === null || state.lastActivityAtMs === null) {
    return null;
  }
  return {
    version: 1,
    active: true,
    ageGroup: state.ageGroup,
    childPath: state.ageGroup === "child" ? state.childPath : null,
    adultTrack: state.ageGroup === "adult" ? state.adultTrack : null,
    childSessionLocked: state.childSessionLocked,
    teenSessionLocked: state.teenSessionLocked,
    startedAtMs: state.startedAtMs,
    lastActivityAtMs: state.lastActivityAtMs,
  };
}

export function saveSessionDescriptor(
  storage: SessionStorageLike | null | undefined,
  state: ManagedSessionState
): void {
  if (!storage) return;
  const descriptor = serializeSessionDescriptor(state);
  try {
    if (!descriptor) {
      storage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
    } else {
      storage.setItem(ACTIVE_SESSION_STORAGE_KEY, JSON.stringify(descriptor));
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function restoreSessionFromStorage(
  storage: SessionStorageLike | null | undefined,
  nowMs: number,
  monotonicNowMs: number | null = null
): {
  status: "none" | "restored" | "expired";
  state: ManagedSessionState;
} {
  if (!storage) {
    return { status: "none", state: createInactiveSessionState() };
  }
  try {
    const raw = storage.getItem(ACTIVE_SESSION_STORAGE_KEY);
    if (!raw) {
      return { status: "none", state: createInactiveSessionState() };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedSessionDescriptor>;
    if (
      parsed.version !== 1 ||
      parsed.active !== true ||
      (parsed.ageGroup !== "child" &&
        parsed.ageGroup !== "teen" &&
        parsed.ageGroup !== "adult") ||
      typeof parsed.startedAtMs !== "number" ||
      typeof parsed.lastActivityAtMs !== "number"
    ) {
      storage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
      return { status: "none", state: createInactiveSessionState() };
    }

    const candidate: ManagedSessionState = {
      active: true,
      ageGroup: parsed.ageGroup,
      childPath:
        parsed.ageGroup === "child" &&
        (parsed.childPath === "girls" || parsed.childPath === "boys")
          ? parsed.childPath
          : null,
      adultTrack:
        parsed.ageGroup === "adult" &&
        (parsed.adultTrack === "campus-work" || parsed.adultTrack === "home-family")
          ? parsed.adultTrack
          : null,
      childSessionLocked: parsed.ageGroup === "child" ? Boolean(parsed.childSessionLocked) : false,
      teenSessionLocked: parsed.ageGroup === "teen" ? Boolean(parsed.teenSessionLocked) : false,
      startedAtMs: parsed.startedAtMs,
      lastActivityAtMs: parsed.lastActivityAtMs,
      lastActivityMonotonicMs: monotonicNowMs,
      vaultUnlocked: false,
      vaultUnlockedAtMs: null,
      vaultLastActivityAtMs: null,
      vaultLastActivityMonotonicMs: null,
    };

    const evaluation = evaluateSessionTimeouts(candidate, nowMs, null);
    if (evaluation.sessionExpired) {
      storage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
      return { status: "expired", state: createInactiveSessionState() };
    }

    return { status: "restored", state: candidate };
  } catch {
    try {
      storage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
    } catch {
      // Ignore
    }
    return { status: "none", state: createInactiveSessionState() };
  }
}

export class SessionManagerController {
  private state: ManagedSessionState;
  private clock: SessionClock;
  private onExpire: () => void;
  private onVaultTimeout: () => void;

  constructor(options: {
    clock?: SessionClock;
    initialState?: ManagedSessionState;
    onExpire: () => void;
    onVaultTimeout: () => void;
  }) {
    this.clock = options.clock ?? {
      now: () => Date.now(),
      monotonicNow: () =>
        typeof performance !== "undefined" ? performance.now() : Date.now(),
    };
    this.state = options.initialState ?? createInactiveSessionState();
    this.onExpire = options.onExpire;
    this.onVaultTimeout = options.onVaultTimeout;
  }

  getState(): ManagedSessionState {
    return this.state;
  }

  private getMonotonicNow(): number | null {
    return this.clock.monotonicNow ? this.clock.monotonicNow() : null;
  }

  startSession(input: {
    ageGroup: AgeGroup;
    childPath?: ChildLearningPath | null;
    adultTrack?: AdultTrack | null;
  }): ManagedSessionState {
    this.state = startManagedSession(
      input,
      this.clock.now(),
      this.getMonotonicNow()
    );
    return this.state;
  }

  restoreState(nextState: ManagedSessionState): ManagedSessionState {
    this.state = nextState;
    return this.state;
  }

  endSession(): ManagedSessionState {
    if (this.state.vaultUnlocked) {
      this.onVaultTimeout();
    }
    this.state = createInactiveSessionState();
    return this.state;
  }

  markVaultUnlocked(): ManagedSessionState {
    this.state = markSessionVaultUnlocked(
      this.state,
      this.clock.now(),
      this.getMonotonicNow()
    );
    return this.state;
  }

  markVaultLocked(): ManagedSessionState {
    this.state = markSessionVaultLocked(this.state);
    return this.state;
  }

  handleVisibilityHidden(): boolean {
    if (!this.state.vaultUnlocked) return false;
    this.state = markSessionVaultLocked(this.state);
    this.onVaultTimeout();
    return true;
  }

  evaluateNow(): SessionTimeoutEvaluation {
    const evalResult = evaluateSessionTimeouts(
      this.state,
      this.clock.now(),
      this.getMonotonicNow()
    );

    if (evalResult.sessionExpired && this.state.active) {
      if (this.state.vaultUnlocked) {
        this.onVaultTimeout();
      }
      this.state = createInactiveSessionState();
      this.onExpire();
      return evalResult;
    }

    if (evalResult.vaultExpired && this.state.vaultUnlocked) {
      this.state = markSessionVaultLocked(this.state);
      this.onVaultTimeout();
    }

    return evalResult;
  }

  recordActivity(): SessionTimeoutEvaluation {
    const nowMs = this.clock.now();
    const monoMs = this.getMonotonicNow();
    const result = recordSessionActivity(this.state, nowMs, monoMs);

    if (result.evaluation.sessionExpired && this.state.active) {
      if (this.state.vaultUnlocked) {
        this.onVaultTimeout();
      }
      this.state = createInactiveSessionState();
      this.onExpire();
      return result.evaluation;
    }

    if (result.evaluation.vaultExpired && this.state.vaultUnlocked) {
      this.onVaultTimeout();
    }

    this.state = result.nextState;
    return result.evaluation;
  }
}
