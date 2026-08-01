export type MemberStatus = "active" | "inactive" | "pending";
export type OrderStatus =
  | "pending"
  | "scheduled"
  | "collected"
  | "processing"
  | "completed"
  | "cancelled";
export type PaymentStatus = "paid" | "failed" | "refunded" | "pending";
export type TicketStatus = "open" | "pending" | "resolved" | "closed";
export type PlanTier = "Essential" | "Family" | "Premium";

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  region: string;
  status: MemberStatus;
  plan: PlanTier;
  joinedAt: string;
  lastVisit: string;
  bloodGroup: string;
  gender: "Male" | "Female";
  age: number;
}

export interface Order {
  id: string;
  memberId: string;
  memberName: string;
  packageName: string;
  lab: string;
  amount: number;
  status: OrderStatus;
  createdAt: string;
  scheduledFor: string;
}

export interface Payment {
  id: string;
  orderId: string;
  memberName: string;
  method: "Mobile Money" | "Card" | "Bank Transfer";
  amount: number;
  status: PaymentStatus;
  createdAt: string;
  reference: string;
}

export interface Subscription {
  id: string;
  memberName: string;
  plan: PlanTier;
  amount: number;
  startedAt: string;
  renewsAt: string;
  status: "active" | "cancelled" | "past_due";
}

export interface DiagnosticPackage {
  id: string;
  name: string;
  category: string;
  price: number;
  tests: string[];
  labs: string[];
  turnaround: string;
  active: boolean;
}

export interface LabPartner {
  id: string;
  name: string;
  city: string;
  contact: string;
  pendingResults: number;
  rating: number;
  status: "active" | "suspended";
}

export interface Ticket {
  id: string;
  subject: string;
  memberName: string;
  category: string;
  priority: "low" | "medium" | "high";
  status: TicketStatus;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  actor: string;
  action: string;
  entity: string;
  ip: string;
  createdAt: string;
  severity: "info" | "warning" | "critical";
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "member" | "order" | "payment" | "system";
}

export interface RefundRequest {
  id: string;
  orderId: string;
  memberName: string;
  amount: number;
  reason: string;
  status: "requested" | "approved" | "rejected" | "processed";
  requestedAt: string;
}

export interface Payout {
  id: string;
  labPartner: string;
  period: string;
  amount: number;
  status: "pending" | "paid";
  payoutDate: string;
}

export interface LabTest {
  code: string;
  name: string;
  category: string;
  sampleType: string;
  turnaround: string;
  price: number;
}

export interface CollectionCentre {
  id: string;
  name: string;
  city: string;
  address: string;
  hours: string;
  labPartner: string;
  status: "active" | "inactive";
}

export interface Dispute {
  id: string;
  memberName: string;
  orderId: string;
  category: "Billing" | "Service" | "Results" | "Refund";
  status: "open" | "under_review" | "resolved" | "escalated";
  raisedAt: string;
}

export interface AdminNotification {
  id: string;
  title: string;
  body: string;
  audience: "All members" | "Premium members" | "Lab partners" | "Internal team";
  channel: "Push" | "Email" | "SMS";
  sentAt: string;
  status: "sent" | "scheduled" | "draft";
}

export type StaffRole = "admin" | "manager" | "support";

export interface StaffUser {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  status: "active" | "suspended" | "invited";
  lastActive: string;
}

export interface Integration {
  id: string;
  name: string;
  category: "Mobile Money" | "SMS" | "Email" | "Storage" | "Analytics";
  description: string;
  status: "not_connected" | "demo";
}
