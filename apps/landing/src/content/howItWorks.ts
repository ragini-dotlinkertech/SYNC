import type { StepItem } from "@/components/sections/StepFlow";

/** The end-to-end member journey, from sign-up to a shareable health record. */
export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    title: "Create your account",
    description: "Register with your phone number and verify with a one-time passcode (OTP).",
  },
  {
    title: "Build your health profile",
    description:
      "Add demographics, blood group, genotype, allergies, medications, and medical history.",
  },
  {
    title: "Book a preventive screening",
    description: "Browse Synk Check packages and choose the screening that fits your needs.",
  },
  {
    title: "Visit a partner lab",
    description:
      "Attend your appointment at a partner lab or collection centre on the date you booked.",
  },
  {
    title: "Receive validated results",
    description:
      "Your results are reviewed by lab staff and released once validated — never before.",
  },
  {
    title: "Build your Health Passport",
    description:
      "Every result and uploaded document adds to a single, chronological record of your health history.",
  },
  {
    title: "Share securely, on your terms",
    description:
      "Generate a time-limited summary to share with a clinician, family member, or new provider.",
  },
];
