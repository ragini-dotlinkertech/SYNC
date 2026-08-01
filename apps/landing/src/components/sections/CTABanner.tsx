import type { ReactNode } from "react";

interface CTABannerProps {
  title: string;
  description?: string;
  actions: ReactNode;
}

export function CTABanner({ title, description, actions }: CTABannerProps) {
  return (
    <div className="surface mx-auto flex max-w-4xl flex-col items-center gap-4 px-6 py-10 text-center">
      <h2 className="section-title text-foreground">{title}</h2>
      {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      <div className="flex flex-wrap items-center justify-center gap-3">{actions}</div>
    </div>
  );
}
