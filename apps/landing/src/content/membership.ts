export interface MembershipTier {
  name: string;
  priceMonthlyGHS: number | null;
  priceAnnualGHS: number | null;
  description: string;
  features: string[];
}

/** BRD-defined Free and Synk Plus tiers. Prices shown are illustrative demo figures, not published pricing. */
export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    name: "Free",
    priceMonthlyGHS: 0,
    priceAnnualGHS: 0,
    description: "Everything you need to start owning your health record.",
    features: ["Basic health profile", "Basic record storage", "Health history timeline"],
  },
  {
    name: "Synk Plus",
    priceMonthlyGHS: 25,
    priceAnnualGHS: 240,
    description: "Full access to preventive diagnostics and your longitudinal health passport.",
    features: [
      "Full Synk Check access",
      "Health trends & sparkline views",
      "Secure sharing (QR, link, PDF)",
      "Enhanced Health Passport experience",
    ],
  },
];
