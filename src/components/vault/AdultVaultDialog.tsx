"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  FileText,
  GraduationCap,
  HeartHandshake,
  Info,
  KeyRound,
  Lock,
  LockOpen,
  Plus,
  Shield,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import type { AdultTrack } from "@/types/dashboard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function AdultVaultControl() {
  const {
    ageGroup,
    adultTrack,
    vaultUnlocked,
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
  } = useSafeSteps();

  const [open, setOpen] = useState(false);
  const [checking, setChecking] = useState(false);
  const [vaultExists, setVaultExists] = useState<boolean | null>(null);

  // Create / Unlock passphrase state (cleared on lock/close)
  const [passphrase, setPassphrase] = useState("");
  const [confirmPassphrase, setConfirmPassphrase] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmWipeVault, setConfirmWipeVault] = useState(false);

  // Unlocked tabs & forms
  const [activeTab, setActiveTab] = useState<"paths" | "notes" | "safety">("paths");
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // Note form
  const [noteTitle, setNoteTitle] = useState("");
  const [noteTrack, setNoteTrack] = useState<AdultTrack | "general">(
    adultTrack ?? "general"
  );
  const [noteContent, setNoteContent] = useState("");

  // Safety Plan form
  const [planTitle, setPlanTitle] = useState("");
  const [planSafePlace, setPlanSafePlace] = useState("");
  const [planContacts, setPlanContacts] = useState("");
  const [planItems, setPlanItems] = useState("");
  const [planStepsRaw, setPlanStepsRaw] = useState("");

  // Legacy migration state (inspected only after unlock)
  const [migrationDeclined, setMigrationDeclined] = useState(false);
  const [importProgressChecked, setImportProgressChecked] = useState(true);
  const [importReflectionsChecked, setImportReflectionsChecked] = useState(true);
  const [migrationError, setMigrationError] = useState<string | null>(null);

  useEffect(() => {
    if (!vaultUnlocked) {
      setPassphrase("");
      setConfirmPassphrase("");
      setNoteTitle("");
      setNoteContent("");
      setPlanTitle("");
      setPlanSafePlace("");
      setPlanContacts("");
      setPlanItems("");
      setPlanStepsRaw("");
      setStatusNotice(null);
      setMigrationError(null);
    }
  }, [vaultUnlocked]);

  if (ageGroup !== "adult") return null;

  const handleOpenFlow = async () => {
    setAuthError(null);
    setConfirmWipeVault(false);
    setStatusNotice(null);
    setOpen(true);
    if (!vaultUnlocked) {
      setChecking(true);
      try {
        const exists = await checkVaultExists();
        setVaultExists(exists);
      } finally {
        setChecking(false);
      }
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passphrase !== confirmPassphrase) {
      setAuthError("Passphrases do not match.");
      return;
    }
    setBusy(true);
    try {
      const res = await createAdultVault(passphrase);
      setPassphrase("");
      setConfirmPassphrase("");
      if (!res.ok) {
        setAuthError(res.error ?? "Could not create vault.");
      } else {
        setVaultExists(true);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setBusy(true);
    try {
      const res = await unlockAdultVault(passphrase);
      setPassphrase("");
      if (!res.ok) {
        setAuthError(res.error ?? "Incorrect passphrase.");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSaveTrack = async (track: AdultTrack) => {
    setBusy(true);
    setStatusNotice(null);
    try {
      const ok = await saveCurrentTrackToVault(track);
      setStatusNotice(
        ok
          ? `${track === "campus-work" ? "Campus & Work" : "Home & Family"} progress encrypted and saved.`
          : "Could not save progress to vault."
      );
    } finally {
      setBusy(false);
    }
  };

  const handleSaveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    setBusy(true);
    setStatusNotice(null);
    try {
      const ok = await saveVaultNote({
        title: noteTitle,
        content: noteContent,
        track: noteTrack,
      });
      if (ok) {
        setNoteTitle("");
        setNoteContent("");
        setStatusNotice("Private note encrypted and saved.");
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSavePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!planSafePlace.trim() && !planContacts.trim() && !planStepsRaw.trim()) return;
    setBusy(true);
    setStatusNotice(null);
    try {
      const ok = await saveVaultSafetyPlan({
        title: planTitle,
        safePlace: planSafePlace,
        trustedContacts: planContacts,
        importantItems: planItems,
        steps: planStepsRaw.split(/\r?\n/),
      });
      if (ok) {
        setPlanTitle("");
        setPlanSafePlace("");
        setPlanContacts("");
        setPlanItems("");
        setPlanStepsRaw("");
        setStatusNotice("Safety plan encrypted and saved.");
      }
    } finally {
      setBusy(false);
    }
  };

  const legacyInspection =
    open && vaultUnlocked && !migrationDeclined ? inspectLegacyAdultData() : null;

  const handleMigrateLegacy = async () => {
    setBusy(true);
    setMigrationError(null);
    try {
      const res = await importLegacyAdultDataToVault({
        importProgress: importProgressChecked,
        importReflections: importReflectionsChecked,
      });
      if (!res.ok) {
        setMigrationError(res.error ?? "Migration failed.");
      } else {
        setStatusNotice("Selected legacy items encrypted into vault and plaintext copy removed.");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {/* Neutral entry bar: does NOT disclose whether a vault exists before deliberate entry */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-xs shadow-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
              vaultUnlocked
                ? "bg-secondary/15 text-secondary"
                : "bg-primary/10 text-primary"
            }`}
          >
            {vaultUnlocked ? (
              <LockOpen className="h-4 w-4" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-foreground truncate">
              {vaultUnlocked
                ? "Adult Private Vault (Unlocked in Memory)"
                : "Private Vault (Optional)"}
            </p>
            <p className="text-[11px] text-muted-foreground truncate">
              {vaultUnlocked
                ? "Deliberately save Campus & Work or Home & Family progress, private notes, or safety plans."
                : "Learning as a guest with no unencrypted saved records. Open the Private Vault if you choose to save encrypted records on this device."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {vaultUnlocked && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={lockVault}
            >
              <Lock className="h-3.5 w-3.5" />
              Lock Vault
            </Button>
          )}
          <Button
            type="button"
            size="sm"
            variant={vaultUnlocked ? "secondary" : "outline"}
            onClick={() => void handleOpenFlow()}
          >
            <KeyRound className="h-3.5 w-3.5" />
            {vaultUnlocked ? "Manage Private Vault" : "Open Private Vault"}
          </Button>
        </div>
      </div>

      <Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          if (!nextOpen) {
            setPassphrase("");
            setConfirmPassphrase("");
            setAuthError(null);
            setConfirmWipeVault(false);
          }
        }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex flex-wrap items-center justify-between gap-2 pr-6">
              <DialogTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Adult Private Vault (Device-Only AES-256-GCM)
              </DialogTitle>
              {vaultUnlocked && (
                <Button type="button" size="sm" variant="outline" onClick={lockVault}>
                  <Lock className="h-3.5 w-3.5" />
                  Lock Vault Now
                </Button>
              )}
            </div>
            <DialogDescription>
              Optional client-side encrypted vault for both 18+ tracks (Campus &amp; Work and Home
              &amp; Family), private notes, and safety plans.
            </DialogDescription>
          </DialogHeader>

          {checking ? (
            <p className="py-6 text-center text-xs text-muted-foreground">
              Checking local vault availability...
            </p>
          ) : !vaultUnlocked ? (
            <div className="space-y-4 text-xs sm:text-sm">
              {/* Transparency Disclosure */}
              <div className="rounded-xl border border-border bg-muted/40 p-3.5 text-xs text-muted-foreground space-y-1.5">
                <p className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                  <Info className="h-4 w-4 text-secondary shrink-0" />
                  Important privacy &amp; safety disclosures
                </p>
                <ul className="list-disc pl-4 space-y-1">
                  <li>
                    Stored only on this device (IndexedDB). There is{" "}
                    <strong>no online account</strong> and <strong>no cloud sync</strong>.
                  </li>
                  <li>
                    <strong>No passphrase recovery:</strong> if you forget your passphrase, your
                    encrypted vault data is permanently inaccessible.
                  </li>
                  <li>
                    Clearing browser data or losing this device may remove or lose access to the
                    vault.
                  </li>
                  <li>
                    Other people with device access may still see the app or tamper with local
                    storage. Encryption protects stored vault content, but cannot protect against
                    a compromised device or malicious browser extensions.
                  </li>
                </ul>
              </div>

              {authError && (
                <div
                  role="alert"
                  className="rounded-xl border border-destructive/35 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive"
                >
                  {authError}
                </div>
              )}

              {!vaultExists ? (
                <form onSubmit={(e) => void handleCreate(e)} className="space-y-3">
                  <h3 className="text-sm font-bold text-foreground">
                    Create Optional Private Vault
                  </h3>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground">
                      Create Strong Passphrase (min 10 chars, mixed letters + numbers/symbols)
                    </label>
                    <Input
                      type="password"
                      autoComplete="new-password"
                      value={passphrase}
                      onChange={(e) => setPassphrase(e.target.value)}
                      placeholder="Enter a strong passphrase"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-foreground">
                      Confirm Passphrase
                    </label>
                    <Input
                      type="password"
                      autoComplete="new-password"
                      value={confirmPassphrase}
                      onChange={(e) => setConfirmPassphrase(e.target.value)}
                      placeholder="Re-enter passphrase"
                    />
                  </div>
                  <div className="flex flex-wrap justify-end gap-2 pt-1">
                    <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                      Continue as Guest
                    </Button>
                    <Button type="submit" disabled={busy || !passphrase || !confirmPassphrase}>
                      {busy ? "Deriving Key & Encrypting..." : "Create Encrypted Vault"}
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  <form onSubmit={(e) => void handleUnlock(e)} className="space-y-3">
                    <h3 className="text-sm font-bold text-foreground">Unlock Private Vault</h3>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-foreground">Passphrase</label>
                      <Input
                        type="password"
                        autoComplete="current-password"
                        value={passphrase}
                        onChange={(e) => setPassphrase(e.target.value)}
                        placeholder="Enter your vault passphrase"
                      />
                    </div>
                    <div className="flex flex-wrap justify-end gap-2 pt-1">
                      <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                        Continue as Guest
                      </Button>
                      <Button type="submit" disabled={busy || !passphrase}>
                        {busy ? "Decrypting..." : "Unlock Vault"}
                      </Button>
                    </div>
                  </form>

                  <div className="border-t border-border pt-3">
                    {!confirmWipeVault ? (
                      <button
                        type="button"
                        onClick={() => setConfirmWipeVault(true)}
                        className="text-xs font-medium text-destructive underline hover:opacity-80"
                      >
                        Forgot passphrase? Permanently delete local encrypted vault
                      </button>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-xs">
                        <span className="font-medium text-destructive">
                          Permanently delete encrypted vault from this device? This cannot be
                          undone.
                        </span>
                        <div className="flex gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() => setConfirmWipeVault(false)}
                          >
                            Cancel
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="destructive"
                            onClick={async () => {
                              await deleteEntireVault();
                              setVaultExists(false);
                              setConfirmWipeVault(false);
                            }}
                          >
                            Delete Vault
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            vaultPayload && (
              <div className="space-y-4 text-xs sm:text-sm">
                {statusNotice && (
                  <div className="flex items-center gap-2 rounded-xl border border-secondary/35 bg-eswas-tealTint/40 px-3.5 py-2.5 text-xs font-medium text-secondary">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{statusNotice}</span>
                  </div>
                )}

                {/* One-time Explicit Legacy Migration Flow */}
                {legacyInspection?.hasLegacyData && (
                  <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 space-y-2.5 text-xs">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="font-bold text-foreground">
                          Legacy Unencrypted Adult Data Found Locally
                        </p>
                        <p className="text-muted-foreground">
                          Older plaintext adult data was found in browser <code>localStorage</code>.
                          Choose whether to encrypt eligible items into your Private Vault and
                          remove the plaintext copy. AI Tutor conversations and child/teen data are
                          never imported.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1.5 pl-6">
                      {(legacyInspection.campusWorkProgress ||
                        legacyInspection.homeFamilyProgress) && (
                        <label className="flex items-center gap-2 font-medium text-foreground">
                          <input
                            type="checkbox"
                            checked={importProgressChecked}
                            onChange={(e) => setImportProgressChecked(e.target.checked)}
                          />
                          <span>Import adult learning progress (Campus &amp; Work / Home &amp; Family)</span>
                        </label>
                      )}
                      {legacyInspection.reflections.length > 0 && (
                        <label className="flex items-center gap-2 font-medium text-foreground">
                          <input
                            type="checkbox"
                            checked={importReflectionsChecked}
                            onChange={(e) => setImportReflectionsChecked(e.target.checked)}
                          />
                          <span>
                            Import {legacyInspection.reflections.length} saved reflection(s) as
                            encrypted notes
                          </span>
                        </label>
                      )}
                      {legacyInspection.hasSupportRequests && (
                        <p className="text-[11px] text-muted-foreground">
                          Legacy support-request notes will be cleared only if you import &amp;
                          remove the legacy record.
                        </p>
                      )}
                    </div>

                    {migrationError && (
                      <p className="text-xs font-semibold text-destructive pl-6">
                        {migrationError}
                      </p>
                    )}

                    <div className="flex flex-wrap justify-end gap-2 pl-6">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => setMigrationDeclined(true)}
                      >
                        Decline (Keep Untouched)
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        disabled={busy}
                        onClick={() => void handleMigrateLegacy()}
                      >
                        Encrypt Selected &amp; Remove Plaintext
                      </Button>
                    </div>
                  </div>
                )}

                {/* Unlocked Navigation Tabs */}
                <div className="grid grid-cols-3 rounded-xl border border-border bg-muted p-1 gap-1">
                  {(
                    [
                      { id: "paths", label: "Learning Paths", Icon: BookOpen },
                      {
                        id: "notes",
                        label: `Notes (${vaultPayload.notes.length})`,
                        Icon: FileText,
                      },
                      {
                        id: "safety",
                        label: `Safety Plans (${vaultPayload.safetyPlans.length})`,
                        Icon: ShieldAlert,
                      },
                    ] as const
                  ).map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveTab(id)}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition ${
                        activeTab === id
                          ? "bg-card text-foreground shadow-sm"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="truncate">{label}</span>
                    </button>
                  ))}
                </div>

                {/* Tab 1: Separate Adult Learning Paths */}
                {activeTab === "paths" && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {/* Campus & Work */}
                    <div className="rounded-xl border border-border bg-card p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground">
                          <GraduationCap className="h-4 w-4 text-secondary" />
                          Campus &amp; Work
                        </span>
                        {vaultPayload.campusWorkProgress && (
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            aria-label="Delete Campus & Work progress"
                            onClick={() => void deleteVaultTrackProgress("campus-work")}
                            className="h-7 px-2 text-destructive"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {vaultPayload.campusWorkProgress
                          ? `${vaultPayload.campusWorkProgress.completedLessonIds.length} completed · ${vaultPayload.campusWorkProgress.xpTotal} XP`
                          : "No saved progress in vault yet."}
                      </p>
                      <div className="flex flex-col gap-2">
                        {vaultPayload.campusWorkProgress && (
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => {
                              resumeTrackFromVault("campus-work");
                              setOpen(false);
                            }}
                          >
                            Resume Campus &amp; Work
                          </Button>
                        )}
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled={busy}
                          onClick={() => void handleSaveTrack("campus-work")}
                        >
                          Save Current Campus &amp; Work Progress
                        </Button>
                      </div>
                    </div>

                    {/* Home & Family */}
                    <div className="rounded-xl border border-border bg-card p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-foreground">
                          <HeartHandshake className="h-4 w-4 text-primary" />
                          Home &amp; Family
                        </span>
                        {vaultPayload.homeFamilyProgress && (
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            aria-label="Delete Home & Family progress"
                            onClick={() => void deleteVaultTrackProgress("home-family")}
                            className="h-7 px-2 text-destructive"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {vaultPayload.homeFamilyProgress
                          ? `${vaultPayload.homeFamilyProgress.completedLessonIds.length} completed · ${vaultPayload.homeFamilyProgress.xpTotal} XP`
                          : "No saved progress in vault yet."}
                      </p>
                      <div className="flex flex-col gap-2">
                        {vaultPayload.homeFamilyProgress && (
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => {
                              resumeTrackFromVault("home-family");
                              setOpen(false);
                            }}
                          >
                            Resume Home &amp; Family
                          </Button>
                        )}
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled={busy}
                          onClick={() => void handleSaveTrack("home-family")}
                        >
                          Save Current Home &amp; Family Progress
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 2: Private Notes */}
                {activeTab === "notes" && (
                  <div className="space-y-4">
                    <form
                      onSubmit={(e) => void handleSaveNote(e)}
                      className="rounded-xl border border-border bg-card p-3.5 space-y-2.5"
                    >
                      <p className="text-xs font-bold text-foreground">
                        Save Private Note (Encrypted)
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <Input
                          value={noteTitle}
                          onChange={(e) => setNoteTitle(e.target.value)}
                          placeholder="Note title (optional)"
                        />
                        <select
                          aria-label="Note category"
                          value={noteTrack}
                          onChange={(e) =>
                            setNoteTrack(e.target.value as AdultTrack | "general")
                          }
                          className="h-10 rounded-xl border border-input bg-background px-3 text-xs"
                        >
                          <option value="general">General</option>
                          <option value="campus-work">Campus &amp; Work</option>
                          <option value="home-family">Home &amp; Family</option>
                        </select>
                      </div>
                      <textarea
                        rows={3}
                        value={noteContent}
                        onChange={(e) => setNoteContent(e.target.value)}
                        placeholder="Write a personal note to encrypt and keep only inside this vault..."
                        className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs"
                      />
                      <Button type="submit" size="sm" disabled={busy || !noteContent.trim()}>
                        <Plus className="h-3.5 w-3.5" />
                        Encrypt &amp; Save Note
                      </Button>
                    </form>

                    {vaultPayload.notes.length === 0 ? (
                      <p className="text-center text-xs text-muted-foreground py-3">
                        No private notes saved yet.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {vaultPayload.notes.map((note) => (
                          <div
                            key={note.id}
                            className="rounded-xl border border-border bg-card p-3 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-bold text-foreground">{note.title}</p>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                aria-label={`Delete note ${note.title}`}
                                onClick={() => void deleteVaultNote(note.id)}
                                className="h-7 px-2 text-destructive"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                            <p className="text-xs text-foreground/90 whitespace-pre-wrap">
                              {note.content}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Tab 3: Safety Plans */}
                {activeTab === "safety" && (
                  <div className="space-y-4">
                    <form
                      onSubmit={(e) => void handleSavePlan(e)}
                      className="rounded-xl border border-border bg-card p-3.5 space-y-2.5"
                    >
                      <p className="text-xs font-bold text-foreground">
                        Save Personal Safety Plan (Encrypted)
                      </p>
                      <Input
                        value={planTitle}
                        onChange={(e) => setPlanTitle(e.target.value)}
                        placeholder="Plan title (e.g., Personal Safety Plan)"
                      />
                      <Input
                        value={planSafePlace}
                        onChange={(e) => setPlanSafePlace(e.target.value)}
                        placeholder="Safe place to go in an emergency"
                      />
                      <Input
                        value={planContacts}
                        onChange={(e) => setPlanContacts(e.target.value)}
                        placeholder="Trusted contacts or local support desk"
                      />
                      <Input
                        value={planItems}
                        onChange={(e) => setPlanItems(e.target.value)}
                        placeholder="Important documents / items to keep ready"
                      />
                      <textarea
                        rows={3}
                        value={planStepsRaw}
                        onChange={(e) => setPlanStepsRaw(e.target.value)}
                        placeholder="Action steps (one per line)..."
                        className="w-full rounded-xl border border-input bg-background px-3 py-2 text-xs"
                      />
                      <Button
                        type="submit"
                        size="sm"
                        disabled={
                          busy ||
                          (!planSafePlace.trim() &&
                            !planContacts.trim() &&
                            !planStepsRaw.trim())
                        }
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Encrypt &amp; Save Safety Plan
                      </Button>
                    </form>

                    {vaultPayload.safetyPlans.length === 0 ? (
                      <p className="text-center text-xs text-muted-foreground py-3">
                        No safety plans saved yet.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {vaultPayload.safetyPlans.map((plan) => (
                          <div
                            key={plan.id}
                            className="rounded-xl border border-border bg-card p-3 space-y-1.5 text-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-bold text-foreground">{plan.title}</p>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                aria-label={`Delete safety plan ${plan.title}`}
                                onClick={() => void deleteVaultSafetyPlan(plan.id)}
                                className="h-7 px-2 text-destructive"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                            {plan.safePlace && (
                              <p>
                                <strong>Safe place:</strong> {plan.safePlace}
                              </p>
                            )}
                            {plan.trustedContacts && (
                              <p>
                                <strong>Trusted contacts:</strong> {plan.trustedContacts}
                              </p>
                            )}
                            {plan.importantItems && (
                              <p>
                                <strong>Important items:</strong> {plan.importantItems}
                              </p>
                            )}
                            {plan.steps.length > 0 && (
                              <ul className="list-disc pl-4 text-muted-foreground">
                                {plan.steps.map((st, idx) => (
                                  <li key={idx}>{st}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Delete Entire Vault */}
                <div className="border-t border-border pt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-muted-foreground">
                    Vault locks automatically when switching experiences or hiding the app.
                  </span>
                  {!confirmWipeVault ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:bg-destructive/10"
                      onClick={() => setConfirmWipeVault(true)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete Entire Vault
                    </Button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => setConfirmWipeVault(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        onClick={async () => {
                          await deleteEntireVault();
                          setVaultExists(false);
                          setConfirmWipeVault(false);
                        }}
                      >
                        Confirm Delete Vault
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
