import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { RotateCcw } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { StatCard } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { refundService } from "@/services";
import { formatCurrency, formatDate } from "@/utils/format";
import type { RefundRequest } from "@/types";

export const Route = createFileRoute("/_admin/refunds")({
  head: () => ({
    meta: [
      { title: "Refunds — Synk Health Admin" },
      { name: "description", content: "Review and action member refund requests." },
      { property: "og:title", content: "Refunds — Synk Health Admin" },
      { property: "og:description", content: "Approve, reject or process pending refunds." },
    ],
  }),
  component: RefundsPage,
});

function RefundsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["refunds"], queryFn: refundService.list });
  const [overrides, setOverrides] = useState<Record<string, RefundRequest["status"]>>({});

  const rows = (data ?? []).map((r) => ({ ...r, status: overrides[r.id] ?? r.status }));
  const requested = rows.filter((r) => r.status === "requested");
  const totalRequested = requested.reduce((sum, r) => sum + r.amount, 0);
  const processed = rows.filter((r) => r.status === "processed");

  const decide = (row: RefundRequest, status: RefundRequest["status"]) => {
    setOverrides((prev) => ({ ...prev, [row.id]: status }));
    toast.success(status === "approved" ? "Refund approved" : "Refund rejected", {
      description: `${row.id} · ${row.memberName} · ${formatCurrency(row.amount)}`,
    });
  };

  const columns: Column<RefundRequest>[] = [
    { key: "id", header: "Refund", sortable: true },
    { key: "orderId", header: "Order", sortable: true },
    { key: "memberName", header: "Member", sortable: true },
    {
      key: "amount",
      header: "Amount",
      sortable: true,
      accessor: (row) => row.amount,
      cell: (row) => <span className="tabular-nums">{formatCurrency(row.amount)}</span>,
    },
    { key: "reason", header: "Reason" },
    { key: "status", header: "Status", sortable: true, cell: (row) => <StatusBadge status={row.status} /> },
    { key: "requestedAt", header: "Requested", sortable: true, cell: (row) => formatDate(row.requestedAt) },
    {
      key: "actions",
      header: "",
      cell: (row) =>
        row.status === "requested" ? (
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => decide(row, "rejected")}>
              Reject
            </Button>
            <Button size="sm" onClick={() => decide(row, "approved")}>
              Approve
            </Button>
          </div>
        ) : null,
      align: "right",
    },
  ];

  return (
    <>
      <PageHeader
        title="Refunds"
        description="Member refund requests awaiting finance review."
      />

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:gap-4">
        <StatCard label="Pending requests" value={requested.length} icon={RotateCcw} />
        <StatCard label="Pending value" value={formatCurrency(totalRequested)} />
        <StatCard label="Processed this month" value={processed.length} />
      </div>

      <DataTable
        emptyTitle="No refund requests"
        emptyDescription="Member refund requests will appear here for review."
        emptyIcon={RotateCcw}
        data={rows}
        columns={columns}
        rowId={(row) => row.id}
        isLoading={isLoading}
        searchPlaceholder="Search refunds by member or order…"
        exportName="synk-refunds"
      />
    </>
  );
}
