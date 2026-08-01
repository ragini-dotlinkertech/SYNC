import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { Boxes, FlaskConical, Smartphone, Star } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { StatCard } from "@sync-platform/ui";
import { Skeleton } from "@sync-platform/ui";
import { ChartCard } from "@/components/charts/ChartCard";
import { CategoryBarChart, DonutChart, CHART_COLORS } from "@/components/charts/Charts";
import { orderService, paymentService, labService, memberService } from "@/services";

export const Route = createFileRoute("/_admin/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — Synk Health Admin" },
      { name: "description", content: "Catalogue popularity, payment mix and lab partner performance." },
      { property: "og:title", content: "Analytics — Synk Health Admin" },
      { property: "og:description", content: "Deeper operational analytics beyond the standard reports." },
    ],
  }),
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const orders = useQuery({ queryKey: ["orders"], queryFn: orderService.list });
  const payments = useQuery({ queryKey: ["payments"], queryFn: paymentService.list });
  const labs = useQuery({ queryKey: ["labs"], queryFn: labService.list });
  const members = useQuery({ queryKey: ["members"], queryFn: memberService.list });

  const isLoading = orders.isLoading || payments.isLoading || labs.isLoading || members.isLoading;

  const packagePopularity = useMemo(() => {
    const counts = (orders.data ?? []).reduce<Record<string, number>>((acc, o) => {
      acc[o.packageName] = (acc[o.packageName] ?? 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts)
      .map(([name, orders]) => ({ name, orders }))
      .sort((a, b) => b.orders - a.orders);
  }, [orders.data]);

  const paymentMethodMix = useMemo(() => {
    const counts = (payments.data ?? []).reduce<Record<string, number>>((acc, p) => {
      acc[p.method] = (acc[p.method] ?? 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [payments.data]);

  const labPending = useMemo(
    () => (labs.data ?? []).map((l) => ({ name: l.name.split(" ")[0], pending: l.pendingResults })),
    [labs.data],
  );

  const planMix = useMemo(() => {
    const counts = (members.data ?? []).reduce<Record<string, number>>((acc, m) => {
      acc[m.plan] = (acc[m.plan] ?? 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [members.data]);

  const topPackage = packagePopularity[0]?.name ?? "—";
  const momoShare = payments.data?.length
    ? Math.round(
        ((payments.data.filter((p) => p.method === "Mobile Money").length) / payments.data.length) * 100,
      )
    : 0;
  const avgRating = labs.data?.length
    ? (labs.data.reduce((sum, l) => sum + l.rating, 0) / labs.data.length).toFixed(1)
    : "—";

  return (
    <>
      <PageHeader
        title="Analytics"
        description="Catalogue popularity, payment mix and lab partner performance."
      />

      <div className="grid grid-cols-4 gap-1.5 sm:gap-3 lg:gap-5">
        <StatCard index={0} label="Most booked package" value={topPackage} icon={Boxes} />
        <StatCard index={1} label="Mobile Money share" value={`${momoShare}%`} icon={Smartphone} />
        <StatCard index={2} label="Avg. lab rating" value={avgRating} icon={Star} />
        <StatCard index={3} label="Partner labs" value={(labs.data ?? []).length} icon={FlaskConical} />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <ChartCard title="Package popularity" description="Orders by diagnostic package" className="xl:col-span-2">
          {isLoading ? (
            <Skeleton className="size-full" />
          ) : (
            <CategoryBarChart
              data={packagePopularity}
              xKey="name"
              yKeys={[{ key: "orders", color: "var(--color-chart-1)" }]}
            />
          )}
        </ChartCard>
        <ChartCard title="Payment method mix" description="Share of settled transactions">
          {isLoading ? <Skeleton className="size-full" /> : <DonutChart data={paymentMethodMix} colors={CHART_COLORS} />}
        </ChartCard>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard title="Lab partner backlog" description="Pending results by laboratory">
          {isLoading ? (
            <Skeleton className="size-full" />
          ) : (
            <CategoryBarChart
              data={labPending}
              xKey="name"
              yKeys={[{ key: "pending", color: "var(--color-chart-3)" }]}
            />
          )}
        </ChartCard>
        <ChartCard title="Plan distribution" description="Members by subscription plan">
          {isLoading ? <Skeleton className="size-full" /> : <DonutChart data={planMix} colors={CHART_COLORS} />}
        </ChartCard>
      </div>
    </>
  );
}
