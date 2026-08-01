import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { AppForm } from "@/components/forms/AppForm";
import { TextField, CheckboxField } from "@/components/forms/fields";
import { Alert, AlertDescription, Button } from "@sync-platform/ui";
import { GoogleLoginButton } from "@sync-platform/auth";
import { useAuthStore } from "@/store/auth";
import { ADMIN_DEMO_CREDENTIALS } from "@/constants/user";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — Synk Health Admin" },
      { name: "description", content: "Sign in to the Synk Health administrator portal." },
      { property: "og:title", content: "Sign in — Synk Health Admin" },
      { property: "og:description", content: "Administrator access to the Synk Health platform." },
    ],
  }),
  component: LoginPage,
});

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  remember: z.boolean().optional(),
});

function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const loginWithGoogle = useAuthStore((s) => s.loginWithGoogle);
  const error = useAuthStore((s) => s.error);
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", remember: true },
  });

  const onSubmit = async (values: z.infer<typeof schema>) => {
    const ok = await login(values.email, values.password);
    if (!ok) return;
    toast.success("Verification code sent", {
      description: "Check your email for a 6-digit code.",
    });
    navigate({ to: "/otp" });
  };

  const onGoogleLogin = async () => {
    await loginWithGoogle();
    toast.success("Signed in with Google");
    navigate({ to: "/home" });
  };

  const useAdminDemo = () => {
    form.setValue("email", ADMIN_DEMO_CREDENTIALS.email, { shouldValidate: true });
    form.setValue("password", ADMIN_DEMO_CREDENTIALS.password, { shouldValidate: true });
  };

  return (
    <AuthLayout
      title="Sign in"
      description="Use your administrator credentials to continue."
      footer={
        <p>
          Need access?{" "}
          <a className="font-medium text-primary hover:underline" href="mailto:it@synk.gh">
            Contact IT
          </a>
        </p>
      }
    >
      <AppForm form={form} onSubmit={onSubmit} className="space-y-4">
        <TextField
          control={form.control}
          name="email"
          label="Email"
          type="email"
          placeholder="admin@synk.gh"
          autoComplete="email"
        />
        <TextField
          control={form.control}
          name="password"
          label="Password"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
        />
        <div className="flex items-center justify-between">
          <CheckboxField control={form.control} name="remember" label="Remember this device" />
          <Link to="/forgot-password" className="text-sm font-medium text-primary hover:underline">
            Forgot password?
          </Link>
        </div>
        {error ? (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}
        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          Continue
        </Button>
      </AppForm>

      <div className="my-4 flex items-center gap-3 text-xs text-muted-foreground">
        <div className="h-px flex-1 bg-border" />
        or
        <div className="h-px flex-1 bg-border" />
      </div>

      <GoogleLoginButton className="w-full" onClick={onGoogleLogin} />

      <div className="mt-8 rounded-lg border border-dashed border-border bg-muted/40 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Demo Access
        </p>
        <div className="mt-3 space-y-1 text-sm">
          <p className="font-medium">Admin Demo</p>
          <p className="text-muted-foreground">
            Email:{" "}
            <span className="font-mono text-foreground">{ADMIN_DEMO_CREDENTIALS.email}</span>
          </p>
          <p className="text-muted-foreground">
            Password:{" "}
            <span className="font-mono text-foreground">{ADMIN_DEMO_CREDENTIALS.password}</span>
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-3 w-full"
          onClick={useAdminDemo}
        >
          Use Admin Demo
        </Button>
      </div>
    </AuthLayout>
  );
}
