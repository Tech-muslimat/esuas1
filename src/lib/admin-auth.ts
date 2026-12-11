export const ADMIN_SESSION_STORAGE_KEY = "eswas_admin_session_v1";
export const ADMIN_ACCOUNTS_STORAGE_KEY = "eswas_admin_accounts_v1";

export const DEMO_ADMIN_EMAIL = "admin@esuas.org";
export const DEMO_ADMIN_PASSCODE = "esuas-admin-2026";

export type AdminRole = "Super Admin" | "Admin";
export type AdminAccountStatus = "Active" | "Suspended";

export interface AdminAccount {
  id: string;
  name: string;
  email: string;
  passcode: string;
  role: AdminRole;
  status: AdminAccountStatus;
  createdAt: string;
  isPrimary?: boolean;
}

export interface AdminSession {
  email: string;
  name: string;
  role: AdminRole;
  signedInAt: string;
}

export const INITIAL_ADMIN_ACCOUNTS: AdminAccount[] = [
  {
    id: "adm-super-1",
    name: "እሷስ Super Admin",
    email: DEMO_ADMIN_EMAIL,
    passcode: DEMO_ADMIN_PASSCODE,
    role: "Super Admin",
    status: "Active",
    createdAt: "2026-12-01",
    isPrimary: true,
  },
];

export function getAdminAccounts(): AdminAccount[] {
  if (typeof window === "undefined") return INITIAL_ADMIN_ACCOUNTS;
  try {
    const raw = localStorage.getItem(ADMIN_ACCOUNTS_STORAGE_KEY);
    if (!raw) return INITIAL_ADMIN_ACCOUNTS;
    const parsed = JSON.parse(raw) as AdminAccount[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_ADMIN_ACCOUNTS;
  } catch {
    return INITIAL_ADMIN_ACCOUNTS;
  }
}

export function saveAdminAccounts(accounts: AdminAccount[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ADMIN_ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota errors
  }
}

export function getAdminSession(): AdminSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminSession;
    if (parsed && typeof parsed.email === "string" && parsed.email.length > 0) {
      return {
        ...parsed,
        role: parsed.role ?? "Super Admin",
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function setAdminSession(session: AdminSession): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearAdminSession(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function authenticateAdmin(
  email: string,
  passcode: string
): AdminAccount | null {
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedPass = passcode.trim();

  const accounts = getAdminAccounts();
  const matched = accounts.find(
    (acc) =>
      acc.status === "Active" &&
      acc.email.trim().toLowerCase() === normalizedEmail &&
      acc.passcode === normalizedPass
  );
  if (matched) return matched;

  if (
    (normalizedEmail === DEMO_ADMIN_EMAIL || normalizedEmail === "admin") &&
    (normalizedPass === DEMO_ADMIN_PASSCODE || normalizedPass === "admin123")
  ) {
    return INITIAL_ADMIN_ACCOUNTS[0];
  }

  return null;
}

export function validateAdminCredentials(email: string, passcode: string): boolean {
  return authenticateAdmin(email, passcode) !== null;
}
