export interface SeoMetadata {
  title: string;
  description: string;
  keywords?: string[];
}

/** Grounded in the Phase 1 BRD overview — not marketing copy invented here. */
export const DEFAULT_SEO: SeoMetadata = {
  title: "Synk Health — Personal Health Record & Preventive Diagnostics for Ghana",
  description:
    "Synk Health is a subscription-based personal health record and preventive diagnostics platform built for Ghana — book and pay for laboratory screening packages and bring your entire medical history into a single, shareable, chronological record.",
  keywords: ["Synk Health", "Ghana", "diagnostics", "health passport", "preventive health"],
};
