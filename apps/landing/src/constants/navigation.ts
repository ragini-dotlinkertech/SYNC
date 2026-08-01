import { PORTAL_URLS } from "@sync-platform/config";
import { LANDING_ROUTES } from "./routes";

/**
 * Landing-specific nav structure — not shared with Admin/Lab Partner, whose
 * navigation is built around entirely different (in-portal) route trees.
 */
export const PRIMARY_NAV = [
  { label: "Home", to: LANDING_ROUTES.home },
  { label: "How It Works", to: LANDING_ROUTES.howItWorks },
  { label: "Synk Check", to: LANDING_ROUTES.diagnostics },
  { label: "Health Passport", to: LANDING_ROUTES.healthPassport },
  { label: "Membership", to: LANDING_ROUTES.pricing },
  { label: "For Lab Partners", to: LANDING_ROUTES.partnerLabs },
  { label: "FAQ", to: LANDING_ROUTES.faq },
] as const;

/**
 * Admin and Lab Partner are separately deployed apps (different ports /
 * domains), not client-side routes of this app — so these are plain
 * cross-origin URLs, not react-router paths.
 */
export const CROSS_APP_LINKS = {
  adminSignIn: `${PORTAL_URLS.admin}/login`,
  labPartnerSignIn: `${PORTAL_URLS.labPartner}/auth/login`,
} as const;
