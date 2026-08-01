import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Plus, UserCog } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { StatCard } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Modal } from "@sync-platform/ui";
import { AppForm } from "@/components/forms/AppForm";
import { TextField, SelectField, FieldRow } from "@/components/forms/fields";
import { Badge } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { Avatar, AvatarFallback } from "@sync-platform/ui";
import { staffService } from "@/services";
import { formatDate, initials } from "@/utils/format";
import type { StaffUser } from "@/types";

export const Route = createFileRoute("/_admin/users")({
  head: () => ({
    meta: [
      { title: "Users — Synk Health Admin" },
      { name: "description", content: "Internal admin and staff accounts with access to the admin portal." },
      { property: "og:title", content: "Users — Synk Health Admin" },
      { property: "og:description", content: "Manage internal staff access to Synk Health Admin." },
    ],
  }),
  component: UsersPage,
});

const roleVariant: Record<StaffUser["role"], "brand" | "secondary" | "outline"> = {
  admin: "brand",
  manager: "secondary",
  support: "outline",
};

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  role: z.string().min(1, "Select a role"),
});

type FormValues = z.input<typeof schema>;

function UsersPage() {
  const [open, setOpen] = useState(false);
  const { data, isLoading } = useQuery({ queryKey: ["staff"], queryFn: staffService.list });

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", role: "support" },
  });

  const rows = data ?? [];
  const active = rows.filter((s) => s.status === "active");
  const admins = rows.filter((s) => s.role === "admin");

  const columns: Column<StaffUser>[] = [
    {
      key: "name",
      header: "User",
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
    {
      key: "role",
      header: "Role",
      sortable: true,
      cell: (row) => (
        <Badge variant={roleVariant[row.role]} className="font-normal capitalize">
          {row.role}
        </Badge>
      ),
    },
    { key: "status", header: "Status", sortable: true, cell: (row) => <StatusBadge status={row.status} /> },
    { key: "lastActive", header: "Last active", sortable: true, cell: (row) => formatDate(row.lastActive) },
  ];

  const onSubmit = (values: FormValues) => {
    toast.success("Invitation sent", { description: `${values.email} invited as ${values.role}.` });
    setOpen(false);
    form.reset();
  };

  return (
    <>
      <PageHeader
        title="Users"
        description="Internal admin, manager and support staff with access to this portal."
        actions={
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus className="size-4" aria-hidden />
            Invite user
          </Button>
        }
      />

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:gap-4">
        <StatCard label="Staff accounts" value={rows.length} icon={UserCog} />
        <StatCard label="Active" value={active.length} />
        <StatCard label="Admins" value={admins.length} />
      </div>

      <DataTable
        emptyTitle="No staff accounts"
        emptyDescription="Invite teammates to give them access to the admin portal."
        emptyIcon={UserCog}
        data={rows}
        columns={columns}
        rowId={(row) => row.id}
        isLoading={isLoading}
        searchPlaceholder="Search staff by name or email…"
        exportName="synk-users"
      />

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Invite staff user"
        description="Send an invitation to join the Synk Health admin portal. Demo only — no email is actually sent."
      >
        <AppForm form={form} onSubmit={onSubmit} className="space-y-4">
          <FieldRow>
            <TextField control={form.control} name="name" label="Full name" placeholder="Kwame Boateng" />
            <TextField control={form.control} name="email" label="Email" type="email" placeholder="kwame@synk.gh" />
          </FieldRow>
          <SelectField
            control={form.control}
            name="role"
            label="Role"
            options={[
              { label: "Admin", value: "admin" },
              { label: "Manager", value: "manager" },
              { label: "Support", value: "support" },
            ]}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Send invite</Button>
          </div>
        </AppForm>
      </Modal>
    </>
  );
}
