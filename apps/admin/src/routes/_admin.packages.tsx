import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Package, Plus } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Modal } from "@sync-platform/ui";
import { AppForm } from "@/components/forms/AppForm";
import { TextField, TextAreaField, SelectField, SwitchField, FieldRow } from "@/components/forms/fields";
import { Badge } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { packageService } from "@/services";
import { formatCurrency } from "@/utils/format";
import type { DiagnosticPackage } from "@/types";

export const Route = createFileRoute("/_admin/packages")({
  head: () => ({
    meta: [
      { title: "Diagnostic packages — Synk Health Admin" },
      { name: "description", content: "Manage the catalogue of preventive diagnostic packages and pricing." },
      { property: "og:title", content: "Diagnostic packages — Synk Health Admin" },
      { property: "og:description", content: "Catalogue, pricing and lab coverage for every package." },
    ],
  }),
  component: PackagesPage,
});

const schema = z.object({
  name: z.string().min(3, "Give the package a clear name"),
  category: z.string().min(1, "Select a category"),
  price: z.coerce.number().positive("Price must be greater than zero"),
  turnaround: z.string().min(1, "Specify a turnaround time"),
  tests: z.string().min(3, "List at least one test"),
  active: z.boolean(),
});

type FormValues = z.input<typeof schema>;

function PackagesPage() {
  const [open, setOpen] = useState(false);
  const { data, isLoading } = useQuery({ queryKey: ["packages"], queryFn: packageService.list });

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", category: "Wellness", price: 0, turnaround: "48 hours", tests: "", active: true },
  });

  const columns: Column<DiagnosticPackage>[] = [
    { key: "name", header: "Package", sortable: true },
    { key: "category", header: "Category", sortable: true },
    {
      key: "price",
      header: "Price",
      sortable: true,
      accessor: (row) => row.price,
      cell: (row) => <span className="tabular-nums">{formatCurrency(row.price)}</span>,
    },
    {
      key: "tests",
      header: "Tests",
      accessor: (row) => row.tests.length,
      cell: (row) => `${row.tests.length} tests`,
    },
    { key: "turnaround", header: "Turnaround", sortable: true },
    {
      key: "labs",
      header: "Labs",
      accessor: (row) => row.labs.join(", "),
      cell: (row) => (
        <div className="flex flex-wrap gap-1">
          {row.labs.slice(0, 2).map((lab) => (
            <Badge key={lab} variant="secondary" className="font-normal">
              {lab}
            </Badge>
          ))}
          {row.labs.length > 2 ? (
            <Badge variant="secondary" className="font-normal">
              +{row.labs.length - 2}
            </Badge>
          ) : null}
        </div>
      ),
    },
    {
      key: "active",
      header: "State",
      accessor: (row) => (row.active ? "Active" : "Draft"),
      cell: (row) => (
        <Badge variant={row.active ? "default" : "outline"} className="font-normal">
          {row.active ? "Active" : "Draft"}
        </Badge>
      ),
    },
  ];

  const onSubmit = (values: FormValues) => {
    toast.success("Package saved", { description: `${values.name} is ready to publish.` });
    setOpen(false);
    form.reset();
  };

  return (
    <>
      <PageHeader
        title="Diagnostic packages"
        description="The preventive care catalogue offered to members."
        actions={
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus className="size-4" aria-hidden />
            New package
          </Button>
        }
      />

      <DataTable
        emptyTitle="No diagnostic packages"
        emptyDescription="Create your first package to define the tests, pricing and turnaround members can book."
        emptyIcon={Package}
        data={data ?? []}
        columns={columns}
        rowId={(row) => row.id}
        isLoading={isLoading}
        searchPlaceholder="Search packages by name or category…"
        exportName="synk-packages"
      />

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Create diagnostic package"
        description="Define the tests, pricing and turnaround for a new catalogue item."
      >
        <AppForm form={form} onSubmit={onSubmit} className="space-y-4">
          <TextField control={form.control} name="name" label="Package name" placeholder="Executive Health Screen" />
          <FieldRow>
            <SelectField
              control={form.control}
              name="category"
              label="Category"
              options={[
                { label: "Wellness", value: "Wellness" },
                { label: "Cardiac", value: "Cardiac" },
                { label: "Metabolic", value: "Metabolic" },
                { label: "Women's Health", value: "Women's Health" },
                { label: "Infectious Disease", value: "Infectious Disease" },
              ]}
            />
            <TextField control={form.control} name="price" label="Price (GHS)" type="number" />
          </FieldRow>
          <TextField control={form.control} name="turnaround" label="Turnaround" placeholder="48 hours" />
          <TextAreaField
            control={form.control}
            name="tests"
            label="Included tests"
            placeholder="Full Blood Count, Lipid Profile, Fasting Glucose"
            description="Separate each test with a comma."
          />
          <SwitchField
            control={form.control}
            name="active"
            label="Publish immediately"
            description="Inactive packages stay hidden from the member app."
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save package</Button>
          </div>
        </AppForm>
      </Modal>
    </>
  );
}
