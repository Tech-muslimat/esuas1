import type { AdultVaultBackend } from "./adult-vault-db.ts";
import type { LearningSpaceBackend } from "./learning-spaces-db.ts";

export const ESUAS_KNOWN_INDEXED_DB_NAMES = [
  "eswas_anonymous_spaces",
  "eswas_adult_vault",
  "eswas_child_videos",
] as const;

export const ESUAS_STORAGE_PREFIXES = ["safesteps_", "eswas_", "eswas-"] as const;

export interface EnumerableStorageLike {
  readonly length: number;
  key(index: number): string | null;
  removeItem(key: string): void;
}

export interface DeviceDataClearDependencies {
  localStorage?: EnumerableStorageLike | null;
  sessionStorage?: EnumerableStorageLike | null;
  spacesBackend?: Pick<LearningSpaceBackend, "clearAll"> | null;
  vaultBackend?: Pick<AdultVaultBackend, "clearAllVaults"> | null;
  deleteIndexedDBDatabase?: ((dbName: string) => Promise<void>) | null;
  listIndexedDBNames?: (() => Promise<string[]>) | null;
}

export interface DeviceDataClearResult {
  ok: boolean;
  clearedStorageKeys: number;
  clearedDatabases: string[];
  errors: string[];
}

export function isEsuasOwnedStorageKey(key: string): boolean {
  return ESUAS_STORAGE_PREFIXES.some((prefix) => key.startsWith(prefix));
}

export function clearEsuasStorageKeys(
  storage: EnumerableStorageLike | null | undefined
): number {
  if (!storage) return 0;
  const matchingKeys: string[] = [];
  for (let i = 0; i < storage.length; i += 1) {
    const key = storage.key(i);
    if (key && isEsuasOwnedStorageKey(key)) {
      matchingKeys.push(key);
    }
  }
  for (const key of matchingKeys) {
    storage.removeItem(key);
  }
  return matchingKeys.length;
}

export function deleteBrowserIndexedDBDatabase(dbName: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      resolve();
      return;
    }
    try {
      const req = indexedDB.deleteDatabase(dbName);
      req.onsuccess = () => resolve();
      req.onerror = () =>
        reject(req.error ?? new Error(`Failed to delete IndexedDB database "${dbName}".`));
      req.onblocked = () =>
        reject(new Error(`Deletion of IndexedDB database "${dbName}" is blocked by an open tab.`));
    } catch (err) {
      reject(err instanceof Error ? err : new Error(String(err)));
    }
  });
}

async function listBrowserEsuasIndexedDBNames(): Promise<string[]> {
  if (typeof indexedDB === "undefined") return [];
  const indexedDbWithDatabases = indexedDB as IDBFactory & {
    databases?: () => Promise<Array<{ name?: string }>>;
  };
  if (typeof indexedDbWithDatabases.databases !== "function") {
    return [];
  }
  try {
    const dbs = await indexedDbWithDatabases.databases();
    return dbs
      .map((entry) => entry.name)
      .filter((name): name is string => Boolean(name && isEsuasOwnedStorageKey(name)));
  } catch {
    return [];
  }
}

/**
 * Deletes all persistent Esuas data stored in localStorage, sessionStorage,
 * and Esuas-owned IndexedDB databases (`eswas_anonymous_spaces`, `eswas_adult_vault`,
 * and any other Esuas-prefixed IndexedDB database) without touching unrelated site data.
 * Standard browser APIs remove object stores and databases cleanly when present, though they
 * cannot guarantee forensic erasure of underlying disk sectors.
 */
export async function clearAllEsuasDeviceData(
  deps: DeviceDataClearDependencies = {}
): Promise<DeviceDataClearResult> {
  const errors: string[] = [];
  let clearedStorageKeys = 0;
  const clearedDatabases: string[] = [];

  try {
    clearedStorageKeys += clearEsuasStorageKeys(deps.localStorage);
  } catch (err) {
    errors.push(err instanceof Error ? err.message : "Failed to clear localStorage.");
  }

  try {
    clearedStorageKeys += clearEsuasStorageKeys(deps.sessionStorage);
  } catch (err) {
    errors.push(err instanceof Error ? err.message : "Failed to clear sessionStorage.");
  }

  const deleteDb =
    deps.deleteIndexedDBDatabase === undefined
      ? typeof indexedDB !== "undefined"
        ? deleteBrowserIndexedDBDatabase
        : null
      : deps.deleteIndexedDBDatabase;

  const listDbs =
    deps.listIndexedDBNames === undefined
      ? listBrowserEsuasIndexedDBNames
      : deps.listIndexedDBNames;

  if (deps.spacesBackend) {
    try {
      await deps.spacesBackend.clearAll();
      if (!deleteDb) clearedDatabases.push("eswas_anonymous_spaces");
    } catch (err) {
      errors.push(
        err instanceof Error
          ? err.message
          : "Failed to clear eswas_anonymous_spaces object stores."
      );
    }
  }

  if (deps.vaultBackend) {
    try {
      await deps.vaultBackend.clearAllVaults();
      if (!deleteDb) clearedDatabases.push("eswas_adult_vault");
    } catch (err) {
      errors.push(
        err instanceof Error
          ? err.message
          : "Failed to clear eswas_adult_vault records."
      );
    }
  }

  if (deleteDb) {
    const discovered = listDbs ? await listDbs() : [];
    const targetDbNames = Array.from(
      new Set([...ESUAS_KNOWN_INDEXED_DB_NAMES, ...discovered])
    );

    for (const dbName of targetDbNames) {
      try {
        await deleteDb(dbName);
        if (!clearedDatabases.includes(dbName)) {
          clearedDatabases.push(dbName);
        }
      } catch (err) {
        errors.push(
          err instanceof Error
            ? err.message
            : `Failed to delete IndexedDB database "${dbName}".`
        );
      }
    }
  }

  return {
    ok: errors.length === 0,
    clearedStorageKeys,
    clearedDatabases,
    errors,
  };
}
