import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@sync-platform/ui";
import { StatCard } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@sync-platform/ui";
import { paymentService } from "@/services";
import { formatCurrency, formatDate } from "@/utils/format";
import type { Payment } from "@/types";
import { CircleDollarSign, RotateCcw, TriangleAlert } from "lucide-react";

export const Route = createFileRoute("/_admin/payments")({
  head: () => ({
    meta: [
      { title: "Payments — Synk Health Admin" },
      { name: "description", content: "Reconcile mobile money, card and bank settlements and refunds." },
      { property: "og:title", content: "Payments — Synk Health Admin" },
      { property: "og:description", content: "Settlement, failure and refund reconciliation." },
    ],
  }),
  component: PaymentsPage,
});

const columns: Column<Payment>[] = [
  { key: "id", header: "Payment", sortable: true },
  { key: "orderId", header: "Order", sortable: true },
  { key: "memberName", header: "Member", sortable: true },
  { key: "method", header: "Method", sortable: true },
  { key: "reference", header: "Reference" },
  {
    key: "amount",
    header: "Amount",
    sortable: true,
    accessor: (row) => row.amount,
    cell: (row) => <span className="tabular-nums">{formatCurrency(row.amount)}</span>,
  },
  { key: "status", header: "Status", sortable: true, cell: (row) => <StatusBadge status={row.status} /> },
  { key: "createdAt", header: "Date", sortable: true, cell: (row) => formatDate(row.createdAt) },
];

function PaymentsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["payments"], queryFn: paymentService.list });
  const rows = data ?? [];

  const settled = rows.filter((p) => p.status === "paid");
  const failed = rows.filter((p) => p.status === "failed");
  const refunded = rows.filter((p) => p.status === "refunded");
  const sum = (list: Payment[]) => list.reduce((t, p) => t + p.amount, 0);

  return (
    <>
      <PageHeader title="Payments" description="Settlements, failures and refunds across all channels." />

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:gap-4">
        <StatCard
          label="Settled volume"
          value={formatCurrency(sum(settled))}
          hint={`${settled.length} successful payments`}
          icon={CircleDollarSign}
        />
        <StatCard
          label="Failed"
          value={formatCurrency(sum(failed))}
          hint={`${failed.length} payments need retry`}
          icon={TriangleAlert}
        />
        <StatCard
          label="Refunded"
          value={formatCurrency(sum(refunded))}
          hint={`${refunded.length} refunds processed`}
          icon={RotateCcw}
        />
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All payments</TabsTrigger>
          <TabsTrigger value="failed">Failed</TabsTrigger>
          <TabsTrigger value="refunds">Refunds</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-4">
          <DataTable
            data={rows}
            columns={columns}
            rowId={(row) => row.id}
            isLoading={isLoading}
            searchPlaceholder="Search by reference, member or order…"
            exportName="synk-payments"
          />
        </TabsContent>
        <TabsContent value="failed" className="mt-4">
          <DataTable
            data={failed}
            columns={columns}
            rowId={(row) => row.id}
            isLoading={isLoading}
            emptyTitle="No failed payments"
            emptyDescription="Every transaction in this period settled successfully — nothing needs your attention."
            exportName="synk-failed-payments"
          />
        </TabsContent>
        <TabsContent value="refunds" className="mt-4">
          <DataTable
            data={refunded}
            columns={columns}
            rowId={(row) => row.id}
            isLoading={isLoading}
            emptyTitle="No refunds issued"
            emptyDescription="Refunds you approve will be listed here with the original transaction reference."
            exportName="synk-refunds"
          />
        </TabsContent>
      </Tabs>
    </>
  );
}
