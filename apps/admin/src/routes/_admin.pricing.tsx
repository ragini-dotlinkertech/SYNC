import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { BadgeDollarSign, Save } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { StatCard } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Badge } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { Input } from "@sync-platform/ui";
import { packageService, testService } from "@/services";
import { formatCurrency } from "@/utils/format";

export const Route = createFileRoute("/_admin/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Synk Health Admin" },
      { name: "description", content: "Manage GHS pricing across packages and individual tests." },
      { property: "og:title", content: "Pricing — Synk Health Admin" },
      { property: "og:description", content: "Central pricing management for the catalogue." },
    ],
  }),
  component: PricingPage,
});

interface PriceRow {
  key: string;
  name: string;
  type: "Package" | "Test";
  category: string;
  price: number;
}

function PricingPage() {
  const packages = useQuery({ queryKey: ["packages"], queryFn: packageService.list });
  const tests = useQuery({ queryKey: ["tests"], queryFn: testService.list });
  const [drafts, setDrafts] = useState<Record<string, number>>({});

  const isLoading = packages.isLoading || tests.isLoading;

  const rows: PriceRow[] = useMemo(
    () => [
      ...(packages.data ?? []).map((p) => ({
        key: `pkg-${p.id}`,
        name: p.name,
        type: "Package" as const,
        category: p.category,
        price: p.price,
      })),
      ...(tests.data ?? []).map((t) => ({
        key: `test-${t.code}`,
        name: t.name,
        type: "Test" as const,
        category: t.category,
        price: t.price,
      })),
    ],
    [packages.data, tests.data],
  );

  const dirtyCount = Object.keys(drafts).length;
  const avgPrice = rows.length
    ? rows.reduce((sum, r) => sum + (drafts[r.key] ?? r.price), 0) / rows.length
    : 0;

  const setDraft = (key: string, value: number) => {
    setDrafts((prev) => ({ ...prev, [key]: value }));
  };

  const saveAll = () => {
    toast.success("Pricing updated", { description: `${dirtyCount} item(s) saved.` });
    setDrafts({});
  };

  const columns: Column<PriceRow>[] = [
    { key: "name", header: "Item", sortable: true },
    {
      key: "type",
      header: "Type",
      sortable: true,
      cell: (row) => (
        <Badge variant={row.type === "Package" ? "brand" : "secondary"} className="font-normal">
          {row.type}
        </Badge>
      ),
    },
    { key: "category", header: "Category", sortable: true },
    {
      key: "price",
      header: "Price (GHS)",
      sortable: true,
      accessor: (row) => drafts[row.key] ?? row.price,
      cell: (row) => (
        <Input
          type="number"
          className="h-8 w-28 tabular-nums"
          value={drafts[row.key] ?? row.price}
          onChange={(e) => setDraft(row.key, Number(e.target.value))}
        />
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Pricing"
        description="Adjust GHS pricing for packages and individual tests."
        actions={
          <Button size="sm" onClick={saveAll} disabled={dirtyCount === 0}>
            <Save className="size-4" aria-hidden />
            Save changes{dirtyCount > 0 ? ` (${dirtyCount})` : ""}
          </Button>
        }
      />

      <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:gap-4">
        <StatCard label="Catalogue items" value={rows.length} icon={BadgeDollarSign} />
        <StatCard label="Average price" value={formatCurrency(avgPrice)} />
        <StatCard label="Unsaved changes" value={dirtyCount} />
      </div>

      <DataTable
        emptyTitle="No priced items"
        emptyDescription="Packages and tests will appear here once added to the catalogue."
        emptyIcon={BadgeDollarSign}
        data={rows}
        columns={columns}
        rowId={(row) => row.key}
        isLoading={isLoading}
        searchPlaceholder="Search by package or test name…"
        exportName="synk-pricing"
      />
    </>
  );
}
