import type {
  AdultVaultPayload,
  VaultEncryptedRecord,
} from "../types/dashboard.ts";

export const VAULT_FORMAT_VERSION = 1;
export const VAULT_KDF_ALGORITHM = "PBKDF2-HMAC-SHA-256" as const;
export const VAULT_CIPHER_ALGORITHM = "AES-256-GCM" as const;
export const VAULT_PBKDF2_ITERATIONS = 600_000;
export const VAULT_SALT_BYTES = 16;
export const VAULT_IV_BYTES = 12; // 96-bit nonce

export type VaultErrorCode =
  | "CRYPTO_UNAVAILABLE"
  | "UNSUPPORTED_VERSION"
  | "INVALID_ENVELOPE"
  | "DECRYPT_FAILED";

export class VaultCryptoError extends Error {
  code: VaultErrorCode;
  constructor(code: VaultErrorCode, message: string) {
    super(message);
    this.name = "VaultCryptoError";
    this.code = code;
  }
}

function getWebCrypto(): Crypto {
  if (
    typeof globalThis.crypto === "undefined" ||
    typeof globalThis.crypto.subtle === "undefined" ||
    typeof globalThis.crypto.getRandomValues !== "function"
  ) {
    throw new VaultCryptoError(
      "CRYPTO_UNAVAILABLE",
      "Web Crypto API is unavailable in this environment."
    );
  }
  return globalThis.crypto;
}

export function randomBytes(length: number): Uint8Array {
  const c = getWebCrypto();
  const out = new Uint8Array(length);
  c.getRandomValues(out);
  return out;
}

export function generateOpaqueVaultId(): string {
  const bytes = randomBytes(16);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `vlt_${hex}`;
}

export function generateOpaqueRecordId(prefix: string): string {
  const bytes = randomBytes(12);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${prefix}_${hex}`;
}

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...Array.from(chunk));
  }
  return btoa(binary);
}

export function base64ToBytes(b64: string): Uint8Array {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

export function buildVaultAad(vaultId: string, version: number): string {
  return `eswas-vault:v${version}:${vaultId}:payload`;
}

export function createEmptyVaultPayload(): AdultVaultPayload {
  return {
    schemaVersion: 1,
    campusWorkProgress: null,
    homeFamilyProgress: null,
    notes: [],
    safetyPlans: [],
  };
}

export function validatePassphraseStrength(passphrase: string): string | null {
  if (passphrase.length < 10) {
    return "Passphrase must be at least 10 characters long.";
  }
  const hasLower = /[a-z]/.test(passphrase);
  const hasUpper = /[A-Z]/.test(passphrase);
  const hasDigitOrSymbol = /[\d\W_]/.test(passphrase);
  const classes = [hasLower, hasUpper, hasDigitOrSymbol].filter(Boolean).length;
  if (classes < 2) {
    return "Use a mix of letters and numbers or symbols (at least 10 characters).";
  }
  return null;
}

export function validateEncryptedRecord(record: unknown): VaultEncryptedRecord {
  if (!record || typeof record !== "object") {
    throw new VaultCryptoError("INVALID_ENVELOPE", "Vault record is malformed.");
  }
  const r = record as Partial<VaultEncryptedRecord>;

  if (typeof r.version !== "number" || r.version !== VAULT_FORMAT_VERSION) {
    throw new VaultCryptoError(
      "UNSUPPORTED_VERSION",
      `Unsupported vault format version: ${String(r.version)}.`
    );
  }
  if (typeof r.id !== "string" || r.id.length < 4) {
    throw new VaultCryptoError("INVALID_ENVELOPE", "Invalid vault identifier.");
  }
  if (r.kdf !== VAULT_KDF_ALGORITHM) {
    throw new VaultCryptoError("INVALID_ENVELOPE", "Unsupported KDF algorithm.");
  }
  if (r.cipher !== VAULT_CIPHER_ALGORITHM) {
    throw new VaultCryptoError("INVALID_ENVELOPE", "Unsupported encryption algorithm.");
  }
  if (
    typeof r.iterations !== "number" ||
    !Number.isInteger(r.iterations) ||
    r.iterations < 100_000 ||
    r.iterations > 5_000_000
  ) {
    throw new VaultCryptoError("INVALID_ENVELOPE", "Invalid KDF iteration count.");
  }
  if (
    typeof r.saltB64 !== "string" ||
    typeof r.ivB64 !== "string" ||
    typeof r.ciphertextB64 !== "string"
  ) {
    throw new VaultCryptoError("INVALID_ENVELOPE", "Missing cryptographic envelope fields.");
  }

  let salt: Uint8Array;
  let iv: Uint8Array;
  let ct: Uint8Array;
  try {
    salt = base64ToBytes(r.saltB64);
    iv = base64ToBytes(r.ivB64);
    ct = base64ToBytes(r.ciphertextB64);
  } catch {
    throw new VaultCryptoError("INVALID_ENVELOPE", "Corrupted base64 envelope data.");
  }

  if (salt.length !== VAULT_SALT_BYTES) {
    throw new VaultCryptoError("INVALID_ENVELOPE", "Invalid salt length.");
  }
  if (iv.length !== VAULT_IV_BYTES) {
    throw new VaultCryptoError("INVALID_ENVELOPE", "Invalid nonce length.");
  }
  if (ct.length < 16) {
    throw new VaultCryptoError("INVALID_ENVELOPE", "Ciphertext payload is truncated.");
  }

  const expectedAad = buildVaultAad(r.id, r.version);
  if (r.aad !== expectedAad) {
    throw new VaultCryptoError("INVALID_ENVELOPE", "Mismatched authenticated metadata.");
  }

  return r as VaultEncryptedRecord;
}

export async function deriveVaultAesKey(
  passphrase: string,
  salt: Uint8Array,
  iterations = VAULT_PBKDF2_ITERATIONS
): Promise<CryptoKey> {
  const c = getWebCrypto();
  const enc = new TextEncoder();
  const baseKey = await c.subtle.importKey(
    "raw",
    enc.encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"]
  );
  return c.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: salt as Uint8Array<ArrayBuffer>,
      iterations,
      hash: "SHA-256",
    },
    baseKey,
    {
      name: "AES-GCM",
      length: 256,
    },
    false, // Non-extractable key
    ["encrypt", "decrypt"]
  );
}

export async function encryptVaultPayloadWithKey(params: {
  vaultId: string;
  key: CryptoKey;
  saltB64: string;
  iterations: number;
  payload: AdultVaultPayload;
  createdAt?: string;
}): Promise<VaultEncryptedRecord> {
  const c = getWebCrypto();
  const enc = new TextEncoder();
  const iv = randomBytes(VAULT_IV_BYTES);
  const aad = buildVaultAad(params.vaultId, VAULT_FORMAT_VERSION);
  const plaintext = enc.encode(JSON.stringify(params.payload));

  const ciphertextBuf = await c.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: iv as Uint8Array<ArrayBuffer>,
      additionalData: enc.encode(aad),
      tagLength: 128,
    },
    params.key,
    plaintext
  );

  const now = new Date().toISOString();
  return {
    id: params.vaultId,
    version: VAULT_FORMAT_VERSION,
    kdf: VAULT_KDF_ALGORITHM,
    iterations: params.iterations,
    saltB64: params.saltB64,
    cipher: VAULT_CIPHER_ALGORITHM,
    ivB64: bytesToBase64(iv),
    aad,
    ciphertextB64: bytesToBase64(new Uint8Array(ciphertextBuf)),
    createdAt: params.createdAt ?? now,
    updatedAt: now,
  };
}

export async function createEncryptedVault(
  passphrase: string,
  initialPayload: AdultVaultPayload = createEmptyVaultPayload(),
  iterations = VAULT_PBKDF2_ITERATIONS
): Promise<{ record: VaultEncryptedRecord; key: CryptoKey }> {
  const vaultId = generateOpaqueVaultId();
  const salt = randomBytes(VAULT_SALT_BYTES);
  const saltB64 = bytesToBase64(salt);
  const key = await deriveVaultAesKey(passphrase, salt, iterations);
  const record = await encryptVaultPayloadWithKey({
    vaultId,
    key,
    saltB64,
    iterations,
    payload: initialPayload,
  });
  return { record, key };
}

export async function decryptVaultRecordWithKey(
  rawRecord: unknown,
  key: CryptoKey
): Promise<AdultVaultPayload> {
  const record = validateEncryptedRecord(rawRecord);
  const c = getWebCrypto();
  const enc = new TextEncoder();
  const dec = new TextDecoder();

  const iv = base64ToBytes(record.ivB64);
  const ciphertext = base64ToBytes(record.ciphertextB64);

  let plaintextBuf: ArrayBuffer;
  try {
    plaintextBuf = await c.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: iv as Uint8Array<ArrayBuffer>,
        additionalData: enc.encode(record.aad),
        tagLength: 128,
      },
      key,
      ciphertext as Uint8Array<ArrayBuffer>
    );
  } catch {
    throw new VaultCryptoError(
      "DECRYPT_FAILED",
      "Incorrect passphrase or tampered/corrupted vault data."
    );
  }

  try {
    const parsed = JSON.parse(dec.decode(plaintextBuf)) as Partial<AdultVaultPayload>;
    if (!parsed || parsed.schemaVersion !== 1) {
      throw new Error("Invalid payload schema.");
    }
    return {
      schemaVersion: 1,
      campusWorkProgress: parsed.campusWorkProgress ?? null,
      homeFamilyProgress: parsed.homeFamilyProgress ?? null,
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      safetyPlans: Array.isArray(parsed.safetyPlans) ? parsed.safetyPlans : [],
    };
  } catch {
    throw new VaultCryptoError(
      "DECRYPT_FAILED",
      "Decrypted vault payload is malformed."
    );
  }
}

export async function unlockEncryptedVault(
  rawRecord: unknown,
  passphrase: string
): Promise<{ record: VaultEncryptedRecord; key: CryptoKey; payload: AdultVaultPayload }> {
  const record = validateEncryptedRecord(rawRecord);
  const salt = base64ToBytes(record.saltB64);
  const key = await deriveVaultAesKey(passphrase, salt, record.iterations);
  const payload = await decryptVaultRecordWithKey(record, key);
  return { record, key, payload };
}
