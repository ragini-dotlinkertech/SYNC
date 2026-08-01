import type { StepItem } from "@/components/sections/StepFlow";

/** The status progression a Synk Check order moves through from booking to result. */
export const BOOKING_FLOW_STEPS: StepItem[] = [
  { title: "Choose package", description: "Pick a screening package from the Synk Check catalog." },
  {
    title: "Choose collection location",
    description: "Select a partner lab site nearest you, or home collection where offered.",
  },
  {
    title: "Choose appointment",
    description: "Pick a date and time based on the lab's available slots.",
  },
  {
    title: "Pay",
    description: "Pay by Mobile Money (MTN MoMo, Vodafone Cash, AirtelTigo Money) or card.",
  },
  {
    title: "Receive confirmation",
    description: "Get a booking confirmation and appointment reminder by SMS and WhatsApp.",
  },
  {
    title: "Sample collected",
    description: "Lab staff collect your sample at the booked location and time.",
  },
  {
    title: "Processing",
    description: "Your sample is processed and the result is prepared for clinical validation.",
  },
  {
    title: "Result ready",
    description:
      "A validated result is released to your Health Passport, with a notification sent to you.",
  },
];
