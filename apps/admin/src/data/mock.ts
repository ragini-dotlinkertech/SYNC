import type {
  ActivityItem,
  AdminNotification,
  AuditLog,
  CollectionCentre,
  DiagnosticPackage,
  Dispute,
  Integration,
  LabPartner,
  LabTest,
  Member,
  Order,
  Payment,
  Payout,
  RefundRequest,
  StaffUser,
  Subscription,
  Ticket,
} from "@/types";

const regions = ["Greater Accra", "Ashanti", "Western", "Northern", "Eastern", "Volta"];
const firstNames = [
  "Ama",
  "Kwame",
  "Akosua",
  "Yaw",
  "Efua",
  "Kofi",
  "Abena",
  "Kojo",
  "Adwoa",
  "Kwesi",
  "Nana",
  "Esi",
];
const lastNames = [
  "Mensah",
  "Owusu",
  "Boateng",
  "Asante",
  "Darko",
  "Ansah",
  "Agyeman",
  "Appiah",
  "Frimpong",
  "Tetteh",
];

const pick = <T,>(arr: T[], i: number) => arr[i % arr.length];
const iso = (daysAgo: number) =>
  new Date(Date.UTC(2026, 6, 28) - daysAgo * 86_400_000).toISOString().slice(0, 10);

export const members: Member[] = Array.from({ length: 48 }, (_, i) => ({
  id: `MBR-${(1000 + i).toString()}`,
  name: `${pick(firstNames, i)} ${pick(lastNames, i * 3)}`,
  email: `${pick(firstNames, i).toLowerCase()}.${pick(lastNames, i * 3).toLowerCase()}@synk.gh`,
  phone: `+233 ${20 + (i % 9)} ${(1000000 + i * 7919).toString().slice(0, 7)}`,
  region: pick(regions, i),
  status: i % 9 === 0 ? "pending" : i % 7 === 0 ? "inactive" : "active",
  plan: i % 5 === 0 ? "Premium" : i % 3 === 0 ? "Family" : "Essential",
  joinedAt: iso(i * 5 + 3),
  lastVisit: iso(i % 30),
  bloodGroup: pick(["O+", "A+", "B+", "AB+", "O-"], i),
  gender: i % 2 === 0 ? "Female" : "Male",
  age: 21 + ((i * 3) % 45),
}));

const packageNames = [
  "Executive Wellness",
  "Diabetes Screening",
  "Cardiac Risk Panel",
  "Maternal Care",
  "Full Blood Count",
  "Kidney Function",
];
const labNames = [
  "MedLab Diagnostics",
  "Accra Central Lab",
  "Kumasi Bio Labs",
  "Sunrise Pathology",
  "Volta Health Labs",
];

export const orders: Order[] = Array.from({ length: 42 }, (_, i) => {
  const member = members[(i * 5) % members.length];
  return {
    id: `ORD-${(50230 + i).toString()}`,
    memberId: member.id,
    memberName: member.name,
    packageName: pick(packageNames, i),
    lab: pick(labNames, i * 2),
    amount: 180 + ((i * 37) % 820),
    status: (["pending", "scheduled", "collected", "processing", "completed", "cancelled"] as const)[
      i % 6
    ],
    createdAt: iso(i % 25),
    scheduledFor: iso(-(i % 7)),
  };
});

export const payments: Payment[] = orders.slice(0, 36).map((o, i) => ({
  id: `PAY-${(90120 + i).toString()}`,
  orderId: o.id,
  memberName: o.memberName,
  method: (["Mobile Money", "Card", "Bank Transfer"] as const)[i % 3],
  amount: o.amount,
  status: (["paid", "paid", "paid", "pending", "failed", "refunded"] as const)[i % 6],
  createdAt: o.createdAt,
  reference: `SYNK${(772100 + i * 13).toString()}`,
}));

export const subscriptions: Subscription[] = members.slice(0, 30).map((m, i) => ({
  id: `SUB-${(3100 + i).toString()}`,
  memberName: m.name,
  plan: m.plan,
  amount: m.plan === "Premium" ? 240 : m.plan === "Family" ? 160 : 90,
  startedAt: m.joinedAt,
  renewsAt: iso(-(5 + (i % 25))),
  status: (["active", "active", "active", "past_due", "cancelled"] as const)[i % 5],
}));

export const diagnosticPackages: DiagnosticPackage[] = packageNames.map((name, i) => ({
  id: `PKG-${(410 + i).toString()}`,
  name,
  category: pick(["Preventive", "Chronic Care", "Maternal", "General"], i),
  price: 220 + i * 95,
  tests: ["Full Blood Count", "Lipid Profile", "Fasting Glucose", "Liver Function"].slice(
    0,
    2 + (i % 3),
  ),
  labs: labNames.slice(0, 2 + (i % 3)),
  turnaround: `${24 + i * 12}h`,
  active: i !== 4,
}));

export const labPartners: LabPartner[] = labNames.map((name, i) => ({
  id: `LAB-${(70 + i).toString()}`,
  name,
  city: pick(["Accra", "Kumasi", "Takoradi", "Tamale", "Ho"], i),
  contact: `partners@${name.toLowerCase().replace(/\s+/g, "")}.gh`,
  pendingResults: (i * 7) % 19,
  rating: 4 + ((i % 10) / 10),
  status: i === 3 ? "suspended" : "active",
}));

export const tickets: Ticket[] = Array.from({ length: 18 }, (_, i) => ({
  id: `TCK-${(2200 + i).toString()}`,
  subject: pick(
    [
      "Result not uploaded",
      "Refund request for cancelled test",
      "Cannot access health passport",
      "Duplicate subscription charge",
      "Home collection was late",
    ],
    i,
  ),
  memberName: members[(i * 4) % members.length].name,
  category: pick(["Billing", "Results", "Account", "Logistics"], i),
  priority: (["low", "medium", "high"] as const)[i % 3],
  status: (["open", "pending", "resolved", "closed"] as const)[i % 4],
  updatedAt: iso(i % 14),
}));

export const auditLogs: AuditLog[] = Array.from({ length: 40 }, (_, i) => ({
  id: `LOG-${(88100 + i).toString()}`,
  actor: pick(["admin@synk.gh", "ops@synk.gh", "support@synk.gh", "system"], i),
  action: pick(
    [
      "Updated package pricing",
      "Suspended lab partner",
      "Exported member report",
      "Issued refund",
      "Changed role permissions",
    ],
    i,
  ),
  entity: pick(["Package", "Lab", "Member", "Payment", "Role"], i),
  ip: `41.66.${i % 250}.${(i * 7) % 250}`,
  createdAt: iso(i % 20),
  severity: (["info", "info", "warning", "critical"] as const)[i % 4],
}));

export const activityFeed: ActivityItem[] = [
  {
    id: "a1",
    title: "New member enrolled",
    description: "Ama Mensah joined the Premium plan",
    time: "2 min ago",
    type: "member",
  },
  {
    id: "a2",
    title: "Order completed",
    description: "ORD-50241 results uploaded by MedLab Diagnostics",
    time: "26 min ago",
    type: "order",
  },
  {
    id: "a3",
    title: "Payment received",
    description: "GHS 480.00 via Mobile Money — SYNK772113",
    time: "1 hr ago",
    type: "payment",
  },
  {
    id: "a4",
    title: "Lab partner flagged",
    description: "Sunrise Pathology exceeded turnaround SLA",
    time: "3 hrs ago",
    type: "system",
  },
  {
    id: "a5",
    title: "Refund issued",
    description: "GHS 220.00 refunded to Kofi Asante",
    time: "5 hrs ago",
    type: "payment",
  },
];

export const revenueSeries = [
  { month: "Jan", revenue: 48200, subscriptions: 18400 },
  { month: "Feb", revenue: 52100, subscriptions: 19600 },
  { month: "Mar", revenue: 61400, subscriptions: 22100 },
  { month: "Apr", revenue: 58800, subscriptions: 23400 },
  { month: "May", revenue: 69300, subscriptions: 25900 },
  { month: "Jun", revenue: 74800, subscriptions: 27800 },
  { month: "Jul", revenue: 81250, subscriptions: 30150 },
];

export const memberGrowthSeries = [
  { month: "Jan", members: 1240 },
  { month: "Feb", members: 1465 },
  { month: "Mar", members: 1712 },
  { month: "Apr", members: 1988 },
  { month: "May", members: 2310 },
  { month: "Jun", members: 2704 },
  { month: "Jul", members: 3126 },
];

export const orderStatusSeries = [
  { name: "Completed", value: 412 },
  { name: "Processing", value: 128 },
  { name: "Scheduled", value: 96 },
  { name: "Cancelled", value: 34 },
];

export const systemHealth = [
  { name: "API Gateway", status: "operational", uptime: "99.98%" },
  { name: "Lab Results Sync", status: "operational", uptime: "99.91%" },
  { name: "Payments (MoMo)", status: "degraded", uptime: "98.42%" },
  { name: "Document Storage", status: "operational", uptime: "99.99%" },
];

export const refundRequests: RefundRequest[] = Array.from({ length: 16 }, (_, i) => {
  const order = orders[(i * 3 + 2) % orders.length];
  return {
    id: `REF-${(6100 + i).toString()}`,
    orderId: order.id,
    memberName: order.memberName,
    amount: Math.round(order.amount * 0.6),
    reason: pick(
      [
        "Test cancelled before collection",
        "Duplicate charge on subscription",
        "Sample rejected by lab",
        "Member requested cancellation",
        "Package downgraded after payment",
      ],
      i,
    ),
    status: (["requested", "approved", "rejected", "processed"] as const)[i % 4],
    requestedAt: iso(i % 20),
  };
});

export const payouts: Payout[] = labNames.flatMap((name, li) =>
  ["Jun 2026", "Jul 2026"].map((period, pi) => ({
    id: `PO-${(5200 + li * 2 + pi).toString()}`,
    labPartner: name,
    period,
    amount: 8200 + li * 1450 + pi * 620,
    status: (["paid", "paid", "pending"] as const)[(li + pi) % 3],
    payoutDate: iso(pi === 0 ? 32 : 4),
  })),
);

export const labTests: LabTest[] = [
  { code: "TST-001", name: "Full Blood Count", category: "Haematology", sampleType: "Blood", turnaround: "12h", price: 65 },
  { code: "TST-002", name: "Lipid Profile", category: "Metabolic", sampleType: "Blood", turnaround: "24h", price: 90 },
  { code: "TST-003", name: "Fasting Glucose", category: "Metabolic", sampleType: "Blood", turnaround: "6h", price: 45 },
  { code: "TST-004", name: "Liver Function Test", category: "Hepatic", sampleType: "Blood", turnaround: "24h", price: 110 },
  { code: "TST-005", name: "Kidney Function Test", category: "Renal", sampleType: "Blood", turnaround: "24h", price: 105 },
  { code: "TST-006", name: "HbA1c", category: "Metabolic", sampleType: "Blood", turnaround: "12h", price: 85 },
  { code: "TST-007", name: "Thyroid Panel (TSH)", category: "Endocrine", sampleType: "Blood", turnaround: "48h", price: 130 },
  { code: "TST-008", name: "Urinalysis", category: "General", sampleType: "Urine", turnaround: "6h", price: 40 },
  { code: "TST-009", name: "Malaria Rapid Test", category: "Infectious Disease", sampleType: "Blood", turnaround: "2h", price: 35 },
  { code: "TST-010", name: "Widal Test", category: "Infectious Disease", sampleType: "Blood", turnaround: "24h", price: 55 },
  { code: "TST-011", name: "Pap Smear", category: "Women's Health", sampleType: "Cervical swab", turnaround: "72h", price: 150 },
  { code: "TST-012", name: "PSA (Prostate)", category: "Men's Health", sampleType: "Blood", turnaround: "24h", price: 120 },
];

export const collectionCentres: CollectionCentre[] = [
  { id: "CC-01", name: "Synk Health — Osu", city: "Accra", address: "Oxford Street, Osu", hours: "7:00am – 7:00pm", labPartner: labNames[0], status: "active" },
  { id: "CC-02", name: "Synk Health — Airport City", city: "Accra", address: "Liberation Road, Airport City", hours: "7:00am – 8:00pm", labPartner: labNames[1], status: "active" },
  { id: "CC-03", name: "Synk Health — Adum", city: "Kumasi", address: "Adum Central, Kumasi", hours: "8:00am – 6:00pm", labPartner: labNames[2], status: "active" },
  { id: "CC-04", name: "Synk Health — Community 9", city: "Tema", address: "Community 9, Tema", hours: "7:30am – 6:30pm", labPartner: labNames[3], status: "active" },
  { id: "CC-05", name: "Synk Health — Market Circle", city: "Takoradi", address: "Market Circle, Takoradi", hours: "8:00am – 5:30pm", labPartner: labNames[4], status: "inactive" },
  { id: "CC-06", name: "Synk Health — East Legon", city: "Accra", address: "American House, East Legon", hours: "7:00am – 9:00pm", labPartner: labNames[0], status: "active" },
];

export const disputes: Dispute[] = Array.from({ length: 14 }, (_, i) => {
  const order = orders[(i * 6 + 1) % orders.length];
  return {
    id: `DSP-${(7400 + i).toString()}`,
    memberName: order.memberName,
    orderId: order.id,
    category: (["Billing", "Service", "Results", "Refund"] as const)[i % 4],
    status: (["open", "under_review", "resolved", "escalated"] as const)[i % 4],
    raisedAt: iso(i % 18),
  };
});

export const notifications: AdminNotification[] = [
  {
    id: "NTF-01",
    title: "Scheduled maintenance tonight",
    body: "The member app will be briefly unavailable between 12:00am–1:00am GMT for routine maintenance.",
    audience: "All members",
    channel: "Push",
    sentAt: iso(1),
    status: "sent",
  },
  {
    id: "NTF-02",
    title: "New Executive Wellness bundle",
    body: "Premium members can now book the refreshed Executive Wellness package at a launch price.",
    audience: "Premium members",
    channel: "Email",
    sentAt: iso(4),
    status: "sent",
  },
  {
    id: "NTF-03",
    title: "Payout schedule update",
    body: "Monthly payouts move from the 5th to the 3rd working day starting next cycle.",
    audience: "Lab partners",
    channel: "Email",
    sentAt: iso(9),
    status: "sent",
  },
  {
    id: "NTF-04",
    title: "Independence Day promo",
    body: "10% off diagnostic packages booked between Mar 1–6.",
    audience: "All members",
    channel: "SMS",
    sentAt: iso(-3),
    status: "scheduled",
  },
  {
    id: "NTF-05",
    title: "Q3 operations review",
    body: "Draft summary of order volume, SLA breaches and support load for the internal team.",
    audience: "Internal team",
    channel: "Email",
    sentAt: iso(0),
    status: "draft",
  },
];

export const staffUsers: StaffUser[] = [
  { id: "STF-01", name: "Adjoa Danso", email: "demo-admin@synkhealth.com", role: "admin", status: "active", lastActive: iso(0) },
  { id: "STF-02", name: "Kwame Boateng", email: "kwame@synk.gh", role: "admin", status: "active", lastActive: iso(1) },
  { id: "STF-03", name: "Efua Sarpong", email: "efua@synk.gh", role: "manager", status: "active", lastActive: iso(0) },
  { id: "STF-04", name: "Nii Armah", email: "nii@synk.gh", role: "manager", status: "active", lastActive: iso(3) },
  { id: "STF-05", name: "Adjoa Owusu", email: "adjoa@synk.gh", role: "support", status: "active", lastActive: iso(1) },
  { id: "STF-06", name: "Yaw Ofori", email: "yaw@synk.gh", role: "support", status: "invited", lastActive: iso(12) },
  { id: "STF-07", name: "Abena Frimpong", email: "abena@synk.gh", role: "support", status: "suspended", lastActive: iso(40) },
];

export const integrations: Integration[] = [
  { id: "INT-01", name: "MTN MoMo", category: "Mobile Money", description: "Collect member payments via MTN Mobile Money.", status: "demo" },
  { id: "INT-02", name: "Vodafone Cash", category: "Mobile Money", description: "Collect member payments via Vodafone Cash.", status: "not_connected" },
  { id: "INT-03", name: "AirtelTigo Money", category: "Mobile Money", description: "Collect member payments via AirtelTigo Money.", status: "not_connected" },
  { id: "INT-04", name: "Hubtel SMS", category: "SMS", description: "Send OTPs and appointment reminders via SMS.", status: "demo" },
  { id: "INT-05", name: "Postmark", category: "Email", description: "Transactional email for receipts and reports.", status: "demo" },
  { id: "INT-06", name: "Amazon S3", category: "Storage", description: "Store lab result documents and attachments.", status: "not_connected" },
  { id: "INT-07", name: "Mixpanel", category: "Analytics", description: "Product usage analytics for the member app.", status: "not_connected" },
];
