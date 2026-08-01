import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Mail, Plug, Send, Smartphone, HardDrive, LineChart } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { Badge } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { Skeleton } from "@sync-platform/ui";
import { integrationService } from "@/services";
import type { Integration } from "@/types";

export const Route = createFileRoute("/_admin/integrations")({
  head: () => ({
    meta: [
      { title: "Integrations — Synk Health Admin" },
      { name: "description", content: "Third-party mobile money, messaging and infrastructure integrations." },
      { property: "og:title", content: "Integrations — Synk Health Admin" },
      { property: "og:description", content: "Demo integration placeholders for the Synk Health platform." },
    ],
  }),
  component: IntegrationsPage,
});

const CATEGORY_ICON: Record<Integration["category"], LucideIcon> = {
  "Mobile Money": Smartphone,
  SMS: Send,
  Email: Mail,
  Storage: HardDrive,
  Analytics: LineChart,
};

function IntegrationsPage() {
  const { data, isLoading } = useQuery({ queryKey: ["integrations"], queryFn: integrationService.list });
  const rows = data ?? [];

  return (
    <>
      <PageHeader
        title="Integrations"
        description="Third-party providers that power payments, messaging and storage. Shown for demo purposes — nothing here is connected to a live provider."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {isLoading
          ? Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-40 rounded-2xl" />)
          : rows.map((integration) => {
              const Icon = CATEGORY_ICON[integration.category] ?? Plug;
              return (
                <div key={integration.id} className="surface animate-rise p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <Icon className="size-5" aria-hidden />
                    </div>
                    <Badge variant={integration.status === "demo" ? "warning" : "outline"} className="font-normal">
                      {integration.status === "demo" ? "Demo" : "Not connected"}
                    </Badge>
                  </div>
                  <h3 className="card-title mt-4">{integration.name}</h3>
                  <p className="caption mt-0.5">{integration.category}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{integration.description}</p>
                  <Button variant="outline" size="sm" className="mt-4 w-full" disabled>
                    {integration.status === "demo" ? "Configure (demo)" : "Connect"}
                  </Button>
                </div>
              );
            })}
      </div>
    </>
  );
}
