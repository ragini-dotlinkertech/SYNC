import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@sync-platform/ui";
import { StatCard } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Modal } from "@sync-platform/ui";
import { KeyValueList } from "@sync-platform/ui";
import { Badge } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { Textarea } from "@sync-platform/ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@sync-platform/ui";
import { supportService } from "@/services";
import { formatDate } from "@/utils/format";
import type { Ticket } from "@/types";
import { LifeBuoy, MessageSquare, Timer } from "lucide-react";

export const Route = createFileRoute("/_admin/support")({
  head: () => ({
    meta: [
      { title: "Support inbox — Synk Health Admin" },
      { name: "description", content: "Member support tickets, billing disputes and response times." },
      { property: "og:title", content: "Support inbox — Synk Health Admin" },
      { property: "og:description", content: "Resolve member issues and billing disputes." },
    ],
  }),
  component: SupportPage,
});

const priorityVariant: Record<Ticket["priority"], "secondary" | "outline" | "destructive"> = {
  low: "secondary",
  medium: "outline",
  high: "destructive",
};

function SupportPage() {
  const [active, setActive] = useState<Ticket | null>(null);
  const [reply, setReply] = useState("");
  const { data, isLoading } = useQuery({ queryKey: ["tickets"], queryFn: supportService.tickets });
  const rows = data ?? [];
  const disputes = rows.filter((t) => t.category === "Billing");
  const open = rows.filter((t) => t.status === "open");

  const columns: Column<Ticket>[] = [
    { key: "id", header: "Ticket", sortable: true },
    { key: "subject", header: "Subject", sortable: true },
    { key: "memberName", header: "Member", sortable: true },
    { key: "category", header: "Category", sortable: true },
    {
      key: "priority",
      header: "Priority",
      sortable: true,
      cell: (row) => (
        <Badge variant={priorityVariant[row.priority]} className="font-normal capitalize">
          {row.priority}
        </Badge>
      ),
    },
    { key: "status", header: "Status", sortable: true, cell: (row) => <StatusBadge status={row.status} /> },
    { key: "updatedAt", header: "Updated", sortable: true, cell: (row) => formatDate(row.updatedAt) },
  ];

  const sendReply = () => {
    toast.success("Reply sent", { description: `${active?.id} updated.` });
    setActive(null);
    setReply("");
  };

  return (
    <>
      <PageHeader
        title="Support inbox"
        description="Member questions, escalations and billing disputes."
      />

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:gap-4">
        <StatCard label="Open tickets" value={open.length} icon={LifeBuoy} />
        <StatCard label="Billing disputes" value={disputes.length} icon={MessageSquare} />
        <StatCard label="Median first response" value="42 min" delta={-9.3} icon={Timer} />
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All tickets</TabsTrigger>
          <TabsTrigger value="open">Open</TabsTrigger>
          <TabsTrigger value="disputes">Disputes</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-4">
          <DataTable
            data={rows}
            columns={columns}
            rowId={(row) => row.id}
            isLoading={isLoading}
            searchPlaceholder="Search tickets by subject or member…"
            exportName="synk-tickets"
            onRowClick={setActive}
          />
        </TabsContent>
        <TabsContent value="open" className="mt-4">
          <DataTable
            data={open}
            columns={columns}
            rowId={(row) => row.id}
            isLoading={isLoading}
            emptyTitle="Inbox zero"
            emptyDescription="No open tickets right now. New member requests will land here automatically."
            onRowClick={setActive}
          />
        </TabsContent>
        <TabsContent value="disputes" className="mt-4">
          <DataTable
            data={disputes}
            columns={columns}
            rowId={(row) => row.id}
            isLoading={isLoading}
            emptyTitle="No billing disputes"
            emptyDescription="Payment disputes raised by members will surface here for finance review."
            onRowClick={setActive}
          />
        </TabsContent>
      </Tabs>

      <Modal
        open={active !== null}
        onOpenChange={(next) => !next && setActive(null)}
        title={active?.subject ?? ""}
        description={active ? `${active.id} · ${active.memberName}` : undefined}
      >
        {active ? (
          <div className="space-y-5">
            <KeyValueList
              columns={2}
              items={[
                { label: "Category", value: active.category },
                { label: "Priority", value: <span className="capitalize">{active.priority}</span> },
                { label: "Status", value: <StatusBadge status={active.status} /> },
                { label: "Last update", value: formatDate(active.updatedAt) },
              ]}
            />
            <div className="space-y-2">
              <label htmlFor="reply" className="text-sm font-medium">
                Reply to member
              </label>
              <Textarea
                id="reply"
                rows={4}
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Write a response…"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setActive(null)}>
                Close
              </Button>
              <Button onClick={sendReply} disabled={reply.trim().length === 0}>
                Send reply
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
