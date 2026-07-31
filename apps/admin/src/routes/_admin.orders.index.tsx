import { ClipboardList } from "lucide-react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { orderService } from "@/services";
import { formatCurrency, formatDate } from "@/utils/format";
import type { Order } from "@/types";

export const Route = createFileRoute("/_admin/orders/")({
  head: () => ({
    meta: [
      { title: "Diagnostic orders — Synk Health Admin" },
      { name: "description", content: "Track diagnostic orders, sample collection and lab turnaround." },
      { property: "og:title", content: "Diagnostic orders — Synk Health Admin" },
      { property: "og:description", content: "Operational view of every diagnostic order." },
    ],
  }),
  component: OrdersPage,
});

function OrdersPage() {
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({ queryKey: ["orders"], queryFn: orderService.list });

  const columns: Column<Order>[] = [
    { key: "id", header: "Order", sortable: true },
    { key: "memberName", header: "Member", sortable: true },
    { key: "packageName", header: "Package", sortable: true },
    { key: "lab", header: "Lab partner", sortable: true },
    {
      key: "amount",
      header: "Amount",
      sortable: true,
      accessor: (row) => row.amount,
      cell: (row) => <span className="tabular-nums">{formatCurrency(row.amount)}</span>,
    },
    { key: "status", header: "Status", sortable: true, cell: (row) => <StatusBadge status={row.status} /> },
    { key: "scheduledFor", header: "Scheduled", sortable: true, cell: (row) => formatDate(row.scheduledFor) },
    {
      key: "actions",
      header: "",
      cell: (row) => (
        <Button asChild variant="ghost" size="sm">
          <Link to="/orders/$orderId" params={{ orderId: row.id }}>
            View
          </Link>
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Diagnostic orders"
        description="Every order placed across the diagnostics marketplace."
      />
      <DataTable
        emptyTitle="No diagnostic orders"
        emptyDescription="Orders placed by members will appear here with live fulfilment status from your lab partners."
        emptyIcon={ClipboardList}
        data={data ?? []}
        columns={columns}
        rowId={(row) => row.id}
        isLoading={isLoading}
        searchPlaceholder="Search by order ID, member or package…"
        exportName="synk-orders"
        onRowClick={(row) => navigate({ to: "/orders/$orderId", params: { orderId: row.id } })}
      />
    </>
  );
}
