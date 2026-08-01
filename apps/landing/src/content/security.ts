import type { FeatureItem } from "@/components/sections/FeatureGrid";

/** BRD Phase 1 Scope, sections 1, 3, 5, 10 — every security/compliance claim made here is sourced from the BRD. */
export const SECURITY_FEATURES: FeatureItem[] = [
  {
    title: "OTP authentication & MFA",
    description:
      "Registration and login are confirmed via OTP. Multi-factor authentication is enforced for all privileged accounts — admin, lab staff, and clinical reviewers.",
  },
  {
    title: "Consent, versioned",
    description:
      "Explicit consent (privacy notice and terms) is captured at registration, versioned and timestamped.",
  },
  {
    title: "Encrypted document storage",
    description:
      "Uploaded documents are encrypted at rest (AES-256) and scanned for malware before storage.",
  },
  {
    title: "Validated results only",
    description:
      "Results only appear after being marked validated by authorized lab personnel — no partially-validated results are shown, and critical or abnormal values trigger a defined escalation workflow.",
  },
  {
    title: "Immutable audit logging",
    description:
      "An immutable, timestamped audit log records all access to and modification of health records, including admin and lab-portal actions.",
  },
  {
    title: "Data Protection Act aligned",
    description:
      "Account deletion and data export workflows are aligned to Ghana's Data Protection Act, 2012 (Act 843).",
  },
];
