export const NEUTRAL_EXIT_PATH = "/recipes";
export const NEUTRAL_EXIT_TITLE = "Everyday Kitchen Recipes";

export interface TrackedRequestHandle {
  generationId: number;
  signal: AbortSignal;
  isCurrent: () => boolean;
  release: () => void;
}

/**
 * Tracks in-flight async requests with an increasing epoch and AbortControllers.
 * Calling cancelAll() aborts active controllers synchronously and invalidates all
 * earlier epochs so late responses can never repopulate cleared UI state.
 */
export class RequestGenerationTracker {
  private generationId = 0;
  private controllers = new Set<AbortController>();

  getCurrentGeneration(): number {
    return this.generationId;
  }

  getActiveCount(): number {
    return this.controllers.size;
  }

  beginRequest(): TrackedRequestHandle {
    const capturedGeneration = this.generationId;
    const controller = new AbortController();
    this.controllers.add(controller);

    return {
      generationId: capturedGeneration,
      signal: controller.signal,
      isCurrent: () =>
        this.generationId === capturedGeneration && !controller.signal.aborted,
      release: () => {
        this.controllers.delete(controller);
      },
    };
  }

  cancelAll(): number {
    this.generationId += 1;
    const snapshot = Array.from(this.controllers);
    this.controllers.clear();
    for (const controller of snapshot) {
      try {
        controller.abort("quick-exit");
      } catch {
        // Ignore abort errors on already-settled controllers
      }
    }
    return snapshot.length;
  }
}

export interface OrderedQuickExitDeps {
  cancelPendingRequests: () => void;
  stopAudio?: () => void;
  lockVault: () => void;
  endSession: () => void;
  navigateNeutral: (targetPath: string) => void;
}

/**
 * Executes Quick Exit in deterministic safety order synchronously before navigating
 * to the neutral destination, with no confirmation dialogs or delays.
 */
export function executeOrderedQuickExit(deps: OrderedQuickExitDeps): void {
  try {
    deps.cancelPendingRequests();
  } catch {
    // Best-effort cancellation must never block Quick Exit navigation
  }
  try {
    deps.stopAudio?.();
  } catch {
    // Ignore audio stop errors
  }
  try {
    deps.lockVault();
  } catch {
    // Best-effort lock before navigation
  }
  try {
    deps.endSession();
  } catch {
    // Best-effort session cleanup before navigation
  }
  deps.navigateNeutral(NEUTRAL_EXIT_PATH);
}
