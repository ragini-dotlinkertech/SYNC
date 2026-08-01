import type { PlatformRole, AppId, Session } from "@sync-platform/types";
import { hasAccess } from "@sync-platform/permissions";
import type {
  AuthService,
  LoginCredentials,
  LoginResult,
  RegisterResult,
  LabPartnerApplicationPayload,
} from "./service";
import { MOCK_ACCOUNTS } from "./mock-accounts";
import { readStoredSession, writeStoredSession, clearStoredSession } from "./session-storage";

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const SESSION_TTL_MS = 1000 * 60 * 60; // 1 hour

/** Mock backend today; a real HTTP-backed AuthService satisfies the same interface later. */
export function createMockAuthService(): AuthService {
  let pendingEmail: string | null = null;

  return {
    async login(credentials: LoginCredentials): Promise<LoginResult> {
      await delay();
      const account = MOCK_ACCOUNTS[credentials.email.toLowerCase()];
      if (!account) throw new Error("No account found for this email.");
      pendingEmail = credentials.email.toLowerCase();
      return { otpRequired: true };
    },

    async register(_payload: LabPartnerApplicationPayload): Promise<RegisterResult> {
      await delay();
      // Mock: a real backend persists this and notifies Admin for approval.
      return { applicationId: `APP-${Date.now()}` };
    },

    async verifyOTP(code: string): Promise<Session> {
      await delay(300);
      if (code.length !== 6) throw new Error("Enter the 6-digit code.");
      if (!pendingEmail) throw new Error("No login in progress.");

      const account = MOCK_ACCOUNTS[pendingEmail];
      if (!account) throw new Error("No account found for this email.");

      const session: Session = {
        user: account.user,
        accessToken: `mock-access-${account.user.id}`,
        refreshToken: `mock-refresh-${account.user.id}`,
        portal: account.portal,
        expiresAt: Date.now() + SESSION_TTL_MS,
      };
      writeStoredSession(session);
      pendingEmail = null;
      return session;
    },

    async forgotPassword(_email: string): Promise<void> {
      await delay();
      // Mock no-op — no email is actually sent.
    },

    async resetPassword(_token: string, _newPassword: string): Promise<void> {
      await delay();
      // Mock no-op — nothing is actually persisted.
    },

    async refresh(): Promise<Session> {
      await delay(200);
      const current = readStoredSession<Session>();
      if (!current) throw new Error("No active session to refresh.");
      const refreshed: Session = { ...current, expiresAt: Date.now() + SESSION_TTL_MS };
      writeStoredSession(refreshed);
      return refreshed;
    },

    getSession(): Session | null {
      return readStoredSession<Session>();
    },

    logout(): void {
      clearStoredSession();
      pendingEmail = null;
    },

    hasPermission(allowedRoles: PlatformRole[]): boolean {
      const session = readStoredSession<Session>();
      return hasAccess(session?.user.role as PlatformRole | undefined, allowedRoles);
    },

    getCurrentPortal(): AppId | null {
      return readStoredSession<Session>()?.portal ?? null;
    },
  };
}
