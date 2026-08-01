import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHero({ eyebrow, title, description, actions }: PageHeroProps) {
  return (
    <div className="border-b border-border bg-secondary/40">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-wide text-accent-brand-foreground">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="page-title mt-3 text-foreground">{title}</h1>
        {description ? (
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">{description}</p>
        ) : null}
        {actions ? (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{actions}</div>
        ) : null}
      </div>
    </div>
  );
}
