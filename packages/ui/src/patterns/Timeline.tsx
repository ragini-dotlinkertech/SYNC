import { Check, Circle } from "lucide-react";
import { cn } from "../lib/utils";

export interface TimelineStep {
  label: string;
  description?: string;
  time?: string;
  complete?: boolean;
  current?: boolean;
}

export function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="relative space-y-6 pl-6">
      <span className="absolute left-[9px] top-1 bottom-1 w-px bg-border" aria-hidden />
      {steps.map((step) => (
        <li key={step.label} className="relative">
          <span
            className={cn(
              "absolute -left-6 top-0.5 flex size-[19px] items-center justify-center rounded-full border",
              step.complete
                ? "border-primary bg-primary text-primary-foreground"
                : step.current
                  ? "border-primary bg-background text-primary"
                  : "border-border bg-background text-muted-foreground",
            )}
            aria-hidden
          >
            {step.complete ? (
              <Check className="size-3" />
            ) : (
              <Circle className="size-2 fill-current" />
            )}
          </span>
          <p
            className={cn(
              "text-sm font-medium",
              !step.complete && !step.current && "text-muted-foreground",
            )}
          >
            {step.label}
          </p>
          {step.description ? (
            <p className="text-xs text-muted-foreground">{step.description}</p>
          ) : null}
          {step.time ? (
            <p className="mt-0.5 text-[11px] text-muted-foreground">{step.time}</p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
