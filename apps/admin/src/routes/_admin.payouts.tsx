import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Wallet } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { StatCard } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { payoutService } from "@/services";
import { formatCurrency, formatDate } from "@/utils/format";
import type { Payout } from "@/types";

export const Route = createFileRoute("/_admin/payouts")({
  head: () => ({
    meta: [
      { title: "Payouts — Synk Health Admin" },
      { name: "description", content: "Track and settle lab partner payouts." },
      { property: "og:title", content: "Payouts — Synk Health Admin" },
      { property: "og:description", content: "Lab partner payout schedule and status." },
    ],
  }),
  component: PayoutsPage,
});

function PayoutsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["payouts"], queryFn: payoutService.list });
  const [overrides, setOverrides] = useState<Record<string, Payout["status"]>>({});

  const rows = (data ?? []).map((p) => ({ ...p, status: overrides[p.id] ?? p.status }));
  const pending = rows.filter((p) => p.status === "pending");
  const pendingValue = pending.reduce((sum, p) => sum + p.amount, 0);
  const paidValue = rows.filter((p) => p.status === "paid").reduce((sum, p) => sum + p.amount, 0);

  const markPaid = (row: Payout) => {
    setOverrides((prev) => ({ ...prev, [row.id]: "paid" }));
    toast.success("Payout marked as paid", {
      description: `${row.labPartner} · ${row.period} · ${formatCurrency(row.amount)}`,
    });
  };

  const columns: Column<Payout>[] = [
    { key: "labPartner", header: "Lab partner", sortable: true },
    { key: "period", header: "Period", sortable: true },
    {
      key: "amount",
      header: "Amount",
      sortable: true,
      accessor: (row) => row.amount,
      cell: (row) => <span className="tabular-nums">{formatCurrency(row.amount)}</span>,
    },
    { key: "status", header: "Status", sortable: true, cell: (row) => <StatusBadge status={row.status} /> },
    { key: "payoutDate", header: "Payout date", sortable: true, cell: (row) => formatDate(row.payoutDate) },
    {
      key: "actions",
      header: "",
      align: "right",
      cell: (row) =>
        row.status === "pending" ? (
          <Button size="sm" variant="outline" onClick={() => markPaid(row)}>
            Mark as paid
          </Button>
        ) : null,
    },
  ];

  return (
    <>
      <PageHeader title="Payouts" description="Monthly settlement to accredited laboratory partners." />

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:gap-4">
        <StatCard label="Pending payouts" value={pending.length} icon={Wallet} />
        <StatCard label="Pending value" value={formatCurrency(pendingValue)} />
        <StatCard label="Paid to date" value={formatCurrency(paidValue)} />
      </div>

      <DataTable
        emptyTitle="No payouts scheduled"
        emptyDescription="Lab partner payout runs will appear here."
        emptyIcon={Wallet}
        data={rows}
        columns={columns}
        rowId={(row) => row.id}
        isLoading={isLoading}
        searchPlaceholder="Search payouts by lab partner…"
        exportName="synk-payouts"
      />
    </>
  );
}
