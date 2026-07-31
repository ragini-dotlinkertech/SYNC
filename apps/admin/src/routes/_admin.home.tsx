import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, CreditCard, Receipt, Users, Wallet } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { StatCard } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { ChartCard } from "@/components/charts/ChartCard";
import {
  CHART_COLORS,
  CategoryBarChart,
  DonutChart,
  TrendAreaChart,
  TrendLineChart,
} from "@/components/charts/Charts";
import { Button } from "@sync-platform/ui";
import { Skeleton } from "@sync-platform/ui";
import { dashboardService, orderService } from "@/services";
import { formatCurrency, formatDate } from "@/utils/format";

export const Route = createFileRoute("/_admin/home")({
  head: () => ({
    meta: [
      { title: "Dashboard — Synk Health Admin" },
      {
        name: "description",
        content:
          "Operational overview of members, diagnostics orders, revenue and system health for Synk Health.",
      },
      { property: "og:title", content: "Dashboard — Synk Health Admin" },
      {
        property: "og:description",
        content: "Members, orders, revenue and system health at a glance.",
      },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  const revenue = useQuery({ queryKey: ["revenue"], queryFn: dashboardService.revenue });
  const growth = useQuery({ queryKey: ["growth"], queryFn: dashboardService.memberGrowth });
  const statuses = useQuery({ queryKey: ["order-status"], queryFn: dashboardService.orderStatus });
  const activity = useQuery({ queryKey: ["activity"], queryFn: dashboardService.activity });
  const health = useQuery({ queryKey: ["health"], queryFn: dashboardService.systemHealth });
  const recentOrders = useQuery({ queryKey: ["recent-orders"], queryFn: orderService.recent });

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Platform performance across members, diagnostics and revenue."
        actions={
          <Button asChild variant="outline" size="sm">
            <Link to="/reports">
              View reports
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-4 gap-1.5 sm:gap-3 lg:gap-5">
        <StatCard index={0} label="Total members" value="3,126" delta={12.4} hint="Growing steadily" icon={Users} />
        <StatCard index={1} label="Revenue (MTD)" value="GHS 81,250" delta={8.6} hint="vs last month" icon={Wallet} />
        <StatCard index={2} label="Diagnostic orders" value="1,842" delta={5.1} hint="vs last month" icon={Receipt} />
        <StatCard index={3} label="Active subscriptions" value="1,204" delta={-2.3} hint="Slight churn" icon={CreditCard} />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <ChartCard
          title="Revenue summary"
          description="Diagnostics and subscription revenue (GHS)"
          className="xl:col-span-2"
        >
          {revenue.isLoading ? (
            <Skeleton className="size-full" />
          ) : (
            <TrendAreaChart
              data={revenue.data ?? []}
              xKey="month"
              yKeys={[
                { key: "revenue", color: "var(--color-chart-1)" },
                { key: "subscriptions", color: "var(--color-chart-2)" },
              ]}
            />
          )}
        </ChartCard>

        <ChartCard title="Order status" description="Distribution this quarter">
          {statuses.isLoading ? (
            <Skeleton className="size-full" />
          ) : (
            <DonutChart data={statuses.data ?? []} colors={CHART_COLORS} />
          )}
        </ChartCard>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard title="Member growth" description="Cumulative enrolled members">
          {growth.isLoading ? (
            <Skeleton className="size-full" />
          ) : (
            <TrendLineChart
              data={growth.data ?? []}
              xKey="month"
              yKeys={[{ key: "members", color: "var(--color-chart-1)" }]}
            />
          )}
        </ChartCard>
        <ChartCard title="Subscription revenue" description="Monthly recurring revenue (GHS)">
          {revenue.isLoading ? (
            <Skeleton className="size-full" />
          ) : (
            <CategoryBarChart
              data={revenue.data ?? []}
              xKey="month"
              yKeys={[{ key: "subscriptions", color: "var(--color-chart-2)" }]}
            />
          )}
        </ChartCard>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <section className="surface animate-rise xl:col-span-2">
          <header className="flex items-center justify-between border-b border-border/60 px-5 py-4">
            <h2 className="card-title">Recent orders</h2>
            <Button asChild variant="ghost" size="sm">
              <Link to="/orders">View all</Link>
            </Button>
          </header>
          <ul className="divide-y divide-border/50">
            {(recentOrders.data ?? []).map((order) => (
              <li key={order.id} className="flex items-center gap-4 px-5 py-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{order.memberName}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {order.packageName} · {formatDate(order.createdAt)}
                  </p>
                </div>
                <span className="hidden text-sm tabular-nums sm:block">
                  {formatCurrency(order.amount)}
                </span>
                <StatusBadge status={order.status} />
              </li>
            ))}
          </ul>
        </section>

        <div className="space-y-4">
          <section className="surface animate-rise">
            <header className="border-b border-border/60 px-5 py-4">
              <h2 className="card-title">System health</h2>
            </header>
            <ul className="divide-y divide-border/50">
              {(health.data ?? []).map((service) => (
                <li key={service.name} className="flex items-center justify-between px-5 py-3">
                  <div>
                    <p className="text-sm font-medium">{service.name}</p>
                    <p className="text-xs text-muted-foreground">Uptime {service.uptime}</p>
                  </div>
                  <StatusBadge status={service.status} />
                </li>
              ))}
            </ul>
          </section>

          <section className="surface animate-rise">
            <header className="border-b border-border/60 px-5 py-4">
              <h2 className="card-title">Recent activity</h2>
            </header>
            <ul className="divide-y divide-border/50">
              {(activity.data ?? []).map((item) => (
                <li key={item.id} className="px-5 py-3">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{item.time}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  );
}
