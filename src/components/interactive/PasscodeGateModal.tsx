"use client";

/**
 * Legacy PIN gate modal neutralized for Checkpoint 7.1:
 * age switches use zero-PII boundary confirmation dialogs (ExperienceSwitchDialog / GrownUpCheckModal)
 * with no plaintext guardian or age PIN persistence.
 */
export function PasscodeGateModal() {
  return null;
}
