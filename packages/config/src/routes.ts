/**
 * Portal base URLs and key paths.
 *
 * Production default: all three portals live on ONE domain (a Landing-hosted
 * gateway proxies /admin/* and /lab-partner/* to their own deployments — see
 * apps/landing/middleware.ts), so admin/labPartner default to same-origin
 * relative paths and every cross-app link stays on one domain.
 *
 * Local dev override: running three separate `vite dev` servers on different
 * ports has no gateway in front of it, so set VITE_ADMIN_URL /
 * VITE_LAB_PARTNER_URL in apps/landing/.env.local to the other apps' full
 * localhost URLs (e.g. http://localhost:8081, http://localhost:3001) to make
 * cross-app links work locally. VITE_PLATFORM_URL only affects the canonical
 * SEO URL and defaults to the Landing dev port.
 */
export interface PortalUrls {
  platform: string;
  admin: string;
  labPartner: string;
}

const env = (typeof import.meta !== "undefined" ? (import.meta as { env?: Record<string, string> }).env : undefined) ?? {};

export const PORTAL_URLS: PortalUrls = {
  platform: env.VITE_PLATFORM_URL || "http://localhost:3000",
  admin: env.VITE_ADMIN_URL || "/admin",
  labPartner: env.VITE_LAB_PARTNER_URL || "/lab-partner",
};

/** Paths each portal needs for the login/redirect flow. */
export const PORTAL_ROUTES = {
  platform: {
    login: "/login",
    register: "/register",
    forgotPassword: "/forgot-password",
    resetPassword: "/reset-password",
    otpVerification: "/otp-verification",
  },
  admin: {
    home: "/home",
  },
  labPartner: {
    home: "/dashboard",
  },
} as const;
