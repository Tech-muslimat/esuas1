import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  getExperienceTarget,
  isLessonAllowedForAge,
  isRouteAllowedForAge,
  requiresAdultOrGuardianDeclaration,
} from "../src/lib/age-access.ts";

const ROOT = path.resolve(import.meta.dirname, "..");

function readSrc(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

describe("Anonymous entry experience mapping", () => {
  it("maps all 5 public entry choices directly to their experience targets", () => {
    assert.deepEqual(getExperienceTarget("child-girls"), {
      ageGroup: "child",
      adultTrack: null,
      childPath: "girls",
    });
    assert.deepEqual(getExperienceTarget("child-boys"), {
      ageGroup: "child",
      adultTrack: null,
      childPath: "boys",
    });
    assert.deepEqual(getExperienceTarget("teen"), {
      ageGroup: "teen",
      adultTrack: null,
      childPath: null,
    });
    assert.deepEqual(getExperienceTarget("adult-campus"), {
      ageGroup: "adult",
      adultTrack: "campus-work",
      childPath: null,
    });
    assert.deepEqual(getExperienceTarget("adult-family"), {
      ageGroup: "adult",
      adultTrack: "home-family",
      childPath: null,
    });
  });
});

describe("Age boundaries and explicit 18+ teen-to-adult declaration", () => {
  it("allows first-time anonymous visitors to enter any experience directly", () => {
    for (const targetGroup of ["child", "teen", "adult"] as const) {
      assert.equal(
        requiresAdultOrGuardianDeclaration({
          ageGroup: "child",
          childSessionLocked: false,
          teenSessionLocked: false,
          targetGroup,
        }),
        false
      );
    }
  });

  it("requires an explicit 18+ declaration when navigating from teen to adult", () => {
    assert.equal(
      requiresAdultOrGuardianDeclaration({
        ageGroup: "teen",
        childSessionLocked: false,
        teenSessionLocked: true,
        targetGroup: "adult",
      }),
      true
    );
    assert.equal(
      requiresAdultOrGuardianDeclaration({
        ageGroup: "teen",
        childSessionLocked: false,
        teenSessionLocked: false,
        targetGroup: "adult",
      }),
      true
    );
    assert.equal(
      requiresAdultOrGuardianDeclaration({
        ageGroup: "teen",
        childSessionLocked: false,
        teenSessionLocked: true,
        targetGroup: "teen",
      }),
      false
    );
  });

  it("requires grown-up confirmation before leaving a locked child session", () => {
    assert.equal(
      requiresAdultOrGuardianDeclaration({
        ageGroup: "child",
        childSessionLocked: true,
        teenSessionLocked: false,
        targetGroup: "teen",
      }),
      true
    );
    assert.equal(
      requiresAdultOrGuardianDeclaration({
        ageGroup: "child",
        childSessionLocked: true,
        teenSessionLocked: false,
        targetGroup: "adult",
      }),
      true
    );
    assert.equal(
      requiresAdultOrGuardianDeclaration({
        ageGroup: "child",
        childSessionLocked: true,
        teenSessionLocked: false,
        targetGroup: "child",
      }),
      false
    );
  });
});

describe("Age-isolated routes and lessons remain preserved", () => {
  it("allows child girls and boys lessons while isolating teen/adult routes", () => {
    assert.equal(isLessonAllowedForAge("child", "child-1"), true);
    assert.equal(isLessonAllowedForAge("child", "girl-1"), true);
    assert.equal(isLessonAllowedForAge("child", "boy-1"), true);
    assert.equal(isLessonAllowedForAge("child", "teen-1"), false);
    assert.equal(isLessonAllowedForAge("child", "adult-1"), false);
    assert.equal(isRouteAllowedForAge("child", "/dashboard"), true);
    assert.equal(isRouteAllowedForAge("child", "/learning-path"), true);
    assert.equal(isRouteAllowedForAge("child", "/ai-tutor"), true);
    assert.equal(isRouteAllowedForAge("child", "/parent-educator"), false);

    // Child dashboards link to /ai-tutor for Lumi Safety Videos (no AI chat card/prompts)
    const girlsDash = readSrc("src/components/dashboard/child/GirlsDashboard.tsx");
    const boysDash = readSrc("src/components/dashboard/child/BoysDashboard.tsx");
    const legacyDash = readSrc("src/components/dashboard/child/LegacyChildDashboard.tsx");
    assert.ok(girlsDash.includes("ChildLumiCompanionCard"));
    assert.ok(boysDash.includes("ChildLumiCompanionCard"));
    assert.ok(legacyDash.includes("ChildLumiCompanionCard"));
    assert.equal(girlsDash.includes("starterPrompt"), false);
    assert.equal(boysDash.includes("starterPrompt"), false);
  });

  it("isolates adult-only routes and lessons from teens", () => {
    assert.equal(isLessonAllowedForAge("teen", "teen-1"), true);
    assert.equal(isLessonAllowedForAge("teen", "adult-1"), false);
    assert.equal(isLessonAllowedForAge("teen", "girl-1"), false);
    assert.equal(isLessonAllowedForAge("teen", "boy-1"), false);
    assert.equal(isRouteAllowedForAge("teen", "/dashboard"), true);
    assert.equal(isRouteAllowedForAge("teen", "/ai-tutor"), true);
    assert.equal(isRouteAllowedForAge("teen", "/rights-laws"), true);
    assert.equal(isRouteAllowedForAge("teen", "/parent-educator"), false);
    assert.equal(isRouteAllowedForAge("teen", "/admin"), false);
  });

  it("allows adults to access both adult experiences and support pages", () => {
    assert.equal(isLessonAllowedForAge("adult", "adult-1"), true);
    assert.equal(isRouteAllowedForAge("adult", "/dashboard"), true);
    assert.equal(isRouteAllowedForAge("adult", "/ai-tutor"), true);
    assert.equal(isRouteAllowedForAge("adult", "/parent-educator"), true);
    assert.equal(isRouteAllowedForAge("adult", "/rights-laws"), true);
  });
});

describe("No login or registration barriers block anonymous access", () => {
  it("landing page offers all 5 choices directly with no /login or /register links", () => {
    const landing = readSrc("src/app/page.tsx");
    assert.match(landing, /handleSelectChoice\("child-girls"\)/);
    assert.match(landing, /handleSelectChoice\("child-boys"\)/);
    assert.match(landing, /"teen"/);
    assert.match(landing, /"adult-campus"/);
    assert.match(landing, /"adult-family"/);
    assert.match(landing, /handleSelectChoice\(choiceForCard\)/);
    assert.doesNotMatch(landing, /href="\/login/);
    assert.doesNotMatch(landing, /href="\/register/);
  });

  it("DashboardShell, Sidebar, TopNav, and register page do not redirect to /login or render registration forms", () => {
    const shell = readSrc("src/components/layout/DashboardShell.tsx");
    const sidebar = readSrc("src/components/layout/Sidebar.tsx");
    const topnav = readSrc("src/components/layout/TopNav.tsx");
    const registerPage = readSrc("src/app/register/page.tsx");

    assert.doesNotMatch(shell, /isLoggedOut/);
    assert.doesNotMatch(shell, /router\.replace\("\/login"\)/);
    assert.doesNotMatch(sidebar, /router\.push\("\/login"\)/);
    assert.doesNotMatch(topnav, /router\.push\("\/login"\)/);
    assert.doesNotMatch(registerPage, /RegistrationFlow/);
    assert.match(registerPage, /router\.replace\("\/#paths"\)/);
  });

  it("default seed profiles use anonymous labels instead of personal demo names", () => {
    const childData = readSrc("src/data/child.ts");
    const teenData = readSrc("src/data/teen.ts");
    const adultData = readSrc("src/data/adult.ts");

    assert.doesNotMatch(childData, /learnerFirstName:\s*"Maya"/);
    assert.doesNotMatch(teenData, /displayName:\s*"Alex T\."/);
    assert.doesNotMatch(adultData, /displayName:\s*"Samira H\."/);
  });
});
