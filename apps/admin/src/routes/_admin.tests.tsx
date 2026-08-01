import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Plus, TestTube } from "lucide-react";
import { PageHeader } from "@sync-platform/ui";
import { DataTable, type Column } from "@sync-platform/ui";
import { Modal } from "@sync-platform/ui";
import { AppForm } from "@/components/forms/AppForm";
import { TextField, SelectField, FieldRow } from "@/components/forms/fields";
import { Badge } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { testService } from "@/services";
import { formatCurrency } from "@/utils/format";
import type { LabTest } from "@/types";

export const Route = createFileRoute("/_admin/tests")({
  head: () => ({
    meta: [
      { title: "Tests — Synk Health Admin" },
      { name: "description", content: "Catalogue of individual lab tests used to build diagnostic packages." },
      { property: "og:title", content: "Tests — Synk Health Admin" },
      { property: "og:description", content: "Manage the individual lab test catalogue." },
    ],
  }),
  component: TestsPage,
});

const schema = z.object({
  code: z.string().min(3, "Give the test a short code"),
  name: z.string().min(3, "Name is required"),
  category: z.string().min(1, "Select a category"),
  sampleType: z.string().min(1, "Specify a sample type"),
  turnaround: z.string().min(1, "Specify a turnaround time"),
  price: z.coerce.number().positive("Price must be greater than zero"),
});

type FormValues = z.input<typeof schema>;

function TestsPage() {
  const [open, setOpen] = useState(false);
  const { data, isLoading } = useQuery({ queryKey: ["tests"], queryFn: testService.list });

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { code: "", name: "", category: "General", sampleType: "Blood", turnaround: "24h", price: 0 },
  });

  const columns: Column<LabTest>[] = [
    { key: "code", header: "Code", sortable: true },
    { key: "name", header: "Test", sortable: true },
    {
      key: "category",
      header: "Category",
      sortable: true,
      cell: (row) => (
        <Badge variant="secondary" className="font-normal">
          {row.category}
        </Badge>
      ),
    },
    { key: "sampleType", header: "Sample type", sortable: true },
    { key: "turnaround", header: "Turnaround", sortable: true },
    {
      key: "price",
      header: "Price",
      sortable: true,
      accessor: (row) => row.price,
      cell: (row) => <span className="tabular-nums">{formatCurrency(row.price)}</span>,
    },
  ];

  const onSubmit = (values: FormValues) => {
    toast.success("Test saved", { description: `${values.name} added to the catalogue.` });
    setOpen(false);
    form.reset();
  };

  return (
    <>
      <PageHeader
        title="Tests"
        description="The individual lab tests that packages are built from."
        actions={
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus className="size-4" aria-hidden />
            New test
          </Button>
        }
      />

      <DataTable
        emptyTitle="No tests yet"
        emptyDescription="Add individual lab tests so they can be bundled into diagnostic packages."
        emptyIcon={TestTube}
        data={data ?? []}
        columns={columns}
        rowId={(row) => row.code}
        isLoading={isLoading}
        searchPlaceholder="Search tests by name or code…"
        exportName="synk-tests"
      />

      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Create lab test"
        description="Define a single test that can be bundled into diagnostic packages."
      >
        <AppForm form={form} onSubmit={onSubmit} className="space-y-4">
          <FieldRow>
            <TextField control={form.control} name="code" label="Test code" placeholder="TST-013" />
            <TextField control={form.control} name="name" label="Test name" placeholder="Vitamin D" />
          </FieldRow>
          <FieldRow>
            <SelectField
              control={form.control}
              name="category"
              label="Category"
              options={[
                { label: "General", value: "General" },
                { label: "Haematology", value: "Haematology" },
                { label: "Metabolic", value: "Metabolic" },
                { label: "Hepatic", value: "Hepatic" },
                { label: "Renal", value: "Renal" },
                { label: "Endocrine", value: "Endocrine" },
                { label: "Infectious Disease", value: "Infectious Disease" },
                { label: "Women's Health", value: "Women's Health" },
                { label: "Men's Health", value: "Men's Health" },
              ]}
            />
            <SelectField
              control={form.control}
              name="sampleType"
              label="Sample type"
              options={[
                { label: "Blood", value: "Blood" },
                { label: "Urine", value: "Urine" },
                { label: "Cervical swab", value: "Cervical swab" },
                { label: "Saliva", value: "Saliva" },
              ]}
            />
          </FieldRow>
          <FieldRow>
            <TextField control={form.control} name="turnaround" label="Turnaround" placeholder="24h" />
            <TextField control={form.control} name="price" label="Price (GHS)" type="number" />
          </FieldRow>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save test</Button>
          </div>
        </AppForm>
      </Modal>
    </>
  );
}
