import type { FeatureItem } from "@/components/sections/FeatureGrid";

/** BRD Phase 1 Scope, section 5 (Lab Partner Portal). */
export const PARTNER_LAB_FEATURES: FeatureItem[] = [
  {
    title: "Order queue",
    description: "View assigned orders and update specimen and order status as work progresses.",
  },
  {
    title: "Result upload",
    description: "Upload a validated result — structured fields and/or PDF — against an order ID.",
  },
  {
    title: "Clinical governance",
    description:
      "Critical and abnormal values trigger a defined escalation workflow rather than silent display, and every result carries a disclaimer requiring professional interpretation.",
  },
  {
    title: "Order & specimen tracking",
    description:
      "Track each order's status from assigned through specimen collected, processing, and result ready.",
  },
  {
    title: "Notifications & turnaround reporting",
    description:
      "Get notified of newly assigned orders, and view turnaround-time reporting across your lab's order queue.",
  },
  {
    title: "Built for what's next",
    description:
      "The data model is ready for structured ingestion (CSV, HL7, FHIR, or API) in Phase 2 once your lab confirms LIS capability.",
  },
];
