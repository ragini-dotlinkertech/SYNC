import { create } from "zustand";
import type { AuthUser } from "@sync-platform/types";
import { readStoredSession, writeStoredSession, clearStoredSession } from "./session-storage";

export interface DemoAccountConfig<TUser extends AuthUser> {
  /** The user record applied once the demo credentials are verified. */
  user: TUser;
  email: string;
  password: string;
  /** 6-digit demo OTP. Defaults to "123456". */
  otp?: string;
  /** Extra field values (e.g. a facility code) that must match exactly, keyed by field name. */
  extraFields?: Record<string, string>;
}

export interface CreateAuthStoreOptions<TUser extends AuthUser> {
  demoAccount: DemoAccountConfig<TUser>;
  /** localStorage key this app's demo session is persisted under — keep unique per app. */
  storageKey: string;
}

interface StoredSession<TUser> {
  user: TUser;
}

export interface AuthState<TUser extends AuthUser = AuthUser> {
  isAuthenticated: boolean;
  user: TUser | null;
  otpRequired: boolean;
  pendingEmail: string | null;
  isSubmitting: boolean;
  /** Set when a login or OTP attempt fails; cleared on the next attempt. */
  error: string | null;
  /** Demo-only credential check — only the configured demo account succeeds. */
  login: (email: string, password: string, extraFields?: Record<string, string>) => Promise<boolean>;
  /** UI-only placeholder — mocks a Google OAuth popup that always signs in as the demo user. */
  loginWithGoogle: () => Promise<void>;
  /** Demo-only OTP check — only the configured demo code succeeds. */
  verifyOtp: (code: string) => Promise<boolean>;
  requestPasswordReset: (email: string) => Promise<void>;
  resetPassword: (password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<TUser>) => void;
}

const delay = (ms = 400) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Creates a self-contained mock auth store scoped to one app. Login/OTP only
 * succeed for the single configured demo account, and the resulting session
 * is persisted to localStorage under `storageKey` so it survives navigation
 * and refresh but not `logout()`. This is still a demonstration build, not
 * real authentication — see DemoAccountConfig for the one account it accepts.
 */
export function createAuthStore<TUser extends AuthUser = AuthUser>(
  options: CreateAuthStoreOptions<TUser>,
) {
  const { demoAccount, storageKey } = options;
  const demoOtp = demoAccount.otp ?? "123456";

  const persist = (user: TUser) =>
    writeStoredSession({ user } satisfies StoredSession<TUser>, storageKey);
  const stored = readStoredSession<StoredSession<TUser>>(storageKey);

  return create<AuthState<TUser>>((set, get) => ({
    isAuthenticated: !!stored,
    user: stored?.user ?? null,
    otpRequired: false,
    pendingEmail: null,
    isSubmitting: false,
    error: null,

    login: async (email, password, extraFields) => {
      set({ isSubmitting: true, error: null });
      await delay();

      const emailMatches = email.trim().toLowerCase() === demoAccount.email.toLowerCase();
      const passwordMatches = password === demoAccount.password;
      const extraMatches = Object.entries(demoAccount.extraFields ?? {}).every(
        ([key, expected]) => (extraFields?.[key] ?? "") === expected,
      );

      if (!emailMatches || !passwordMatches || !extraMatches) {
        set({ isSubmitting: false, error: "Invalid demo credentials." });
        return false;
      }

      set({ pendingEmail: email, otpRequired: true, isSubmitting: false, error: null });
      return true;
    },

    loginWithGoogle: async () => {
      set({ isSubmitting: true, error: null });
      await delay();
      persist(demoAccount.user);
      set({
        isAuthenticated: true,
        otpRequired: false,
        pendingEmail: null,
        user: demoAccount.user,
        isSubmitting: false,
        error: null,
      });
    },

    verifyOtp: async (code) => {
      set({ isSubmitting: true, error: null });
      await delay(300);

      if (code === demoOtp) {
        persist(demoAccount.user);
        set({
          isAuthenticated: true,
          otpRequired: false,
          pendingEmail: null,
          user: demoAccount.user,
          isSubmitting: false,
          error: null,
        });
        return true;
      }

      set({ isSubmitting: false, error: "Invalid verification code." });
      return false;
    },

    requestPasswordReset: async (_email) => {
      set({ isSubmitting: true });
      await delay();
      set({ isSubmitting: false });
    },

    resetPassword: async (_password) => {
      set({ isSubmitting: true });
      await delay();
      set({ isSubmitting: false });
    },

    logout: () => {
      clearStoredSession(storageKey);
      set({ isAuthenticated: false, user: null, otpRequired: false, pendingEmail: null, error: null });
    },

    updateProfile: (updates) => {
      set((state) => {
        const user = state.user ? { ...state.user, ...updates } : state.user;
        if (user && state.isAuthenticated) persist(user);
        return { user };
      });
    },
  }));
}
