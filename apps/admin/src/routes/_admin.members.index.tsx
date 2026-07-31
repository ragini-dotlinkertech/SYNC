import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { UserPlus } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { Avatar, AvatarFallback } from "@sync-platform/ui";
import { memberService } from "@/services";
import { formatDate, initials } from "@/utils/format";
import type { Member } from "@/types";

export const Route = createFileRoute("/_admin/members/")({
  head: () => ({
    meta: [
      { title: "Members — Synk Health Admin" },
      { name: "description", content: "Browse, filter and manage Synk Health member records." },
      { property: "og:title", content: "Members — Synk Health Admin" },
      { property: "og:description", content: "Manage member records, plans and health passports." },
    ],
  }),
  component: MembersPage,
});

function MembersPage() {
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({ queryKey: ["members"], queryFn: memberService.list });

  const columns: Column<Member>[] = [
    {
      key: "name",
      header: "Member",
      sortable: true,
      cell: (row) => (
        <div className="flex items-center gap-3">
          <Avatar className="size-8">
            <AvatarFallback className="bg-primary-soft text-[11px] font-medium text-primary">
              {initials(row.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{row.name}</p>
            <p className="truncate text-xs text-muted-foreground">{row.email}</p>
          </div>
        </div>
      ),
    },
    { key: "id", header: "Member ID", sortable: true },
    { key: "region", header: "Region", sortable: true },
    { key: "plan", header: "Plan", sortable: true },
    { key: "status", header: "Status", sortable: true, cell: (row) => <StatusBadge status={row.status} /> },
    { key: "joinedAt", header: "Joined", sortable: true, cell: (row) => formatDate(row.joinedAt) },
    {
      key: "actions",
      header: "",
      cell: (row) => (
        <Button asChild variant="ghost" size="sm">
          <Link to="/members/$memberId" params={{ memberId: row.id }}>
            View
          </Link>
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Members"
        description="All enrolled members and their health passport status."
        actions={
          <Button size="sm">
            <UserPlus className="size-4" aria-hidden />
            Add member
          </Button>
        }
      />
      <DataTable
        emptyTitle="No members yet"
        emptyDescription="Members appear here once they enrol through the Synk Health app or are added by your team."
        emptyIcon={UserPlus}
        data={data ?? []}
        columns={columns}
        rowId={(row) => row.id}
        isLoading={isLoading}
        searchPlaceholder="Search members by name, email or region…"
        exportName="synk-members"
        onRowClick={(row) => navigate({ to: "/members/$memberId", params: { memberId: row.id } })}
      />
    </>
  );
}
