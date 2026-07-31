import type { ReactNode } from "react";
import { HeartPulse } from "lucide-react";
import { APP_NAME } from "@/constants/navigation";

interface AuthLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function AuthLayout({ title, description, children, footer }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <HeartPulse className="size-4.5" aria-hidden />
            </span>
            <span className="text-sm font-semibold">{APP_NAME}</span>
          </div>

          <h1 className="mt-8 text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>

          <div className="mt-8">{children}</div>
          {footer ? <div className="mt-6 text-sm text-muted-foreground">{footer}</div> : null}
        </div>
      </div>

      <div className="hidden flex-col justify-between border-l border-border bg-muted/40 p-12 lg:flex">
        <div />
        <blockquote className="max-w-md">
          <p className="text-xl font-medium leading-relaxed tracking-tight">
            “A longitudinal health passport for every Ghanaian — preventive care, diagnostics and
            records in one trusted record.”
          </p>
          <footer className="mt-4 text-sm text-muted-foreground">Synk Health Platform</footer>
        </blockquote>
        <dl className="grid grid-cols-3 gap-6 text-sm">
          {[
            ["3,126", "Members"],
            ["1,842", "Diagnostics"],
            ["24", "Lab partners"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-0.5 text-lg font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
