import { ScrollText } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Badge } from "@sync-platform/ui";
import { auditService } from "@/services";
import { formatDate } from "@/utils/format";
import type { AuditLog } from "@/types";

export const Route = createFileRoute("/_admin/audit-logs")({
  head: () => ({
    meta: [
      { title: "Audit logs — Synk Health Admin" },
      { name: "description", content: "Immutable record of administrator actions across the platform." },
      { property: "og:title", content: "Audit logs — Synk Health Admin" },
      { property: "og:description", content: "Compliance-grade activity trail." },
    ],
  }),
  component: AuditLogsPage,
});

const severityVariant: Record<AuditLog["severity"], "secondary" | "outline" | "destructive"> = {
  info: "secondary",
  warning: "outline",
  critical: "destructive",
};

const columns: Column<AuditLog>[] = [
  { key: "createdAt", header: "Timestamp", sortable: true, cell: (row) => formatDate(row.createdAt) },
  { key: "actor", header: "Actor", sortable: true },
  { key: "action", header: "Action", sortable: true },
  { key: "entity", header: "Entity", sortable: true },
  { key: "ip", header: "IP address" },
  {
    key: "severity",
    header: "Severity",
    sortable: true,
    cell: (row) => (
      <Badge variant={severityVariant[row.severity]} className="font-normal capitalize">
        {row.severity}
      </Badge>
    ),
  },
];

function AuditLogsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["audit"], queryFn: auditService.list });

  return (
    <>
      <PageHeader
        title="Audit logs"
        description="Every privileged action is recorded for compliance review."
      />
      <DataTable
        emptyTitle="No activity recorded"
        emptyDescription="Every administrative action is logged here for compliance review as your team starts working."
        emptyIcon={ScrollText}
        data={data ?? []}
        columns={columns}
        rowId={(row) => row.id}
        isLoading={isLoading}
        selectable={false}
        searchPlaceholder="Search by actor, action or entity…"
        exportName="synk-audit-logs"
      />
    </>
  );
}
