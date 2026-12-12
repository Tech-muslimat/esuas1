import type { AdminChildVideo, ChildLearningPath } from "../types/dashboard.ts";

export const CHILD_VIDEOS_DB_NAME = "eswas_child_videos";
export const CHILD_VIDEOS_DB_VERSION = 1;
export const CHILD_VIDEOS_STORE = "video_blobs";

export interface ChildVideoBlobRecord {
  id: string;
  blob: Blob;
  updatedAt: string;
}

export interface ChildVideoBlobBackend {
  getVideoBlob(id: string): Promise<Blob | null>;
  putVideoBlob(id: string, blob: Blob): Promise<void>;
  deleteVideoBlob(id: string): Promise<void>;
  clearAllVideoBlobs(): Promise<void>;
}

function openChildVideosDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is unavailable in this environment."));
      return;
    }
    const req = indexedDB.open(CHILD_VIDEOS_DB_NAME, CHILD_VIDEOS_DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(CHILD_VIDEOS_STORE)) {
        db.createObjectStore(CHILD_VIDEOS_STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () =>
      reject(req.error ?? new Error("Failed to open Child Videos IndexedDB."));
  });
}

function wrapRequest<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("IndexedDB request failed."));
  });
}

export function createIndexedDBChildVideoBackend(): ChildVideoBlobBackend {
  return {
    async getVideoBlob(id) {
      const db = await openChildVideosDb();
      try {
        const tx = db.transaction(CHILD_VIDEOS_STORE, "readonly");
        const row = (await wrapRequest(
          tx.objectStore(CHILD_VIDEOS_STORE).get(id)
        )) as ChildVideoBlobRecord | undefined;
        return row?.blob ?? null;
      } finally {
        db.close();
      }
    },
    async putVideoBlob(id, blob) {
      const db = await openChildVideosDb();
      try {
        const tx = db.transaction(CHILD_VIDEOS_STORE, "readwrite");
        const record: ChildVideoBlobRecord = {
          id,
          blob,
          updatedAt: new Date().toISOString(),
        };
        await wrapRequest(tx.objectStore(CHILD_VIDEOS_STORE).put(record));
      } finally {
        db.close();
      }
    },
    async deleteVideoBlob(id) {
      const db = await openChildVideosDb();
      try {
        const tx = db.transaction(CHILD_VIDEOS_STORE, "readwrite");
        await wrapRequest(tx.objectStore(CHILD_VIDEOS_STORE).delete(id));
      } finally {
        db.close();
      }
    },
    async clearAllVideoBlobs() {
      const db = await openChildVideosDb();
      try {
        const tx = db.transaction(CHILD_VIDEOS_STORE, "readwrite");
        await wrapRequest(tx.objectStore(CHILD_VIDEOS_STORE).clear());
      } finally {
        db.close();
      }
    },
  };
}

export function createMemoryChildVideoBackend(): ChildVideoBlobBackend {
  const blobs = new Map<string, Blob>();
  return {
    async getVideoBlob(id) {
      return blobs.get(id) ?? null;
    },
    async putVideoBlob(id, blob) {
      blobs.set(id, blob);
    },
    async deleteVideoBlob(id) {
      blobs.delete(id);
    },
    async clearAllVideoBlobs() {
      blobs.clear();
    },
  };
}

export function getVisibleChildLumiVideos(
  videos: AdminChildVideo[],
  childPath: ChildLearningPath | null
): AdminChildVideo[] {
  return videos.filter((video) => {
    if (video.status !== "published") return false;
    if (video.targetPath === "all") return true;
    return Boolean(childPath) && video.targetPath === childPath;
  });
}

export function getYouTubeEmbedUrl(url: string): string | null {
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
