import type { FeatureItem } from "@/components/sections/FeatureGrid";

/** BRD Phase 1 Scope, Secure Sharing — framed as designed capability, not a claim of live backend security. */
export const SECURE_SHARING_FEATURES: FeatureItem[] = [
  {
    title: "You choose what's shared",
    description:
      "Generate a health summary from the sections of your record you select — nothing is shared by default.",
  },
  {
    title: "QR code, link, or PDF",
    description: "Share a time-limited secure link or QR code, or export a read-only PDF summary.",
  },
  {
    title: "Expires automatically",
    description:
      "Every share is time-limited and designed to expire on its own — no standing access.",
  },
  {
    title: "Revoke anytime",
    description:
      "View every active share and revoke access before it expires, whenever you choose.",
  },
];
