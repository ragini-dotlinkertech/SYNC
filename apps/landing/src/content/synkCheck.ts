export interface SynkCheckPackage {
  name: string;
  description: string;
  includedTests: string[];
  priceGHS: number;
}

/**
 * Demo catalog for presentation purposes — illustrative packages, tests, and
 * GHS prices in the style the BRD describes (3 to 5 launch packages), not a
 * live connected catalog.
 */
export const SYNK_CHECK_PACKAGES: SynkCheckPackage[] = [
  {
    name: "Basic Health Screening",
    description: "A general wellness check covering the essentials most people start with.",
    includedTests: ["Full blood count", "Blood pressure", "Body mass index", "Urinalysis"],
    priceGHS: 180,
  },
  {
    name: "Comprehensive Wellness Screening",
    description: "A broader panel for a fuller picture of your general health.",
    includedTests: [
      "Full blood count",
      "Liver function panel",
      "Kidney function panel",
      "Lipid profile",
      "Blood pressure",
    ],
    priceGHS: 450,
  },
  {
    name: "Diabetes & Metabolic Screening",
    description: "Focused testing for blood sugar control and metabolic risk factors.",
    includedTests: ["Fasting blood glucose", "HbA1c", "Lipid profile", "Body mass index"],
    priceGHS: 260,
  },
  {
    name: "Heart Health Screening",
    description: "Cardiovascular-focused panel for checking key heart disease risk markers.",
    includedTests: ["Lipid profile", "Blood pressure", "ECG", "Fasting blood glucose"],
    priceGHS: 320,
  },
  {
    name: "Women's Wellness Screening",
    description: "A preventive panel covering common screening needs for women.",
    includedTests: ["Full blood count", "Breast examination", "Pap smear", "Hormone panel"],
    priceGHS: 400,
  },
];
