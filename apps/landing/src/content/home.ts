import type { FeatureItem } from "@/components/sections/FeatureGrid";

/** Directly from the BRD's "What Phase 1 delivers" list — split into title/description pairs. */
export const HOME_FEATURES: FeatureItem[] = [
  {
    title: "My Health",
    description: "Account creation, OTP authentication, and a full health profile.",
  },
  {
    title: "My Records",
    description: "Secure upload and storage of historical health documents.",
  },
  {
    title: "Synk Check",
    description:
      "Browse, book, and pay for 3 to 5 laboratory screening packages via Mobile Money and card.",
  },
  {
    title: "Lab Partner Portal",
    description: "Order management and manual result upload by lab staff.",
  },
  {
    title: "Synk Health Passport",
    description: "A chronological timeline of all records and results.",
  },
  {
    title: "Secure Sharing",
    description: "Time-limited health summary sharing via QR code, link, or PDF.",
  },
  {
    title: "Membership & Admin",
    description: "Free and Synk Plus paid membership tiers, plus a full Admin Console.",
  },
];
