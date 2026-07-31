import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, Printer } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@sync-platform/ui";
import { SectionCard, KeyValueList } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { Timeline } from "@sync-platform/ui";
import { ConfirmDialog } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { Skeleton } from "@sync-platform/ui";
import { orderService } from "@/services";
import { formatCurrency, formatDate } from "@/utils/format";
import type { OrderStatus } from "@/types";

export const Route = createFileRoute("/_admin/orders/$orderId")({
  head: () => ({
    meta: [
      { title: "Order details — Synk Health Admin" },
      { name: "description", content: "Order fulfilment status, lab assignment and payment summary." },
      { property: "og:title", content: "Order details — Synk Health Admin" },
      { property: "og:description", content: "Track a single diagnostic order end to end." },
    ],
  }),
  component: OrderDetailPage,
});

const FLOW: OrderStatus[] = ["pending", "scheduled", "collected", "processing", "completed"];

function OrderDetailPage() {
  const { orderId } = Route.useParams();
  const [cancelOpen, setCancelOpen] = useState(false);
  const { data: order, isLoading } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => orderService.byId(orderId),
  });

  if (isLoading) return <Skeleton className="h-96 w-full rounded-xl" />;
  if (!order) return <p className="text-sm text-muted-foreground">Order not found.</p>;

  const currentIndex = FLOW.indexOf(order.status);

  return (
    <>
      <Button asChild variant="ghost" size="sm" className="-ml-2 w-fit">
        <Link to="/orders">
          <ArrowLeft className="size-4" aria-hidden />
          Back to orders
        </Link>
      </Button>

      <PageHeader
        title={order.id}
        description={`${order.packageName} · placed ${formatDate(order.createdAt)}`}
        actions={
          <>
            <Button variant="outline" size="sm">
              <Printer className="size-4" aria-hidden />
              Print requisition
            </Button>
            <Button variant="destructive" size="sm" onClick={() => setCancelOpen(true)}>
              Cancel order
            </Button>
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <SectionCard title="Order summary" className="lg:col-span-2">
          <KeyValueList
            columns={2}
            items={[
              { label: "Member", value: order.memberName },
              { label: "Member ID", value: order.memberId },
              { label: "Package", value: order.packageName },
              { label: "Lab partner", value: order.lab },
              { label: "Amount", value: formatCurrency(order.amount) },
              { label: "Status", value: <StatusBadge status={order.status} /> },
              { label: "Created", value: formatDate(order.createdAt) },
              { label: "Scheduled for", value: formatDate(order.scheduledFor) },
            ]}
          />
        </SectionCard>

        <SectionCard title="Fulfilment">
          <Timeline
            steps={FLOW.map((step, i) => ({
              label: step.charAt(0).toUpperCase() + step.slice(1),
              complete: order.status !== "cancelled" && i < currentIndex,
              current: i === currentIndex,
            }))}
          />
        </SectionCard>
      </div>

      <SectionCard title="Payment" description="Settlement details for this order">
        <KeyValueList
          columns={3}
          items={[
            { label: "Method", value: "Mobile Money" },
            { label: "Reference", value: `PAY-${order.id.slice(-5)}` },
            { label: "Settled", value: formatCurrency(order.amount) },
          ]}
        />
      </SectionCard>

      <ConfirmDialog
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        title="Cancel this order?"
        description="The member will be notified and any settled payment will be queued for refund."
        confirmLabel="Cancel order"
        destructive
        onConfirm={() => toast.success("Order cancelled", { description: order.id })}
      />
    </>
  );
}
