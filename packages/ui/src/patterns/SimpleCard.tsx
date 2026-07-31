import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export interface SimpleCardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  padding?: "none" | "sm" | "md" | "lg";
}

const PADDING = {
  none: "p-0",
  sm: "p-3",
  md: "p-4 sm:p-5",
  lg: "p-6",
} as const;

/** Convenience card for simple title/subtitle/action layouts. For compound layouts, use Card/CardHeader/CardContent directly. */
export function SimpleCard({
  children,
  className,
  title,
  subtitle,
  action,
  padding = "md",
}: SimpleCardProps) {
  return (
    <div className={cn("surface", className)}>
      {title || action ? (
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3.5 sm:px-5">
          <div>
            {title ? <h3 className="card-title text-foreground">{title}</h3> : null}
            {subtitle ? <p className="caption mt-0.5">{subtitle}</p> : null}
          </div>
          {action ? <div>{action}</div> : null}
        </div>
      ) : null}
      <div className={PADDING[padding]}>{children}</div>
    </div>
  );
}
