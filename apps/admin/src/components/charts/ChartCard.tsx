import type { ReactNode } from "react";
import { cn } from "@sync-platform/ui";

interface ChartCardProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function ChartCard({ title, description, actions, children, className }: ChartCardProps) {
  return (
    <section className={cn("surface animate-rise p-6", className)}>
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-medium tracking-tight">{title}</h2>
          {description ? (
            <p className="mt-1 text-[13px] text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {actions}
      </header>
      <div className="mt-6 h-[268px] w-full">{children}</div>
    </section>
  );
}
