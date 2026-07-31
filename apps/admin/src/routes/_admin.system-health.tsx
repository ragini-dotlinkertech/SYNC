import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Activity, Clock, ServerCog, ShieldCheck } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { StatCard } from "@sync-platform/ui";
import { SectionCard } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { ChartCard } from "@/components/charts/ChartCard";
import { TrendAreaChart, CHART_COLORS } from "@/components/charts/Charts";
import { Progress } from "@sync-platform/ui";
import { Skeleton } from "@sync-platform/ui";
import { dashboardService } from "@/services";
import { RequireRole } from "@/components/common/RequireRole";

export const Route = createFileRoute("/_admin/system-health")({
  head: () => ({
    meta: [
      { title: "System health — Synk Health Admin" },
      { name: "description", content: "Live status of platform services, uptime and latency." },
      { property: "og:title", content: "System health — Synk Health Admin" },
      { property: "og:description", content: "Service uptime, latency and incident monitoring." },
    ],
  }),
  component: SystemHealthPage,
});

const LATENCY_SERIES = [
  { month: "02:00", latency: 148 },
  { month: "06:00", latency: 162 },
  { month: "10:00", latency: 205 },
  { month: "14:00", latency: 233 },
  { month: "18:00", latency: 189 },
  { month: "22:00", latency: 154 },
];

const INCIDENTS = [
  { title: "Mobile money callbacks delayed", window: "24 Jul, 14:10 – 15:02 GMT", state: "resolved" },
  { title: "Lab results sync backlog", window: "11 Jul, 08:20 – 09:05 GMT", state: "resolved" },
];

function SystemHealthPage() {
  const { data: services, isLoading } = useQuery({
    queryKey: ["systemHealth"],
    queryFn: dashboardService.systemHealth,
  });

  return (
    <RequireRole roles={["admin"]}>
      <PageHeader
        title="System health"
        description="Real-time availability across Synk Health infrastructure."
      />

      <div className="grid grid-cols-4 gap-1.5 sm:gap-3 lg:gap-4">
        <StatCard label="Overall uptime (30d)" value="99.94%" icon={ShieldCheck} />
        <StatCard label="Avg. API latency" value="182 ms" delta={-4.2} icon={Activity} />
        <StatCard label="Background jobs" value="1,284" hint="Processed today" icon={ServerCog} />
        <StatCard label="Open incidents" value="0" hint="All systems nominal" icon={Clock} />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_380px]">
        <ChartCard title="API latency" description="Rolling 24-hour p95 response time (ms)">
          <TrendAreaChart
            data={LATENCY_SERIES}
            xKey="month"
            yKeys={[{ key: "latency", color: CHART_COLORS[1], label: "Latency" }]}
          />
        </ChartCard>

        <SectionCard title="Services" padded={false}>
          {isLoading ? (
            <div className="space-y-3 p-5">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {(services ?? []).map((service) => (
                <li key={service.name} className="px-5 py-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium">{service.name}</p>
                    <StatusBadge status={service.status} />
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <Progress value={parseFloat(service.uptime)} className="h-1.5" />
                    <span className="text-xs tabular-nums text-muted-foreground">{service.uptime}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>
      </div>

      <SectionCard title="Recent incidents" padded={false}>
        <ul className="divide-y divide-border">
          {INCIDENTS.map((incident) => (
            <li key={incident.title} className="flex items-center justify-between gap-4 px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{incident.title}</p>
                <p className="text-xs text-muted-foreground">{incident.window}</p>
              </div>
              <StatusBadge status={incident.state} />
            </li>
          ))}
        </ul>
      </SectionCard>
    </RequireRole>
  );
}
