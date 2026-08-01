import { Badge } from "@sync-platform/ui";
import {
  PASSPORT_TIMELINE,
  PASSPORT_FILTERS,
  PASSPORT_TREND_SAMPLE,
} from "@/content/healthPassport";
import { Sparkline } from "./Sparkline";

/** Static, illustrative Health Passport preview for marketing purposes — not the real interactive passport. */
export function HealthPassportPreview() {
  return (
    <div className="surface grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <div className="flex flex-wrap gap-2">
          {PASSPORT_FILTERS.map((filter) => (
            <Badge key={filter} variant="secondary">
              {filter}
            </Badge>
          ))}
        </div>

        <ol className="mt-6 space-y-6 border-l border-border pl-6">
          {PASSPORT_TIMELINE.map((entry) => (
            <li key={`${entry.year}-${entry.title}`} className="relative">
              <span
                aria-hidden
                className="absolute -left-[29px] top-1 size-3 rounded-full border-2 border-background bg-primary"
              />
              <p className="caption">{entry.year}</p>
              <p className="mt-0.5 text-sm font-medium text-foreground">
                {entry.category} · {entry.title}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col justify-center gap-3 rounded-lg bg-secondary/40 p-5">
        <p className="caption">{PASSPORT_TREND_SAMPLE.label}</p>
        <Sparkline points={PASSPORT_TREND_SAMPLE.points} />
        <p className="text-sm text-muted-foreground">
          Latest: {PASSPORT_TREND_SAMPLE.points[PASSPORT_TREND_SAMPLE.points.length - 1]}
          {PASSPORT_TREND_SAMPLE.unit}
        </p>
      </div>
    </div>
  );
}
