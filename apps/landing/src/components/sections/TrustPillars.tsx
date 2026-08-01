import { HeartPulse, Stethoscope, IdCard, Share2, type LucideIcon } from "lucide-react";
import { TRUST_PILLARS, type TrustPillar } from "@/content/trustPillars";

const ICONS: Record<TrustPillar["icon"], LucideIcon> = {
  "heart-pulse": HeartPulse,
  stethoscope: Stethoscope,
  "id-card": IdCard,
  "share-2": Share2,
};

export function TrustPillars() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {TRUST_PILLARS.map((pillar) => {
        const Icon = ICONS[pillar.icon];
        return (
          <div key={pillar.title} className="surface flex flex-col gap-3 p-6">
            <span className="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="card-title text-foreground">{pillar.title}</h3>
            <p className="text-sm text-muted-foreground">{pillar.description}</p>
          </div>
        );
      })}
    </div>
  );
}
