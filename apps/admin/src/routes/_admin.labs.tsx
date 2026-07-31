import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { FlaskConical, Star } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { labService } from "@/services";
import type { LabPartner } from "@/types";

export const Route = createFileRoute("/_admin/labs")({
  head: () => ({
    meta: [
      { title: "Lab partners — Synk Health Admin" },
      { name: "description", content: "Manage partner laboratories, coverage, ratings and pending results." },
      { property: "og:title", content: "Lab partners — Synk Health Admin" },
      { property: "og:description", content: "Partner laboratory network and performance." },
    ],
  }),
  component: LabsPage,
});

function LabsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["labs"], queryFn: labService.list });

  const columns: Column<LabPartner>[] = [
    { key: "name", header: "Laboratory", sortable: true },
    { key: "city", header: "City", sortable: true },
    { key: "contact", header: "Contact" },
    {
      key: "pendingResults",
      header: "Pending results",
      sortable: true,
      accessor: (row) => row.pendingResults,
      cell: (row) => <span className="tabular-nums">{row.pendingResults}</span>,
    },
    {
      key: "rating",
      header: "Rating",
      sortable: true,
      accessor: (row) => row.rating,
      cell: (row) => (
        <span className="inline-flex items-center gap-1 tabular-nums">
          <Star className="size-3.5 fill-warning text-warning" aria-hidden />
          {row.rating.toFixed(1)}
        </span>
      ),
    },
    { key: "status", header: "Status", sortable: true, cell: (row) => <StatusBadge status={row.status} /> },
    {
      key: "actions",
      header: "",
      cell: () => (
        <Button variant="ghost" size="sm">
          Manage
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Lab partners"
        description="Accredited laboratories fulfilling diagnostic orders nationwide."
        actions={<Button size="sm">Invite partner</Button>}
      />
      <DataTable
        emptyTitle="No lab partners yet"
        emptyDescription="Invite your first laboratory partner to start receiving and fulfilling diagnostic orders."
        emptyIcon={FlaskConical}
        data={data ?? []}
        columns={columns}
        rowId={(row) => row.id}
        isLoading={isLoading}
        searchPlaceholder="Search labs by name or city…"
        exportName="synk-lab-partners"
      />
    </>
  );
}
