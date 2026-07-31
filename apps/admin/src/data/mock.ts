import type {
  ActivityItem,
  AuditLog,
  DiagnosticPackage,
  LabPartner,
  Member,
  Order,
  Payment,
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
