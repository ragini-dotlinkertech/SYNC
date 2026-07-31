import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export function SectionCard({
  title,
  description,
  actions,
  children,
  className,
  padded = true,
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <section className={cn("surface animate-rise", className)}>
      {title ? (
        <header className="flex items-start justify-between gap-3 border-b border-border/60 px-5 py-4">
          <div>
            <h2 className="card-title">{title}</h2>
            {description ? <p className="caption mt-1">{description}</p> : null}
          </div>
          {actions}
        </header>
      ) : null}
      <div className={cn(padded && "p-5")}>{children}</div>
    </section>
  );
}

export function KeyValueList({
  items,
  columns = 2,
}: {
  items: { label: string; value: ReactNode }[];
  columns?: 1 | 2 | 3;
}) {
  return (
    <dl
      className={cn(
        "grid gap-x-6 gap-y-4",
        columns === 1 && "grid-cols-1",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
      )}
    >
      {items.map((item) => (
        <div key={item.label} className="min-w-0">
          <dt className="caption">{item.label}</dt>
          <dd className="mt-1 truncate text-[15px] font-medium">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
