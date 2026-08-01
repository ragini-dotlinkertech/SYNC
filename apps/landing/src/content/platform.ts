import type { FeatureItem } from "@/components/sections/FeatureGrid";

/** BRD Phase 1 Scope sections 2, 3, 6, 7, 8 — member-facing platform pillars. */
export const PLATFORM_FEATURES: FeatureItem[] = [
  {
    title: "My Health",
    description:
      "Demographics, emergency contact, blood group, genotype, allergies, current medications, medical and surgical history, family history, vaccinations, and existing conditions — with specific fields flaggable for the emergency summary.",
  },
  {
    title: "My Records",
    description:
      "Upload prior lab results, prescriptions, imaging reports, and discharge summaries as PDF, JPEG, or PNG, each with a date, type/category tag, and note. Files are encrypted at rest (AES-256) and scanned for malware before storage.",
  },
  {
    title: "Synk Health Passport",
    description:
      "A single chronological timeline combining all uploaded documents and platform-generated results, filterable by category (labs, imaging, prescriptions, vitals), with a trend view for repeated numeric results such as HbA1c, glucose, or lipids.",
  },
  {
    title: "Secure Sharing",
    description:
      "Generate a time-limited secure link or QR code exposing a defined emergency or clinical summary subset of your record. You control what's included and the expiry, and can view or revoke every active share.",
  },
  {
    title: "Notifications",
    description:
      "Booking confirmations, appointment reminders, and result-ready alerts via SMS and WhatsApp, with channel preferences you control.",
  },
  {
    title: "Membership",
    description:
      "A free tier with basic health profile and document storage, and a Synk Plus paid tier unlocking full Synk Check access, trend views, and sharing features, billed monthly or annually.",
  },
];
