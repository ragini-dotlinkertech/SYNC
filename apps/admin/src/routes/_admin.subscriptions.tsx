import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@sync-platform/ui";
import { StatCard } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { subscriptionService } from "@/services";
import { formatCurrency, formatDate } from "@/utils/format";
import type { Subscription } from "@/types";
import { CreditCard, RefreshCw, TrendingUp, Users } from "lucide-react";

export const Route = createFileRoute("/_admin/subscriptions")({
  head: () => ({
    meta: [
      { title: "Subscriptions — Synk Health Admin" },
      { name: "description", content: "Monitor recurring plans, renewals and churn across member tiers." },
      { property: "og:title", content: "Subscriptions — Synk Health Admin" },
      { property: "og:description", content: "Recurring revenue and renewal management." },
    ],
  }),
  component: SubscriptionsPage,
});

const columns: Column<Subscription>[] = [
  { key: "id", header: "Subscription", sortable: true },
  { key: "memberName", header: "Member", sortable: true },
  { key: "plan", header: "Plan", sortable: true },
  {
    key: "amount",
    header: "Amount / mo",
    sortable: true,
    accessor: (row) => row.amount,
    cell: (row) => <span className="tabular-nums">{formatCurrency(row.amount)}</span>,
  },
  { key: "startedAt", header: "Started", sortable: true, cell: (row) => formatDate(row.startedAt) },
  { key: "renewsAt", header: "Renews", sortable: true, cell: (row) => formatDate(row.renewsAt) },
  { key: "status", header: "Status", sortable: true, cell: (row) => <StatusBadge status={row.status} /> },
];

function SubscriptionsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["subscriptions"],
    queryFn: subscriptionService.list,
  });
  const rows = data ?? [];
  const active = rows.filter((s) => s.status === "active");
  const mrr = active.reduce((t, s) => t + s.amount, 0);
  const pastDue = rows.filter((s) => s.status === "past_due").length;

  return (
    <>
      <PageHeader
        title="Subscriptions"
        description="Recurring membership plans, renewal dates and payment health."
      />

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:gap-4">
        <StatCard label="Monthly recurring revenue" value={formatCurrency(mrr)} icon={TrendingUp} />
        <StatCard label="Active subscriptions" value={active.length} icon={Users} />
        <StatCard label="Past due" value={pastDue} hint="Require dunning follow-up" icon={RefreshCw} />
      </div>

      <DataTable
        emptyTitle="No subscriptions yet"
        emptyDescription="Recurring memberships will be listed here with renewal dates and monthly recurring revenue."
        emptyIcon={CreditCard}
        data={rows}
        columns={columns}
        rowId={(row) => row.id}
        isLoading={isLoading}
        searchPlaceholder="Search subscriptions by member or plan…"
        exportName="synk-subscriptions"
      />
    </>
  );
}
