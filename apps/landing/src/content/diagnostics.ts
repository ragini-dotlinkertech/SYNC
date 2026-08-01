import type { FeatureItem } from "@/components/sections/FeatureGrid";

/** BRD Phase 1 Scope, section 4 (Synk Check) and section 5 (Lab Partner Portal validation rules). */
export const DIAGNOSTICS_FEATURES: FeatureItem[] = [
  {
    title: "Browse & book",
    description:
      "Browse a catalog of 3 to 5 launch screening packages with name, included tests, price in GHS, and a plain-language description.",
  },
  {
    title: "Choose where and when",
    description:
      "Select a collection location from partner lab sites — home collection is flagged where offered — and pick an appointment date and time subject to lab-provided availability.",
  },
  {
    title: "Pay your way",
    description:
      "Pay via Mobile Money (MTN MoMo, Vodafone Cash, AirtelTigo Money) or card, with webhook-based payment confirmation before your order is marked confirmed.",
  },
  {
    title: "Track your order",
    description:
      "Follow your order from Booked through Sample Collected, Processing, to Result Ready, with confirmations and reminders sent via SMS and WhatsApp.",
  },
  {
    title: "Validated results only",
    description:
      "Results only appear after being marked validated by authorized lab personnel — no partially-validated results are shown, and every result carries a disclaimer that it requires professional interpretation.",
  },
];
