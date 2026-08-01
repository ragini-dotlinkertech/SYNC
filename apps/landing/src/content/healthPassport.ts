export interface PassportTimelineEntry {
  year: string;
  category: "Lab Result" | "Prescription" | "Imaging" | "Health Record";
  title: string;
}

/** Illustrative timeline entries for the Health Passport marketing preview — not real member data. */
export const PASSPORT_TIMELINE: PassportTimelineEntry[] = [
  { year: "2026", category: "Lab Result", title: "Blood Test" },
  { year: "2025", category: "Prescription", title: "Medication" },
  { year: "2025", category: "Imaging", title: "Radiology Report" },
  { year: "2024", category: "Health Record", title: "Medical Visit" },
];

export const PASSPORT_FILTERS: string[] = ["Labs", "Imaging", "Prescriptions", "Vitals"];

/** Illustrative recurring-measurement trend, e.g. HbA1c across screenings — for the sparkline preview only. */
export const PASSPORT_TREND_SAMPLE = {
  label: "HbA1c trend (illustrative)",
  points: [6.1, 5.9, 5.8, 5.6, 5.7, 5.5],
  unit: "%",
};
