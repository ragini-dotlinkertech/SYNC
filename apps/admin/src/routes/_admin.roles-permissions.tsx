import { createFileRoute } from "@tanstack/react-router";
import { Check, Minus, ShieldCheck } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { SectionCard } from "@sync-platform/ui";
import { Badge } from "@sync-platform/ui";
import { hasAccess } from "@sync-platform/permissions";
import { NAV_ITEMS } from "@/constants/navigation";

export const Route = createFileRoute("/_admin/roles-permissions")({
  head: () => ({
    meta: [
      { title: "Roles & permissions — Synk Health Admin" },
      { name: "description", content: "How admin, manager and support roles map to portal access." },
      { property: "og:title", content: "Roles & permissions — Synk Health Admin" },
      { property: "og:description", content: "The role model behind the Synk Health admin portal." },
    ],
  }),
  component: RolesPermissionsPage,
});

const ROLES = ["admin", "manager", "support"] as const;

const ROLE_SUMMARY: Record<(typeof ROLES)[number], { title: string; description: string }> = {
  admin: {
    title: "Admin",
    description: "Full access — catalogue, billing, staff management, integrations and system settings.",
  },
  manager: {
    title: "Manager",
    description: "Runs day-to-day operations: members, orders, billing and the catalogue, without staff or system administration.",
  },
  support: {
    title: "Support",
    description: "Front-line member support: tickets, disputes and read access to orders and members.",
  },
};

// Flatten NAV_ITEMS into rows of { label, roles } so this page reflects the
// exact same gating that drives the sidebar — no separate hand-maintained list.
function flattenNav() {
  const rows: { label: string; roles?: string[]; group?: string }[] = [];
  for (const entry of NAV_ITEMS) {
    if (entry.type === "link") {
      rows.push({ label: entry.label, roles: entry.roles });
    } else {
      for (const item of entry.items) {
        rows.push({ label: item.label, roles: item.roles ?? entry.roles, group: entry.label });
      }
    }
  }
  return rows;
}

function RolesPermissionsPage() {
  const rows = flattenNav();

  return (
    <>
      <PageHeader
        title="Roles & permissions"
        description="How platform roles map to sections of the admin portal."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {ROLES.map((role) => (
          <SectionCard key={role} title={ROLE_SUMMARY[role].title} padded={false}>
            <p className="px-5 py-4 text-sm text-muted-foreground">{ROLE_SUMMARY[role].description}</p>
          </SectionCard>
        ))}
      </div>

      <SectionCard
        title="Access matrix"
        description="Generated from the same role gating used by the sidebar — a checkmark means that role can see the section."
        padded={false}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/60 text-left">
                <th className="px-5 py-3 font-medium text-muted-foreground">Section</th>
                {ROLES.map((role) => (
                  <th key={role} className="px-5 py-3 text-center font-medium text-muted-foreground">
                    {ROLE_SUMMARY[role].title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {rows.map((row) => (
                <tr key={`${row.group ?? ""}-${row.label}`}>
                  <td className="px-5 py-3">
                    <p className="font-medium">{row.label}</p>
                    {row.group ? <p className="text-xs text-muted-foreground">{row.group}</p> : null}
                  </td>
                  {ROLES.map((role) => (
                    <td key={role} className="px-5 py-3 text-center">
                      {hasAccess(role, row.roles) ? (
                        <Check className="mx-auto size-4 text-success" aria-label="Allowed" />
                      ) : (
                        <Minus className="mx-auto size-4 text-muted-foreground/40" aria-label="No access" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard title="About this model" description="">
        <div className="flex items-start gap-3 text-sm text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
          <div>
            Roles are platform-wide (<Badge variant="secondary" className="font-normal">admin</Badge>{" "}
            <Badge variant="secondary" className="font-normal">manager</Badge>{" "}
            <Badge variant="secondary" className="font-normal">support</Badge>) and enforced per nav item and
            route via <code className="rounded bg-muted px-1.5 py-0.5 text-xs">hasAccess()</code> from{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">@sync-platform/permissions</code>. Sections
            with no role restriction are visible to every signed-in staff member.
          </div>
        </div>
      </SectionCard>
    </>
  );
}
