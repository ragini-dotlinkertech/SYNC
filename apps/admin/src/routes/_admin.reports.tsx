import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Download } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { ChartCard } from "@/components/charts/ChartCard";
import {
  CategoryBarChart,
  DonutChart,
  TrendAreaChart,
  TrendLineChart,
  CHART_COLORS,
} from "@/components/charts/Charts";
import { StatCard } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@sync-platform/ui";
import { dashboardService, memberService, orderService } from "@/services";
import { formatCurrency } from "@/utils/format";

export const Route = createFileRoute("/_admin/reports")({
  head: () => ({
    meta: [
      { title: "Reports & analytics — Synk Health Admin" },
      { name: "description", content: "Revenue, membership growth and diagnostics performance analytics." },
      { property: "og:title", content: "Reports & analytics — Synk Health Admin" },
      { property: "og:description", content: "Operational and financial insight for Synk Health." },
    ],
  }),
  component: ReportsPage,
});

function ReportsPage() {
  const { data: revenue } = useQuery({ queryKey: ["revenue"], queryFn: dashboardService.revenue });
  const { data: growth } = useQuery({ queryKey: ["growth"], queryFn: dashboardService.memberGrowth });
  const { data: statusMix } = useQuery({ queryKey: ["orderStatus"], queryFn: dashboardService.orderStatus });
  const { data: members } = useQuery({ queryKey: ["members"], queryFn: memberService.list });
  const { data: orders } = useQuery({ queryKey: ["orders"], queryFn: orderService.list });

  const totalRevenue = (orders ?? []).reduce((t, o) => t + o.amount, 0);
  const regionMix = Object.entries(
    (members ?? []).reduce<Record<string, number>>((acc, m) => {
      acc[m.region] = (acc[m.region] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([name, value]) => ({ name, value }));

  return (
    <>
      <PageHeader
        title="Reports & analytics"
        description="Financial and operational performance across the platform."
        actions={
          <Button variant="outline" size="sm">
            <Download className="size-4" aria-hidden />
            Export report
          </Button>
        }
      />

      <div className="grid grid-cols-4 gap-1.5 sm:gap-3 lg:gap-4">
        <StatCard label="Gross revenue" value={formatCurrency(totalRevenue)} delta={12.4} />
        <StatCard label="Members" value={(members ?? []).length} delta={8.1} />
        <StatCard label="Orders" value={(orders ?? []).length} delta={5.6} />
        <StatCard
          label="Avg. order value"
          value={formatCurrency(totalRevenue / Math.max((orders ?? []).length, 1))}
          delta={-1.8}
        />
      </div>

      <Tabs defaultValue="revenue">
        <TabsList>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="members">Membership</TabsTrigger>
          <TabsTrigger value="operations">Operations</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="mt-4 grid gap-4 xl:grid-cols-2">
          <ChartCard title="Revenue trend" description="Monthly gross revenue">
            <TrendAreaChart data={revenue ?? []} xKey="month" yKeys={[{ key: "revenue", color: CHART_COLORS[0], label: "Revenue" }]} />
          </ChartCard>
          <ChartCard title="Revenue by month" description="Comparative monthly totals">
            <CategoryBarChart data={revenue ?? []} xKey="month" yKeys={[{ key: "revenue", color: CHART_COLORS[0], label: "Revenue" }]} />
          </ChartCard>
        </TabsContent>

        <TabsContent value="members" className="mt-4 grid gap-4 xl:grid-cols-2">
          <ChartCard title="Member growth" description="Cumulative enrolled members">
            <TrendLineChart data={growth ?? []} xKey="month" yKeys={[{ key: "members", color: CHART_COLORS[1], label: "Members" }]} />
          </ChartCard>
          <ChartCard title="Members by region" description="Geographic distribution">
            <DonutChart data={regionMix} />
          </ChartCard>
        </TabsContent>

        <TabsContent value="operations" className="mt-4 grid gap-4 xl:grid-cols-2">
          <ChartCard title="Order status mix" description="Current fulfilment distribution">
            <DonutChart data={statusMix ?? []} />
          </ChartCard>
          <ChartCard title="Orders per month" description="Diagnostic order volume">
            <CategoryBarChart data={growth ?? []} xKey="month" yKeys={[{ key: "members", color: CHART_COLORS[1], label: "Members" }]} />
          </ChartCard>
        </TabsContent>
      </Tabs>
    </>
  );
}
