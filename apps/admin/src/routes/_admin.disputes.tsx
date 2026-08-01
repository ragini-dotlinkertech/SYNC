import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Scale } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { StatCard } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Badge } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { Modal } from "@sync-platform/ui";
import { KeyValueList } from "@sync-platform/ui";
import { disputeService } from "@/services";
import { formatDate } from "@/utils/format";
import type { Dispute } from "@/types";

export const Route = createFileRoute("/_admin/disputes")({
  head: () => ({
    meta: [
      { title: "Disputes — Synk Health Admin" },
      { name: "description", content: "Billing and service disputes raised by members." },
      { property: "og:title", content: "Disputes — Synk Health Admin" },
      { property: "og:description", content: "Track and resolve member disputes." },
    ],
  }),
  component: DisputesPage,
});

const categoryVariant: Record<Dispute["category"], "secondary" | "outline" | "brand" | "destructive"> = {
  Billing: "destructive",
  Service: "outline",
  Results: "secondary",
  Refund: "brand",
};

function DisputesPage() {
  const { data, isLoading } = useQuery({ queryKey: ["disputes"], queryFn: disputeService.list });
  const [active, setActive] = useState<Dispute | null>(null);
  const [overrides, setOverrides] = useState<Record<string, Dispute["status"]>>({});

  const rows = (data ?? []).map((d) => ({ ...d, status: overrides[d.id] ?? d.status }));
  const open = rows.filter((d) => d.status === "open" || d.status === "escalated");
  const resolved = rows.filter((d) => d.status === "resolved");

  const resolve = (row: Dispute) => {
    setOverrides((prev) => ({ ...prev, [row.id]: "resolved" }));
    toast.success("Dispute resolved", { description: `${row.id} · ${row.memberName}` });
    setActive(null);
  };

  const columns: Column<Dispute>[] = [
    { key: "id", header: "Dispute", sortable: true },
    { key: "memberName", header: "Member", sortable: true },
    { key: "orderId", header: "Order", sortable: true },
    {
      key: "category",
      header: "Category",
      sortable: true,
      cell: (row) => (
        <Badge variant={categoryVariant[row.category]} className="font-normal">
          {row.category}
        </Badge>
      ),
    },
    { key: "status", header: "Status", sortable: true, cell: (row) => <StatusBadge status={row.status} /> },
    { key: "raisedAt", header: "Raised", sortable: true, cell: (row) => formatDate(row.raisedAt) },
  ];

  return (
    <>
      <PageHeader title="Disputes" description="Billing and service disputes raised by members." />

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:gap-4">
        <StatCard label="Open disputes" value={open.length} icon={Scale} />
        <StatCard label="Resolved" value={resolved.length} />
        <StatCard label="Total this month" value={rows.length} />
      </div>

      <DataTable
        emptyTitle="No disputes"
        emptyDescription="Billing and service disputes raised by members will appear here."
        emptyIcon={Scale}
        data={rows}
        columns={columns}
        rowId={(row) => row.id}
        isLoading={isLoading}
        searchPlaceholder="Search disputes by member or order…"
        exportName="synk-disputes"
        onRowClick={setActive}
      />

      <Modal
        open={active !== null}
        onOpenChange={(next) => !next && setActive(null)}
        title={active?.id ?? ""}
        description={active ? `${active.memberName} · ${active.orderId}` : undefined}
      >
        {active ? (
          <div className="space-y-5">
            <KeyValueList
              columns={2}
              items={[
                { label: "Category", value: active.category },
                { label: "Status", value: <StatusBadge status={active.status} /> },
                { label: "Order", value: active.orderId },
                { label: "Raised", value: formatDate(active.raisedAt) },
              ]}
            />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setActive(null)}>
                Close
              </Button>
              {active.status !== "resolved" ? (
                <Button onClick={() => resolve(active)}>Mark resolved</Button>
              ) : null}
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
