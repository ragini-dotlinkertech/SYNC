import { create } from "zustand";
import type { AuthUser } from "./types";

export interface AuthState<TUser extends AuthUser = AuthUser> {
  isAuthenticated: boolean;
  user: TUser | null;
  otpRequired: boolean;
  pendingEmail: string | null;
  isSubmitting: boolean;
  /** UI-only placeholder — no authentication is performed. Sends the mock flow into the OTP step. */
  login: (email: string) => Promise<void>;
  /** UI-only placeholder — mocks a Google OAuth popup that always succeeds and skips OTP. */
  loginWithGoogle: (user?: TUser) => Promise<void>;
  /** UI-only placeholder — any 6-digit code succeeds. */
  verifyOtp: (code: string, user?: TUser) => Promise<boolean>;
  requestPasswordReset: (email: string) => Promise<void>;
  resetPassword: (password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<TUser>) => void;
}

const delay = (ms = 400) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Creates a self-contained mock auth store. Each app instantiates its own
 * (typically once, at module scope) with its own richer user profile type —
 * the login/OTP/reset flow logic is what's shared, not a single global user shape.
 */
export function createAuthStore<TUser extends AuthUser = AuthUser>(
  initialUser: TUser | null = null,
) {
  return create<AuthState<TUser>>((set, get) => ({
    // Defaults to authenticated for frictionless UI review — both apps are
    // UI-only milestones with no real backend. Call `logout()` to test the
    // login flow.
    isAuthenticated: true,
    user: initialUser,
    otpRequired: false,
    pendingEmail: null,
    isSubmitting: false,

    login: async (email) => {
      set({ isSubmitting: true });
      await delay();
      set({ pendingEmail: email, otpRequired: true, isSubmitting: false });
    },

    loginWithGoogle: async (user) => {
      set({ isSubmitting: true });
      await delay();
      set({
        isAuthenticated: true,
        otpRequired: false,
        pendingEmail: null,
        user: user ?? get().user,
        isSubmitting: false,
      });
    },

    verifyOtp: async (code, user) => {
      set({ isSubmitting: true });
      await delay(300);
      if (code.length === 6) {
        set({
          isAuthenticated: true,
          otpRequired: false,
          pendingEmail: null,
          user: user ?? get().user,
          isSubmitting: false,
        });
        return true;
      }
      set({ isSubmitting: false });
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
      set({ isAuthenticated: false, user: null, otpRequired: false, pendingEmail: null });
    },

    updateProfile: (updates) => {
      set((state) => ({ user: state.user ? { ...state.user, ...updates } : state.user }));
    },
  }));
}
