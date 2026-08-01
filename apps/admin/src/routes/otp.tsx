import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { Button } from "@sync-platform/ui";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@sync-platform/ui";
import { useAuthStore } from "@/store/auth";

export const Route = createFileRoute("/otp")({
  head: () => ({
    meta: [
      { title: "Verify code — Synk Health Admin" },
      { name: "description", content: "Enter the 6-digit verification code sent to your email." },
      { property: "og:title", content: "Verify code — Synk Health Admin" },
      { property: "og:description", content: "Two-step verification for administrator access." },
    ],
  }),
  component: OtpPage,
});

function OtpPage() {
  const navigate = useNavigate();
  const verifyOtp = useAuthStore((s) => s.verifyOtp);
  const error = useAuthStore((s) => s.error);
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);

  const verify = async () => {
    setPending(true);
    const success = await verifyOtp(code);
    setPending(false);
    if (!success) {
      toast.error("Invalid verification code.");
      return;
    }
    toast.success("Verified", { description: "Welcome back to Synk Health." });
    navigate({ to: "/home" });
  };

  return (
    <AuthLayout
      title="Two-step verification"
      description="Enter the 6-digit code we sent to admin@synk.gh."
      footer={
        <p>
          Wrong account?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Back to sign in
          </Link>
        </p>
      }
    >
      <div className="space-y-6">
        <InputOTP maxLength={6} value={code} onChange={setCode} aria-label="Verification code">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <p className="text-xs text-muted-foreground">Demo OTP: 123456</p>

        <Button className="w-full" onClick={verify} disabled={code.length < 6 || pending}>
          Verify and continue
        </Button>
        <button
          type="button"
          aria-label="Resend verification code"
          onClick={() => toast.info("A new code has been sent.")}
          className="w-full text-sm text-muted-foreground hover:text-foreground"
        >
          Didn&apos;t get a code? Resend
        </button>
      </div>
    </AuthLayout>
  );
}
