export interface TrustPillar {
  icon: "heart-pulse" | "stethoscope" | "id-card" | "share-2";
  title: string;
  description: string;
}

export const TRUST_PILLARS: TrustPillar[] = [
  {
    icon: "heart-pulse",
    title: "Personal Health Record",
    description:
      "Your demographics, blood group, genotype, allergies, medications, and medical history — kept in one place, owned by you.",
  },
  {
    icon: "stethoscope",
    title: "Preventive Diagnostics",
    description:
      "Book and pay for laboratory screening packages through Synk Check, and track every order to a validated result.",
  },
  {
    icon: "id-card",
    title: "Health Passport",
    description:
      "A single chronological timeline that brings your records and results together into one shareable history.",
  },
  {
    icon: "share-2",
    title: "Secure Health Sharing",
    description:
      "Share a time-limited summary with a clinician or family member via QR code, link, or PDF — on your terms.",
  },
];
