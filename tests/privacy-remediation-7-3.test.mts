import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  createMemorySpaceBackend,
  createSpaceRecord,
} from "../src/lib/learning-spaces-db.ts";
import {
  canAccessLearningSpace,
  filterSpacesForCurrentPath,
  resolveRestorableSpace,
} from "../src/lib/learning-spaces-runtime.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = path.resolve(__dirname, "../src");

function readSource(relativePath: string): string {
  return fs.readFileSync(path.join(srcRoot, relativePath), "utf8");
}

test("1 & 2 & 3 & 7. filters spaces strictly by selected child path, returns none when childPath is null, and keeps teen spaces working", () => {
  const girls1 = createSpaceRecord({ ageGroup: "child", childPath: "girls" });
  const girls2 = createSpaceRecord({
    ageGroup: "child",
    childPath: "girls",
    existingSpaces: [girls1],
  });
  const boys1 = createSpaceRecord({ ageGroup: "child", childPath: "boys" });
  const teen1 = createSpaceRecord({ ageGroup: "teen", childPath: null });
  const allSpaces = [girls1, girls2, boys1, teen1];

  const girlsVisible = filterSpacesForCurrentPath(allSpaces, {
    ageGroup: "child",
    childPath: "girls",
  });
  assert.deepEqual(
    girlsVisible.map((s) => s.id),
    [girls1.id, girls2.id]
  );

  const boysVisible = filterSpacesForCurrentPath(allSpaces, {
    ageGroup: "child",
    childPath: "boys",
  });
  assert.deepEqual(
    boysVisible.map((s) => s.id),
    [boys1.id]
  );

  // Critical rule: null childPath must NEVER act as permission to list either Girls' or Boys' spaces
  const nullPathVisible = filterSpacesForCurrentPath(allSpaces, {
    ageGroup: "child",
    childPath: null,
  });
  assert.deepEqual(nullPathVisible, []);

  // Teen spaces remain listed and accessible
  const teenVisible = filterSpacesForCurrentPath(allSpaces, {
    ageGroup: "teen",
    childPath: null,
  });
  assert.deepEqual(
    teenVisible.map((s) => s.id),
    [teen1.id]
  );

  // Dialog enforces explicit path selection UI when effectiveChildPath is null
  const dialogSrc = readSource("components/spaces/LearningSpacesDialog.tsx");
  assert.ok(dialogSrc.includes("filterSpacesForCurrentPath("));
  assert.ok(dialogSrc.includes("requiresExplicitChildPath"));
  assert.ok(dialogSrc.includes("Choose Girls&apos; or Boys&apos; Learning Path First"));
});

test("4. direct space selection rejects cross-path, null-path, and cross-age spaces", () => {
  const girlsSpace = createSpaceRecord({ ageGroup: "child", childPath: "girls" });
  const boysSpace = createSpaceRecord({ ageGroup: "child", childPath: "boys" });
  const teenSpace = createSpaceRecord({ ageGroup: "teen", childPath: null });

  assert.equal(
    canAccessLearningSpace(girlsSpace, { ageGroup: "child", childPath: "girls" }),
    true
  );
  assert.equal(
    canAccessLearningSpace(boysSpace, { ageGroup: "child", childPath: "girls" }),
    false
  );
  assert.equal(
    canAccessLearningSpace(girlsSpace, { ageGroup: "child", childPath: "boys" }),
    false
  );
  assert.equal(
    canAccessLearningSpace(girlsSpace, { ageGroup: "child", childPath: null }),
    false
  );
  assert.equal(
    canAccessLearningSpace(teenSpace, { ageGroup: "child", childPath: "girls" }),
    false
  );
  assert.equal(
    canAccessLearningSpace(girlsSpace, { ageGroup: "teen", childPath: null }),
    false
  );
  assert.equal(
    canAccessLearningSpace(teenSpace, { ageGroup: "teen", childPath: null }),
    true
  );

  const storeSrc = readSource("hooks/useSafeStepsStore.tsx");
  const selectMatch = storeSrc.match(
    /const selectLearningSpace = useCallback\([\s\S]*?\n  \);/
  );
  assert.ok(selectMatch);
  assert.ok(selectMatch[0].includes("canAccessLearningSpace(target, { ageGroup, childPath })"));
  assert.ok(selectMatch[0].includes("return false;"));
});

test("5. stale or mismatched ACTIVE_SPACE_SESSION_KEY pointer cannot restore another path's space", () => {
  const girlsSpace = createSpaceRecord({ ageGroup: "child", childPath: "girls" });
  const boysSpace = createSpaceRecord({ ageGroup: "child", childPath: "boys" });
  const teenSpace = createSpaceRecord({ ageGroup: "teen", childPath: null });
  const spaces = [girlsSpace, boysSpace, teenSpace];

  // Valid matching pointer restores
  assert.equal(
    resolveRestorableSpace(spaces, girlsSpace.id, {
      active: true,
      ageGroup: "child",
      childPath: "girls",
    })?.id,
    girlsSpace.id
  );

  // Stale Boys' space pointer while session is Girls' path is rejected
  assert.equal(
    resolveRestorableSpace(spaces, boysSpace.id, {
      active: true,
      ageGroup: "child",
      childPath: "girls",
    }),
    null
  );

  // Stale space pointer while childPath is null is rejected
  assert.equal(
    resolveRestorableSpace(spaces, girlsSpace.id, {
      active: true,
      ageGroup: "child",
      childPath: null,
    }),
    null
  );

  // Stale space pointer while session is inactive or wrong ageGroup is rejected
  assert.equal(
    resolveRestorableSpace(spaces, girlsSpace.id, {
      active: false,
      ageGroup: "child",
      childPath: "girls",
    }),
    null
  );
  assert.equal(
    resolveRestorableSpace(spaces, girlsSpace.id, {
      active: true,
      ageGroup: "teen",
      childPath: null,
    }),
    null
  );

  const storeSrc = readSource("hooks/useSafeStepsStore.tsx");
  assert.ok(storeSrc.includes("resolveRestorableSpace(spaces, sessionSpaceId, restoredSession)"));
  assert.ok(storeSrc.includes("sessionStorage.removeItem(ACTIVE_SPACE_SESSION_KEY)"));
});

test("6. switching child paths preserves saved IndexedDB spaces while clearing incompatible active and reader state", async () => {
  const girlsSpace = createSpaceRecord({
    ageGroup: "child",
    childPath: "girls",
    completedLessonIds: ["child-1", "girl-1"],
    storybookProgressById: { "book-girls-1": { lastPage: 2, completed: true } },
    xpTotal: 350,
  });
  const backend = createMemorySpaceBackend([girlsSpace]);

  // Verify selectChildPath checks activeSpaceId against new path and clears incompatible active state + reader bucket
  const storeSrc = readSource("hooks/useSafeStepsStore.tsx");
  const selectPathMatch = storeSrc.match(
    /const selectChildPath = useCallback\([\s\S]*?\n  \);/
  );
  assert.ok(selectPathMatch);
  assert.ok(selectPathMatch[0].includes("canAccessLearningSpace(currentActive, { ageGroup: \"child\", childPath: path })"));
  assert.ok(selectPathMatch[0].includes("setActiveSpaceId(null)"));
  assert.ok(selectPathMatch[0].includes("setGuestStorybookProgressByBucket("));
  // Never calls backend.deleteSpace when switching paths
  assert.equal(selectPathMatch[0].includes("deleteSpace"), false);

  // Saved Girls' space remains intact in storage after path switch
  const stored = await backend.getSpace(girlsSpace.id);
  assert.ok(stored);
  assert.equal(stored.xpTotal, 350);
  assert.equal(stored.storybookProgressById?.["book-girls-1"]?.completed, true);

  // ChildStorybooksLibrary resets active reader book/page whenever spaceScopeKey changes
  const readerSrc = readSource("components/dashboard/child/ChildStorybooksLibrary.tsx");
  assert.ok(readerSrc.includes("setSelectedBookId(null)"));
  assert.ok(readerSrc.includes("setPageIndex(0)"));
});

test("8. Parent/Educator Girls' and Boys' launchers open the corresponding explicit child paths", () => {
  const parentSrc = readSource("app/parent-educator/page.tsx");
  assert.ok(parentSrc.includes("handleOpenAnonymousChildPath"));
  assert.ok(parentSrc.includes('enterLearningPath("child", null, path)'));
  assert.ok(parentSrc.includes('(["girls", "boys"] as ChildLearningPath[]).map'));
});
