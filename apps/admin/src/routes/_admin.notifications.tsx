import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Bell, Plus } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { StatCard } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Modal } from "@sync-platform/ui";
import { AppForm } from "@/components/forms/AppForm";
import { TextField, TextAreaField, SelectField, FieldRow } from "@/components/forms/fields";
import { Badge } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { notificationService } from "@/services";
import { formatDate } from "@/utils/format";
import type { AdminNotification } from "@/types";

export const Route = createFileRoute("/_admin/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — Synk Health Admin" },
      { name: "description", content: "Compose and review admin announcements sent to members and partners." },
      { property: "og:title", content: "Notifications — Synk Health Admin" },
      { property: "og:description", content: "Notification and announcement history." },
    ],
  }),
  component: NotificationsPage,
});

const schema = z.object({
  title: z.string().min(3, "Give the notification a title"),
  body: z.string().min(10, "Write a short message body"),
  audience: z.string().min(1, "Select an audience"),
  channel: z.string().min(1, "Select a channel"),
});

type FormValues = z.input<typeof schema>;

function NotificationsPage() {
  const [open, setOpen] = useState(false);
  const { data, isLoading } = useQuery({ queryKey: ["notifications"], queryFn: notificationService.list });

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { title: "", body: "", audience: "All members", channel: "Push" },
  });

  const rows = data ?? [];
  const sent = rows.filter((n) => n.status === "sent");
  const scheduled = rows.filter((n) => n.status === "scheduled");

  const columns: Column<AdminNotification>[] = [
    { key: "title", header: "Notification", sortable: true },
    { key: "audience", header: "Audience", sortable: true },
    {
      key: "channel",
      header: "Channel",
      sortable: true,
      cell: (row) => (
        <Badge variant="secondary" className="font-normal">
          {row.channel}
        </Badge>
      ),
    },
    { key: "status", header: "Status", sortable: true, cell: (row) => <StatusBadge status={row.status} /> },
    { key: "sentAt", header: "Date", sortable: true, cell: (row) => formatDate(row.sentAt) },
  ];

  const onSubmit = (values: FormValues) => {
    toast.success("Notification queued", { description: `${values.title} → ${values.audience}` });
    setOpen(false);
    form.reset();
  };

  return (
    <>
      <PageHeader
        title="Notifications"
        description="Announcements and alerts sent to members, lab partners and the internal team."
        actions={
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus className="size-4" aria-hidden />
            Compose notification
          </Button>
        }
      />

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:gap-4">
        <StatCard label="Sent" value={sent.length} icon={Bell} />
        <StatCard label="Scheduled" value={scheduled.length} />
        <StatCard label="Total" value={rows.length} />
      </div>

      <DataTable
        emptyTitle="No notifications yet"
        emptyDescription="Announcements sent to members and partners will appear here."
        emptyIcon={Bell}
        data={rows}
        columns={columns}
        rowId={(row) => row.id}
        isLoading={isLoading}
        searchPlaceholder="Search notifications by title…"
        exportName="synk-notifications"
      />

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Compose notification"
        description="Send an announcement to members, lab partners or the internal team. Demo only — no message is actually delivered."
      >
        <AppForm form={form} onSubmit={onSubmit} className="space-y-4">
          <TextField control={form.control} name="title" label="Title" placeholder="Scheduled maintenance tonight" />
          <TextAreaField
            control={form.control}
            name="body"
            label="Message"
            placeholder="Write the notification body…"
          />
          <FieldRow>
            <SelectField
              control={form.control}
              name="audience"
              label="Audience"
              options={[
                { label: "All members", value: "All members" },
                { label: "Premium members", value: "Premium members" },
                { label: "Lab partners", value: "Lab partners" },
                { label: "Internal team", value: "Internal team" },
              ]}
            />
            <SelectField
              control={form.control}
              name="channel"
              label="Channel"
              options={[
                { label: "Push", value: "Push" },
                { label: "Email", value: "Email" },
                { label: "SMS", value: "SMS" },
              ]}
            />
          </FieldRow>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Send notification</Button>
          </div>
        </AppForm>
      </Modal>
    </>
  );
}
