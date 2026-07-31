import type { ReactNode } from "react";
import type { FieldValues, UseFormReturn } from "react-hook-form";
import { Form } from "@sync-platform/ui";

interface AppFormProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  onSubmit: (values: T) => void;
  children: ReactNode;
  className?: string;
}

export function AppForm<T extends FieldValues>({
  form,
  onSubmit,
  children,
  className,
}: AppFormProps<T>) {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={className} noValidate>
        {children}
      </form>
    </Form>
  );
}
