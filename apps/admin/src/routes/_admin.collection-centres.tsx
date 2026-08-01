import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Building2, Clock, FlaskConical, MapPin } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { StatCard } from "@sync-platform/ui";
import { StatusBadge } from "@sync-platform/ui";
import { Skeleton } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { collectionCentreService } from "@/services";

export const Route = createFileRoute("/_admin/collection-centres")({
  head: () => ({
    meta: [
      { title: "Collection centres — Synk Health Admin" },
      { name: "description", content: "Physical sample collection centres and their operating hours." },
      { property: "og:title", content: "Collection centres — Synk Health Admin" },
      { property: "og:description", content: "Manage where members can walk in for sample collection." },
    ],
  }),
  component: CollectionCentresPage,
});

function CollectionCentresPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["collection-centres"],
    queryFn: collectionCentreService.list,
  });
  const rows = data ?? [];
  const active = rows.filter((c) => c.status === "active");

  return (
    <>
      <PageHeader
        title="Collection centres"
        description="Walk-in centres where members can have samples collected."
        actions={<Button size="sm">Add centre</Button>}
      />

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:gap-4">
        <StatCard label="Total centres" value={rows.length} icon={Building2} />
        <StatCard label="Active" value={active.length} />
        <StatCard label="Cities covered" value={new Set(rows.map((c) => c.city)).size} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {isLoading
          ? Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-44 rounded-2xl" />)
          : rows.map((centre) => (
              <div key={centre.id} className="surface animate-rise p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="card-title truncate">{centre.name}</h3>
                    <p className="caption mt-0.5">{centre.id}</p>
                  </div>
                  <StatusBadge status={centre.status} />
                </div>
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
                    <span>
                      {centre.address}, {centre.city}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="size-4 shrink-0" aria-hidden />
                    {centre.hours}
                  </p>
                  <p className="flex items-center gap-2">
                    <FlaskConical className="size-4 shrink-0" aria-hidden />
                    {centre.labPartner}
                  </p>
                </div>
              </div>
            ))}
      </div>
    </>
  );
}
