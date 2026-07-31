import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { AppForm } from "@/components/forms/AppForm";
import { TextField } from "@/components/forms/fields";
import { Button } from "@sync-platform/ui";
import { useAuthStore } from "@/store/auth";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset password — Synk Health Admin" },
      { name: "description", content: "Choose a new password for your Synk Health admin account." },
      { property: "og:title", content: "Reset password — Synk Health Admin" },
      { property: "og:description", content: "Set a new administrator password." },
    ],
  }),
  component: ResetPasswordPage,
});

const schema = z
  .object({
    password: z.string().min(8, "Use at least 8 characters"),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });

function ResetPasswordPage() {
  const navigate = useNavigate();
  const resetPassword = useAuthStore((s) => s.resetPassword);
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { password: "", confirm: "" },
  });

  const onSubmit = async (values: z.infer<typeof schema>) => {
    await resetPassword(values.password);
    toast.success("Password updated", { description: "You can now sign in with your new password." });
    navigate({ to: "/login" });
  };

  return (
    <AuthLayout
      title="Set a new password"
      description="Your new password must differ from previously used passwords."
      footer={
        <p>
          <Link to="/login" className="font-medium text-primary hover:underline">
            Back to sign in
          </Link>
        </p>
      }
    >
      <AppForm form={form} onSubmit={onSubmit} className="space-y-4">
        <TextField
          control={form.control}
          name="password"
          label="New password"
          type="password"
          autoComplete="new-password"
        />
        <TextField
          control={form.control}
          name="confirm"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
        />
        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          Update password
        </Button>
      </AppForm>
    </AuthLayout>
  );
}
