import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  CHILD_VIDEOS_DB_NAME,
  createMemoryChildVideoBackend,
  getVisibleChildLumiVideos,
  getYouTubeEmbedUrl,
} from "../src/lib/child-videos-db.ts";
import {
  getCompanionVideo,
  getDefaultStaticChildVideo,
  STATIC_CHILD_VIDEOS,
} from "../src/lib/companion-videos.ts";
import { clearAllEsuasDeviceData } from "../src/lib/device-data-clear.ts";
import type { AdminChildVideo } from "../src/types/dashboard.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = path.resolve(__dirname, "../src");

function readSource(relativePath: string): string {
  return fs.readFileSync(path.join(srcRoot, relativePath), "utf8");
}

test("1. child Lumi experience disables AI chat while keeping video playlist for children and full AI chat for teen/adult", () => {
  const aiTutorPage = readSource("app/ai-tutor/page.tsx");
  assert.ok(aiTutorPage.includes('if (ageGroup === "child")'));
  assert.ok(aiTutorPage.includes("<ChildLumiVideosView />"));
  assert.ok(aiTutorPage.includes("<AiTutorWorkspace initialLessonTitle={lessonParam} />"));

  const storeSource = readSource("hooks/useSafeStepsStore.tsx");
  assert.ok(storeSource.includes('if (ageGroup === "child") return null;'));

  const sharedWidgets = readSource("components/dashboard/child/ChildSharedWidgets.tsx");
  assert.ok(sharedWidgets.includes("ChildLumiCompanionCard"));
  assert.ok(sharedWidgets.includes("Safety Videos"));
  assert.equal(sharedWidgets.includes("Chat with"), false);
});

test("2. getVisibleChildLumiVideos publishes only published videos matching all or active childPath", () => {
  const videos: AdminChildVideo[] = [
    {
      id: "v1",
      title: "Body Boundaries",
      description: "Shared safety video",
      videoUrl: "https://example.com/1.mp4",
      targetPath: "all",
      language: "English",
      status: "published",
      updatedAt: "2026-12-12",
    },
    {
      id: "v2",
      title: "Girls Safety Story",
      description: "For girls path",
      videoUrl: "https://example.com/2.mp4",
      targetPath: "girls",
      language: "Amharic",
      status: "published",
      updatedAt: "2026-12-12",
    },
    {
      id: "v3",
      title: "Boys Safety Story",
      description: "For boys path",
      videoUrl: "https://example.com/3.mp4",
      targetPath: "boys",
      language: "Afaan Oromoo",
      status: "published",
      updatedAt: "2026-12-12",
    },
    {
      id: "v4",
      title: "Unpublished Draft",
      description: "Draft video",
      videoUrl: "https://example.com/4.mp4",
      targetPath: "all",
      language: "All",
      status: "draft",
      updatedAt: "2026-12-12",
    },
  ];

  const girlsList = getVisibleChildLumiVideos(videos, "girls");
  assert.deepEqual(
    girlsList.map((v) => v.id),
    ["v1", "v2"]
  );

  const boysList = getVisibleChildLumiVideos(videos, "boys");
  assert.deepEqual(
    boysList.map((v) => v.id),
    ["v1", "v3"]
  );

  const nullPathList = getVisibleChildLumiVideos(videos, null);
  assert.deepEqual(
    nullPathList.map((v) => v.id),
    ["v1"]
  );
});

test("3. child video blob store saves/retrieves uploaded files and deletes on device clear", async () => {
  const blobBackend = createMemoryChildVideoBackend();
  const sampleBlob = new Blob(["demo-video-bytes"], { type: "video/mp4" });
  await blobBackend.putVideoBlob("adm-vid-1", sampleBlob);
  const fetched = await blobBackend.getVideoBlob("adm-vid-1");
  assert.ok(fetched);
  assert.equal(await fetched.text(), "demo-video-bytes");

  const deletedDbs: string[] = [];
  const res = await clearAllEsuasDeviceData({
    listIndexedDBNames: async () => [],
    deleteIndexedDBDatabase: async (name) => {
      deletedDbs.push(name);
    },
  });
  assert.equal(res.ok, true);
  assert.ok(deletedDbs.includes(CHILD_VIDEOS_DB_NAME));

  await blobBackend.clearAllVideoBlobs();
  assert.equal(await blobBackend.getVideoBlob("adm-vid-1"), null);

  assert.equal(
    getYouTubeEmbedUrl("https://youtu.be/dQw4w9WgXcQ"),
    "https://www.youtube.com/embed/dQw4w9WgXcQ"
  );
});

test("4. Admin page provides child Lumi video upload and publish controls", () => {
  const adminSrc = readSource("app/admin/page.tsx");
  assert.ok(adminSrc.includes("Lumi Videos"));
  assert.ok(adminSrc.includes("Upload Lumi Video"));
  assert.ok(adminSrc.includes("addAdminChildVideo"));
  assert.ok(adminSrc.includes("handleChildLumiVideoFile"));
});

test("5. Kindness Corner renders interactive scenario game for children while preserving Teen/Adult community", () => {
  const communitySrc = readSource("app/community/page.tsx");
  assert.ok(communitySrc.includes('if (ageGroup === "child")'));
  assert.ok(communitySrc.includes("<ChildKindnessGame />"));
  assert.ok(communitySrc.includes("Share an Anonymous Reflection"));

  const kindnessSrc = readSource("components/dashboard/child/ChildKindnessGame.tsx");
  assert.ok(kindnessSrc.includes("CHILD_KINDNESS_SCENARIOS"));
  assert.ok(kindnessSrc.includes("Great! That's the right answer!"));
  assert.equal(kindnessSrc.includes("bg-gradient-"), false);
  // Scenario game keeps state in memory only (no localStorage or IndexedDB)
  assert.equal(kindnessSrc.includes("localStorage"), false);
  assert.equal(kindnessSrc.includes("indexedDB"), false);

  const sharedWidgets = readSource("components/dashboard/child/ChildSharedWidgets.tsx");
  assert.ok(sharedWidgets.includes("ChildQuickPlayTiles"));
  assert.ok(sharedWidgets.includes("Kindness Game"));

  const spacesDialog = readSource("components/spaces/LearningSpacesDialog.tsx");
  assert.ok(spacesDialog.includes("Free Play Mode"));
  assert.ok(spacesDialog.includes("My Star Folders"));
});

test("6. Static child safety videos include child-amharic and never fall back to adult video for children", () => {
  assert.ok(STATIC_CHILD_VIDEOS.length >= 4);
  const amVideo = STATIC_CHILD_VIDEOS.find((v) => v.src === "/videos/ai/child-amharic.mp4");
  assert.ok(amVideo);
  assert.equal(getDefaultStaticChildVideo("en").src, "/videos/ai/child-amharic.mp4");
  assert.equal(getCompanionVideo("child", "en").src, "/videos/ai/child-amharic.mp4");
  assert.equal(getCompanionVideo("child", "am").src, "/videos/ai/child-amharic.mp4");
  assert.equal(getCompanionVideo("child", "om").src, "/videos/ai/child-oromifa.mp4");
  assert.equal(getCompanionVideo("child", "so").src, "/videos/ai/child-somali.mp4");
  assert.equal(getCompanionVideo("child", "ti").src, "/videos/ai/child-tigrinya.mp4");

  const aiTutorSrc = readSource("app/ai-tutor/page.tsx");
  assert.ok(aiTutorSrc.includes("STATIC_CHILD_VIDEOS.map"));
});
