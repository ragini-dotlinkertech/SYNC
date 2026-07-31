import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { SectionCard, KeyValueList } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { Timeline } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { Avatar, AvatarFallback } from "@sync-platform/ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@sync-platform/ui";
import { Skeleton } from "@sync-platform/ui";
import { memberService, orderService } from "@/services";
import { formatCurrency, formatDate, initials } from "@/utils/format";

export const Route = createFileRoute("/_admin/members/$memberId")({
  head: () => ({
    meta: [
      { title: "Member details — Synk Health Admin" },
      {
        name: "description",
        content: "Member profile, medical summary, documents and diagnostic order history.",
      },
      { property: "og:title", content: "Member details — Synk Health Admin" },
      { property: "og:description", content: "Full member health passport overview." },
    ],
  }),
  component: MemberDetailPage,
});

const DOCUMENTS = [
  { name: "Full Blood Count — Jun 2026.pdf", size: "412 KB", uploaded: "2026-06-14" },
  { name: "Lipid Profile — Mar 2026.pdf", size: "298 KB", uploaded: "2026-03-02" },
  { name: "Chest X-Ray Report.pdf", size: "1.1 MB", uploaded: "2025-11-19" },
];

function MemberDetailPage() {
  const { memberId } = Route.useParams();
  const { data: member, isLoading } = useQuery({
    queryKey: ["member", memberId],
    queryFn: () => memberService.byId(memberId),
  });
  const { data: orders } = useQuery({ queryKey: ["orders"], queryFn: orderService.list });

  if (isLoading) return <Skeleton className="h-96 w-full rounded-xl" />;
  if (!member) return <p className="text-sm text-muted-foreground">Member not found.</p>;

  const memberOrders = (orders ?? []).filter((o) => o.memberId === member.id);

  return (
    <>
      <Button asChild variant="ghost" size="sm" className="-ml-2 w-fit">
        <Link to="/members">
          <ArrowLeft className="size-4" aria-hidden />
          Back to members
        </Link>
      </Button>

      <PageHeader
        title={member.name}
        description={`${member.id} · Joined ${formatDate(member.joinedAt)}`}
        actions={
          <>
            <Button variant="outline" size="sm">
              <Download className="size-4" aria-hidden />
              Export record
            </Button>
            <Button size="sm">Edit member</Button>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-[320px_1fr]">
        <div className="space-y-4">
          <SectionCard>
            <div className="flex items-center gap-3">
              <Avatar className="size-12">
                <AvatarFallback className="bg-primary-soft text-sm font-medium text-primary">
                  {initials(member.name)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="truncate font-medium">{member.name}</p>
                <StatusBadge status={member.status} className="mt-1" />
              </div>
            </div>
            <div className="mt-5">
              <KeyValueList
                columns={1}
                items={[
                  { label: "Email", value: member.email },
                  { label: "Phone", value: member.phone },
                  { label: "Region", value: member.region },
                  { label: "Age / Gender", value: `${member.age} · ${member.gender}` },
                  { label: "Blood group", value: member.bloodGroup },
                ]}
              />
            </div>
          </SectionCard>

          <SectionCard title="Subscription">
            <KeyValueList
              columns={1}
              items={[
                { label: "Plan", value: member.plan },
                { label: "Status", value: <StatusBadge status={member.status} /> },
                { label: "Last visit", value: formatDate(member.lastVisit) },
              ]}
            />
          </SectionCard>
        </div>

        <Tabs defaultValue="summary" className="min-w-0">
          <TabsList>
            <TabsTrigger value="summary">Medical summary</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="timeline">Timeline</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
          </TabsList>

          <TabsContent value="summary" className="mt-4">
            <SectionCard title="Medical summary" description="Read-only preview of the health passport">
              <KeyValueList
                columns={2}
                items={[
                  { label: "Conditions", value: "Hypertension (controlled)" },
                  { label: "Allergies", value: "Penicillin" },
                  { label: "Medication", value: "Amlodipine 5mg daily" },
                  { label: "Last BP reading", value: "128/82 mmHg" },
                  { label: "BMI", value: "24.8" },
                  { label: "Risk score", value: "Low" },
                ]}
              />
            </SectionCard>
          </TabsContent>

          <TabsContent value="documents" className="mt-4">
            <SectionCard title="Documents" padded={false}>
              <ul className="divide-y divide-border">
                {DOCUMENTS.map((doc) => (
                  <li key={doc.name} className="flex items-center gap-3 px-5 py-3.5">
                    <FileText className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {doc.size} · {formatDate(doc.uploaded)}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm">
                      Download
                    </Button>
                  </li>
                ))}
              </ul>
            </SectionCard>
          </TabsContent>

          <TabsContent value="timeline" className="mt-4">
            <SectionCard title="Health timeline">
              <Timeline
                steps={[
                  { label: "Enrolled on Synk Health", time: formatDate(member.joinedAt), complete: true },
                  { label: "Baseline screening completed", time: "12 Sep 2025", complete: true },
                  { label: "Annual wellness package", time: "04 Mar 2026", complete: true },
                  { label: "Follow-up consultation", time: "Scheduled", current: true },
                ]}
              />
            </SectionCard>
          </TabsContent>

          <TabsContent value="orders" className="mt-4">
            <SectionCard title="Diagnostic orders" padded={false}>
              {memberOrders.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                  No diagnostic orders yet.
                </p>
              ) : (
                <ul className="divide-y divide-border">
                  {memberOrders.map((order) => (
                    <li key={order.id} className="flex items-center gap-4 px-5 py-3.5">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{order.packageName}</p>
                        <p className="text-xs text-muted-foreground">
                          {order.id} · {formatDate(order.createdAt)}
                        </p>
                      </div>
                      <span className="text-sm tabular-nums">{formatCurrency(order.amount)}</span>
                      <StatusBadge status={order.status} />
                    </li>
                  ))}
                </ul>
              )}
            </SectionCard>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
