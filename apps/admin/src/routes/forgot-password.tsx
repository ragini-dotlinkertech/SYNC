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

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Forgot password — Synk Health Admin" },
      { name: "description", content: "Request a password reset link for your Synk Health admin account." },
      { property: "og:title", content: "Forgot password — Synk Health Admin" },
      { property: "og:description", content: "Recover access to the Synk Health admin portal." },
    ],
  }),
  component: ForgotPasswordPage,
});

const schema = z.object({ email: z.string().email("Enter a valid email address") });

function ForgotPasswordPage() {
  const navigate = useNavigate();
  const requestPasswordReset = useAuthStore((s) => s.requestPasswordReset);
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: z.infer<typeof schema>) => {
    await requestPasswordReset(values.email);
    toast.success("Reset link sent", { description: `We emailed instructions to ${values.email}.` });
    navigate({ to: "/reset-password" });
  };

  return (
    <AuthLayout
      title="Forgot password"
      description="We'll email you a secure link to reset your password."
      footer={
        <p>
          Remembered it?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Back to sign in
          </Link>
        </p>
      }
    >
      <AppForm form={form} onSubmit={onSubmit} className="space-y-4">
        <TextField
          control={form.control}
          name="email"
          label="Work email"
          type="email"
          placeholder="admin@synk.gh"
          autoComplete="email"
        />
        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          Send reset link
        </Button>
      </AppForm>
    </AuthLayout>
  );
}
