import { PORTAL_ROUTES } from "@sync-platform/config";

/**
 * Landing owns all of its own page paths (nothing else links to these yet).
 * The auth paths are re-exported from @sync-platform/config instead of
 * redeclared, since PORTAL_ROUTES.platform is the cross-app contract other
 * portals redirect unauthenticated users to.
 */
export const LANDING_ROUTES = {
  home: "/",
  about: "/about",
  platform: "/platform",
  howItWorks: "/how-it-works",
  diagnostics: "/diagnostics",
  packages: "/packages",
  healthPassport: "/health-passport",
  partnerLabs: "/partner-labs",
  pricing: "/pricing",
  security: "/security",
  resources: "/resources",
  faq: "/faq",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
  login: PORTAL_ROUTES.platform.login,
  register: PORTAL_ROUTES.platform.register,
  forgotPassword: PORTAL_ROUTES.platform.forgotPassword,
  resetPassword: PORTAL_ROUTES.platform.resetPassword,
  otpVerification: PORTAL_ROUTES.platform.otpVerification,
} as const;
