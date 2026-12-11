"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
  UserPlus,
} from "lucide-react";
import { useSafeSteps } from "@/hooks/useSafeStepsStore";
import {
  AdultTrack,
  ChildAvatarId,
  ChildLearningPath,
  GuardianConsentStatus,
  RegisteredDemoAccount,
} from "@/types/dashboard";
import { CHILD_PATH_META } from "@/data/child-paths";
import { ChildPathIcon } from "@/components/dashboard/Illustrations";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

export type RegisterPathKey = "child" | "teen" | "adult-campus" | "adult-family";

interface ChildDraft {
  id: string;
  nickname: string;
  ageBand: "5-7" | "8-10";
  learningPath: ChildLearningPath | "";
  gender: "prefer_not_to_say" | "girl" | "boy";
  avatarId: ChildAvatarId;
}

const DEFAULT_CHILD_DRAFT = (seed = 1): ChildDraft => ({
  id: `draft-${seed}`,
  nickname: "",
  ageBand: "5-7",
  learningPath: "",
  gender: "prefer_not_to_say",
  avatarId: "sun",
});

function ZeroPiiNotice() {
  return (
    <div className="rounded-xl border border-[#0e7c86]/25 bg-[#e0f3f4]/60 p-3 text-xs text-[#2b1a2e]">
      <p className="font-semibold text-[#0e7c86]">Zero Personal Data Promise</p>
      <p className="mt-0.5 text-[#6a566d]">
        We never ask for your real name, phone number, email, date of birth, or National ID. Choose
        any fun nickname — all progress stays private on this device only.
      </p>
    </div>
  );
}

function ChildProfilesEditor({
  childrenList,
  onChange,
}: {
  childrenList: ChildDraft[];
  onChange: (next: ChildDraft[]) => void;
}) {
  const updateChild = (idx: number, patch: Partial<ChildDraft>) => {
    onChange(childrenList.map((c, i) => (i === idx ? { ...c, ...patch } : c)));
  };

  return (
    <div className="space-y-4">
      {childrenList.map((child, idx) => (
        <div
          key={child.id}
          className="rounded-2xl border border-[#ead8e8] bg-[#fdf8fc] p-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7a2e7e]">
              Child Learning Profile {idx + 1}
            </span>
            {childrenList.length > 1 && (
              <button
                type="button"
                onClick={() => onChange(childrenList.filter((_, i) => i !== idx))}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[#b3261e] hover:bg-[#fde6df]"
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#2b1a2e]">
                Fun Nickname (not real name) *
              </label>
              <Input
                maxLength={24}
                value={child.nickname}
                onChange={(e) => updateChild(idx, { nickname: e.target.value })}
                placeholder="e.g., Sunny Lion"
                className="bg-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#2b1a2e]">Age Group (5–10) *</label>
              <div className="grid grid-cols-2 gap-2">
                {(["5-7", "8-10"] as const).map((band) => (
                  <button
                    key={band}
                    type="button"
                    onClick={() => updateChild(idx, { ageBand: band })}
                    className={`h-10 rounded-xl border text-xs font-semibold ${
                      child.ageBand === band
                        ? "border-[#7a2e7e] bg-[#f1dff0] text-[#7a2e7e]"
                        : "border-[#ead8e8] bg-white text-[#6a566d]"
                    }`}
                  >
                    Ages {band}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <label className="text-xs font-semibold text-[#2b1a2e]">Learning Path *</label>
              <span className="text-[11px] text-[#6a566d]">
                Selects storybook modules only (shared core safety is in both)
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {(["girls", "boys"] as ChildLearningPath[]).map((pathKey) => {
                const meta = CHILD_PATH_META[pathKey];
                const selected = child.learningPath === pathKey;
                const isGirls = pathKey === "girls";
                return (
                  <button
                    key={pathKey}
                    type="button"
                    onClick={() =>
                      updateChild(idx, {
                        learningPath: pathKey,
                        gender: pathKey === "girls" ? "girl" : "boy",
                      })
                    }
                    className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition ${
                      selected
                        ? isGirls
                          ? "border-[#7a2e7e] bg-[#f6e9f4] shadow-soft"
                          : "border-[#0e7c86] bg-[#e0f3f4]/80 shadow-soft"
                        : "border-[#ead8e8] bg-white hover:border-[#7a2e7e]/40"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        isGirls ? "bg-[#f1dff0] text-[#7a2e7e]" : "bg-[#d5eff1] text-[#0e7c86]"
                      }`}
                      aria-hidden="true"
                    >
                      <ChildPathIcon path={pathKey} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block text-xs font-bold ${
                          selected
                            ? isGirls
                              ? "text-[#7a2e7e]"
                              : "text-[#0e7c86]"
                            : "text-[#2b1a2e]"
                        }`}
                      >
                        {meta.title}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-[#6a566d]">
                        {meta.shortDescription}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#6a566d]">
                Preference (optional)
              </label>
              <select
                value={child.gender}
                onChange={(e) => {
                  const nextGender = e.target.value as ChildDraft["gender"];
                  updateChild(idx, {
                    gender: nextGender,
                    ...(nextGender === "girl"
                      ? { learningPath: "girls" }
                      : nextGender === "boy"
                        ? { learningPath: "boys" }
                        : {}),
                  });
                }}
                className="flex h-10 w-full rounded-xl border border-input bg-white px-3 py-2 text-sm text-[#2b1a2e]"
              >
                <option value="prefer_not_to_say">Prefer not to say</option>
                <option value="girl">Girl</option>
                <option value="boy">Boy</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#6a566d]">Avatar</label>
              <div className="grid grid-cols-4 gap-1.5">
                {(["sun", "lion", "star", "tree"] as ChildAvatarId[]).map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => updateChild(idx, { avatarId: av })}
                    className={`h-10 rounded-xl border text-xs font-semibold capitalize ${
                      child.avatarId === av
                        ? "border-[#7a2e7e] bg-[#f1dff0] text-[#7a2e7e]"
                        : "border-[#ead8e8] bg-white text-[#6a566d]"
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => onChange([...childrenList, DEFAULT_CHILD_DRAFT(Date.now())])}
      >
        <Plus className="h-4 w-4" />
        Add another child profile
      </Button>
    </div>
  );
}

export function RegistrationFlow({
  selectedPath,
  onBackToSelection,
  onResetAll,
}: {
  selectedPath: RegisterPathKey;
  onBackToSelection: () => void;
  onResetAll: () => void;
}) {
  const router = useRouter();
  const { registerDemoProfile, enterLearningPath, registeredAccounts } = useSafeSteps();

  const [step, setStep] = useState<1 | 2>(1);
  const [error, setError] = useState<string | null>(null);
  const [completedAccount, setCompletedAccount] = useState<RegisteredDemoAccount | null>(null);

  // Little Learners (5-10)
  const [childrenDrafts, setChildrenDrafts] = useState<ChildDraft[]>([DEFAULT_CHILD_DRAFT(1)]);

  // Teen (11-18)
  const [teenNickname, setTeenNickname] = useState("");
  const [teenBand, setTeenBand] = useState<"11-14" | "15-18">("15-18");
  const [guardianConsent, setGuardianConsent] =
    useState<GuardianConsentStatus>("consent_recorded");

  // Adult (18+)
  const [adultNickname, setAdultNickname] = useState("");
  const [adultTrack, setAdultTrack] = useState<AdultTrack>(
    selectedPath === "adult-family" ? "home-family" : "campus-work"
  );
  const [createFamilySpace, setCreateFamilySpace] = useState(
    selectedPath === "adult-family"
  );
  const [familySpaceName, setFamilySpaceName] = useState("");
  const [addChildrenInAdult, setAddChildrenInAdult] = useState(false);
  const [adultChildrenDrafts, setAdultChildrenDrafts] = useState<ChildDraft[]>([
    DEFAULT_CHILD_DRAFT(2),
  ]);

  const isChild = selectedPath === "child";
  const isTeen = selectedPath === "teen";
  const isAdult = selectedPath === "adult-campus" || selectedPath === "adult-family";

  const stepLabels = isChild
    ? ["Choose Path", "Child Nickname & Stories", "Ready"]
    : isTeen
    ? ["Choose Path", "Anonymous Teen Setup", "Ready"]
    : ["Choose Path", "Track & Safe Space", "Ready"];

  const progressPct = step === 1 ? 66 : 100;

  const handleSubmitRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isChild) {
      for (let i = 0; i < childrenDrafts.length; i++) {
        const ch = childrenDrafts[i];
        if (!ch.nickname.trim()) {
          return setError(`Please enter a fun nickname for Child Profile ${i + 1}.`);
        }
        if (!ch.learningPath) {
          return setError(
            `Please choose Girls' Learning Path or Boys' Learning Path for Child Profile ${i + 1}.`
          );
        }
      }

      const primaryNick = childrenDrafts[0]?.nickname.trim() || "Little Learner";
      const account = registerDemoProfile({
        ageGroup: "child",
        displayName: primaryNick,
        ageLabel: "Ages 5–10 (Anonymous)",
        children: childrenDrafts.map((c) => ({
          nickname: c.nickname.trim(),
          age: c.ageBand === "5-7" ? 6 : 9,
          learningPath: c.learningPath as ChildLearningPath,
          gender: c.gender,
          avatarId: c.avatarId,
        })),
      });

      setCompletedAccount(account);
      setStep(2);
      return;
    }

    if (isTeen) {
      const nick = teenNickname.trim() || "Youth Learner";
      const account = registerDemoProfile({
        ageGroup: "teen",
        displayName: nick,
        ageLabel: `Ages ${teenBand} (Anonymous)`,
        guardianConsentStatus: guardianConsent,
      });

      setCompletedAccount(account);
      setStep(2);
      return;
    }

    if (isAdult) {
      if (adultTrack === "home-family" && addChildrenInAdult) {
        for (let i = 0; i < adultChildrenDrafts.length; i++) {
          const ch = adultChildrenDrafts[i];
          if (!ch.nickname.trim()) {
            return setError(`Please enter a fun nickname for Child Profile ${i + 1}.`);
          }
          if (!ch.learningPath) {
            return setError(
              `Please choose Girls' Learning Path or Boys' Learning Path for Child Profile ${i + 1}.`
            );
          }
        }
      }

      const nick = adultNickname.trim() || "Adult Learner";
      const account = registerDemoProfile({
        ageGroup: "adult",
        adultTrack,
        displayName: nick,
        ageLabel:
          adultTrack === "campus-work"
            ? "Adults 18+ · Campus & Work (Anonymous)"
            : "Adults 18+ · Home & Family (Anonymous)",
        familySpaceName:
          adultTrack === "home-family" && createFamilySpace
            ? familySpaceName.trim() || "Family Safe Space"
            : undefined,
        children:
          adultTrack === "home-family" && addChildrenInAdult
            ? adultChildrenDrafts.map((c) => ({
                nickname: c.nickname.trim(),
                age: c.ageBand === "5-7" ? 6 : 9,
                learningPath: c.learningPath as ChildLearningPath,
                gender: c.gender,
                avatarId: c.avatarId,
              }))
            : undefined,
      });

      setCompletedAccount(account);
      setStep(2);
    }
  };

  const handleEnterExperience = (destination = "/dashboard") => {
    if (!completedAccount) return;
    enterLearningPath(
      completedAccount.ageGroup,
      completedAccount.adultTrack ?? null
    );
    router.push(destination);
  };

  return (
    <Card className="mx-auto mt-6 max-w-2xl border-[#ead8e8] bg-white shadow-card">
      <CardContent className="space-y-6 p-6 sm:p-8">
        {/* Progress Indicator */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#6a566d]">
            <span className="text-[#7a2e7e]">
              {isChild
                ? "Little Learners (5–10) · Story Space"
                : isTeen
                ? "Know Your Rights (11–18) · Youth Space"
                : adultTrack === "campus-work"
                ? "Adults (18+) · Campus and Work"
                : "Adults (18+) · Home and Family"}
            </span>
            <span>{progressPct}% complete</span>
          </div>
          <Progress value={progressPct} />
          <div className="grid grid-cols-3 gap-1.5 text-center text-[11px]">
            {stepLabels.map((label, idx) => {
              const activeIdx = step;
              const done = idx < activeIdx;
              const current = idx === activeIdx;
              return (
                <div
                  key={label}
                  className={`rounded-lg px-2 py-1 font-medium ${
                    current
                      ? "bg-[#f1dff0] font-bold text-[#7a2e7e]"
                      : done
                      ? "bg-[#e0f3f4] text-[#0e7c86]"
                      : "bg-[#fdf8fc] text-[#6a566d]"
                  }`}
                >
                  {idx + 1}. {label}
                </div>
              );
            })}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-[#b3261e]/30 bg-[#fde6df]/70 px-4 py-3 text-xs sm:text-sm font-medium text-[#b3261e]"
          >
            {error}
          </div>
        )}

        {step === 1 && (
          <form onSubmit={handleSubmitRegistration} className="space-y-4">
            <ZeroPiiNotice />

            {isChild && (
              <>
                <div>
                  <h2 className="text-xl font-bold text-[#2b1a2e]">
                    Set Up Child Learning Profile(s)
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#6a566d]">
                    Pick a playful nickname, age bracket (5–7 or 8–10), and storybook path.
                    Children stay inside their own isolated Little Learners space.
                  </p>
                </div>
                <ChildProfilesEditor
                  childrenList={childrenDrafts}
                  onChange={setChildrenDrafts}
                />
              </>
            )}

            {isTeen && (
              <>
                <div>
                  <h2 className="text-xl font-bold text-[#2b1a2e]">
                    Anonymous Youth Space Setup (11–18)
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#6a566d]">
                    Pick any nickname you like (optional) and confirm your age group. Adult content
                    and moderation dashboards remain hidden.
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#2b1a2e]">
                    Preferred Nickname (optional, never your real name)
                  </label>
                  <Input
                    maxLength={24}
                    value={teenNickname}
                    onChange={(e) => setTeenNickname(e.target.value)}
                    placeholder="e.g., Horizon Learner"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#2b1a2e]">Age Group *</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(["11-14", "15-18"] as const).map((band) => (
                      <button
                        key={band}
                        type="button"
                        onClick={() => setTeenBand(band)}
                        className={`h-10 rounded-xl border text-xs font-semibold ${
                          teenBand === band
                            ? "border-[#7a2e7e] bg-[#f1dff0] text-[#7a2e7e]"
                            : "border-[#ead8e8] bg-white text-[#6a566d]"
                        }`}
                      >
                        Ages {band}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#2b1a2e]">
                    Trusted Adult Note (no phone number needed)
                  </label>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setGuardianConsent("consent_recorded")}
                      className={`rounded-xl border p-3 text-left text-xs ${
                        guardianConsent === "consent_recorded"
                          ? "border-[#7a2e7e] bg-[#f1dff0]/60 text-[#7a2e7e]"
                          : "border-[#ead8e8] text-[#6a566d]"
                      }`}
                    >
                      <span className="block font-bold">With Trusted Adult Guidance</span>
                      <span className="mt-0.5 block text-[11px]">
                        A parent, teacher, or trusted elder knows I use እሷስ.
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setGuardianConsent("discreet_counselor_support")}
                      className={`rounded-xl border p-3 text-left text-xs ${
                        guardianConsent === "discreet_counselor_support"
                          ? "border-[#0e7c86] bg-[#e0f3f4]/60 text-[#0e7c86]"
                          : "border-[#ead8e8] text-[#6a566d]"
                      }`}
                    >
                      <span className="block font-bold">Independent Private Reading</span>
                      <span className="mt-0.5 block text-[11px]">
                        Learning privately with direct access to Youth Safe Helpers.
                      </span>
                    </button>
                  </div>
                </div>
              </>
            )}

            {isAdult && (
              <>
                <div>
                  <h2 className="text-xl font-bold text-[#2b1a2e]">
                    Adult Workspace Setup (18+)
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#6a566d]">
                    Choose an anonymous nickname and select your learning track. No personal contact
                    or ID details are required.
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#2b1a2e]">
                    Preferred Nickname (optional)
                  </label>
                  <Input
                    maxLength={24}
                    value={adultNickname}
                    onChange={(e) => setAdultNickname(e.target.value)}
                    placeholder="e.g., Addis Mentor"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#2b1a2e]">Adult Learning Track *</label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setAdultTrack("campus-work")}
                      className={`rounded-2xl border p-3.5 text-left transition ${
                        adultTrack === "campus-work"
                          ? "border-[#0e7c86] bg-[#e0f3f4]/60"
                          : "border-[#ead8e8] hover:border-[#0e7c86]/50"
                      }`}
                    >
                      <span className="block text-sm font-bold text-[#2b1a2e]">
                        Campus and Work
                      </span>
                      <span className="mt-0.5 block text-xs text-[#6a566d]">
                        Unmarried adults · consent, workplace &amp; campus rights
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAdultTrack("home-family");
                        setCreateFamilySpace(true);
                      }}
                      className={`rounded-2xl border p-3.5 text-left transition ${
                        adultTrack === "home-family"
                          ? "border-[#7a2e7e] bg-[#f1dff0]/60"
                          : "border-[#ead8e8] hover:border-[#7a2e7e]/50"
                      }`}
                    >
                      <span className="block text-sm font-bold text-[#2b1a2e]">
                        Home and Family
                      </span>
                      <span className="mt-0.5 block text-xs text-[#6a566d]">
                        Married adults · Family Code &amp; parent coaching
                      </span>
                    </button>
                  </div>
                </div>

                {adultTrack === "home-family" && (
                  <div className="space-y-3 rounded-2xl border border-[#ead8e8] bg-[#fdf8fc] p-4">
                    <label className="flex items-center gap-2 text-xs font-semibold text-[#2b1a2e]">
                      <input
                        type="checkbox"
                        checked={createFamilySpace}
                        onChange={(e) => setCreateFamilySpace(e.target.checked)}
                        className="h-4 w-4 accent-[#7a2e7e]"
                      />
                      <span>Set up an anonymous Family / Safe Space</span>
                    </label>

                    {createFamilySpace && (
                      <div className="space-y-3 pt-1">
                        <div className="space-y-1">
                          <label className="text-xs font-semibold text-[#6a566d]">
                            Family / Safe Space Nickname (optional)
                          </label>
                          <Input
                            maxLength={32}
                            value={familySpaceName}
                            onChange={(e) => setFamilySpaceName(e.target.value)}
                            placeholder="e.g., Sunrise Family Club"
                            className="bg-white"
                          />
                        </div>

                        <label className="flex items-center gap-2 text-xs font-medium text-[#2b1a2e]">
                          <input
                            type="checkbox"
                            checked={addChildrenInAdult}
                            onChange={(e) => setAddChildrenInAdult(e.target.checked)}
                            className="h-4 w-4 accent-[#7a2e7e]"
                          />
                          <span>
                            Add child profile(s) now (you can also add children later in Parent
                            View)
                          </span>
                        </label>

                        {addChildrenInAdult && (
                          <ChildProfilesEditor
                            childrenList={adultChildrenDrafts}
                            onChange={setAdultChildrenDrafts}
                          />
                        )}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <Button type="button" variant="outline" onClick={onBackToSelection}>
                <ArrowLeft className="h-4 w-4" />
                Back to Paths
              </Button>
              <Button type="submit" variant="secondary">
                <UserPlus className="h-4 w-4" />
                Create Anonymous Profile
              </Button>
            </div>
          </form>
        )}

        {step === 2 && completedAccount && (
          <div className="space-y-5 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e0f3f4] text-[#0e7c86]">
              <CheckCircle2 className="h-7 w-7" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#2b1a2e]">
                Anonymous Profile Ready
              </h2>
              <p className="mt-1 text-sm text-[#6a566d]">
                Saved strictly on this device with zero personal information collected.
              </p>
            </div>

            <div className="rounded-2xl border border-[#ead8e8] bg-[#fdf8fc] p-4 text-left text-xs sm:text-sm space-y-1.5">
              <p>
                <strong className="text-[#2b1a2e]">Nickname:</strong> {completedAccount.displayName}
              </p>
              <p>
                <strong className="text-[#2b1a2e]">Age Space:</strong> {completedAccount.ageLabel}
              </p>
              {completedAccount.childNicknames && completedAccount.childNicknames.length > 0 && (
                <p>
                  <strong className="text-[#2b1a2e]">Child Profile(s):</strong>{" "}
                  {completedAccount.childNicknames.join(", ")}
                </p>
              )}
              {completedAccount.familySpaceName && (
                <p>
                  <strong className="text-[#2b1a2e]">Family / Safe Space:</strong>{" "}
                  {completedAccount.familySpaceName}
                </p>
              )}
              <p className="flex items-center gap-1.5 pt-1 text-[11px] text-[#0e7c86]">
                <Lock className="h-3.5 w-3.5 shrink-0" />
                Zero names, phone numbers, emails, or IDs stored. Local profiles on device:{" "}
                {registeredAccounts.length}.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button onClick={() => handleEnterExperience("/dashboard")}>
                <ShieldCheck className="h-4 w-4" />
                Enter Learning Experience
              </Button>
              {completedAccount.adultTrack === "home-family" && (
                <Button
                  variant="secondary"
                  onClick={() => handleEnterExperience("/parent-educator")}
                >
                  Open Family Club Parent View
                </Button>
              )}
              <Button variant="outline" onClick={onResetAll}>
                Create another nickname
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
