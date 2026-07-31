import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { AppForm } from "@/components/forms/AppForm";
import { TextField, CheckboxField } from "@/components/forms/fields";
import { Button } from "@sync-platform/ui";
import { GoogleLoginButton } from "@sync-platform/auth";
import { useAuthStore } from "@/store/auth";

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
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "", remember: true },
  });

  const onSubmit = async (values: z.infer<typeof schema>) => {
    await login(values.email);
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
    </AuthLayout>
  );
}
