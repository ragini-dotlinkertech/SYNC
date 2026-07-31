/**
 * Placeholder service layer. Every page consumes data through these services so
 * that swapping mock data for real HTTP calls later is a one-file change.
 */
import {
  activityFeed,
  auditLogs,
  diagnosticPackages,
  labPartners,
  memberGrowthSeries,
  members,
  orderStatusSeries,
  orders,
  payments,
  revenueSeries,
  subscriptions,
  systemHealth,
  tickets,
} from "@/data/mock";

const LATENCY = 220;

function resolve<T>(data: T): Promise<T> {
  return new Promise((r) => setTimeout(() => r(data), LATENCY));
}

export const memberService = {
  list: () => resolve(members),
  byId: (id: string) => resolve(members.find((m) => m.id === id) ?? null),
};

export const orderService = {
  list: () => resolve(orders),
  byId: (id: string) => resolve(orders.find((o) => o.id === id) ?? null),
  recent: () => resolve(orders.slice(0, 6)),
};

export const paymentService = {
  list: () => resolve(payments),
  refunds: () => resolve(payments.filter((p) => p.status === "refunded")),
  byId: (id: string) => resolve(payments.find((p) => p.id === id) ?? null),
};

export const subscriptionService = {
  list: () => resolve(subscriptions),
  renewals: () => resolve(subscriptions.filter((s) => s.status !== "cancelled").slice(0, 12)),
};

export const packageService = {
  list: () => resolve(diagnosticPackages),
  byId: (id: string) => resolve(diagnosticPackages.find((p) => p.id === id) ?? null),
};

export const labService = {
  list: () => resolve(labPartners),
  byId: (id: string) => resolve(labPartners.find((l) => l.id === id) ?? null),
};

export const supportService = {
  tickets: () => resolve(tickets),
  ticketById: (id: string) => resolve(tickets.find((t) => t.id === id) ?? null),
  disputes: () => resolve(tickets.filter((t) => t.category === "Billing")),
};

export const auditService = {
  list: () => resolve(auditLogs),
};

export const dashboardService = {
  activity: () => resolve(activityFeed),
  revenue: () => resolve(revenueSeries),
  memberGrowth: () => resolve(memberGrowthSeries),
  orderStatus: () => resolve(orderStatusSeries),
  systemHealth: () => resolve(systemHealth),
};
