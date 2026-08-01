export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is Synk Health?",
    answer:
      "Synk Health is a subscription-based personal health record and preventive diagnostics platform built for Ghana. It gives you a single place to build your health profile, store your records, book lab screenings, and share your health history securely.",
  },
  {
    question: "What is Synk Check?",
    answer:
      "Synk Check is Synk Health's preventive diagnostics marketplace — browse laboratory screening packages, book an appointment at a partner lab, pay via Mobile Money or card, and track your order through to a validated result.",
  },
  {
    question: "What is the Health Passport?",
    answer:
      "Your Health Passport is a single chronological timeline that brings together your uploaded documents and your Synk Check results, so your entire medical history lives in one shareable, filterable record.",
  },
  {
    question: "Can I upload old medical records?",
    answer:
      "Yes. My Records lets you upload prior lab reports, prescriptions, imaging reports, and discharge summaries as PDF, JPG, JPEG, or PNG files, each tagged with a date, category, and note.",
  },
  {
    question: "Can I share my health summary?",
    answer:
      "Yes. You can generate a time-limited health summary to share via QR code, secure link, or PDF. You choose what's included, and you can revoke access before it expires.",
  },
  {
    question: "What is Synk Plus?",
    answer:
      "Synk Plus is Synk Health's paid membership tier, unlocking full Synk Check access, health trend views, secure sharing, and an enhanced Health Passport experience on top of the Free tier.",
  },
  {
    question: "How do laboratory results appear?",
    answer:
      "Results only appear in your Health Passport after being reviewed and marked validated by authorized lab personnel. Every result carries a disclaimer noting it requires professional interpretation.",
  },
  {
    question: "Who can access my information?",
    answer:
      "You control your own health information. Synk Health is designed around role-based access, explicit consent, and an audit trail — clinicians and lab staff only see what a given workflow requires, and shared summaries are entirely opt-in.",
  },
  {
    question: "Is Synk Health available in Ghana?",
    answer:
      "Yes — Synk Health is built specifically for Ghana, with local payment rails (MTN MoMo, Vodafone Cash, AirtelTigo Money) and data handling aligned to Ghana's Data Protection Act, 2012 (Act 843).",
  },
];
