import type { LucideIcon } from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "../lib/utils";
import { useCountUp } from "../hooks/use-count-up";

interface StatCardProps {
  label: string;
  value: string | number;
  delta?: number;
  hint?: string;
  icon?: LucideIcon;
  /** Optional index used to stagger the entrance animation. */
  index?: number;
}

/** Extracts the numeric part of a formatted string so it can count up. */
function splitValue(value: string | number) {
  if (typeof value === "number") return { prefix: "", num: value, suffix: "", decimals: 0 };
  const match = value.match(/^([^\d-]*)(-?[\d,]*\.?\d+)(.*)$/);
  if (!match) return null;
  const raw = match[2].replace(/,/g, "");
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  return { prefix: match[1], num: Number(raw), suffix: match[3], decimals };
}

function AnimatedValue({ value }: { value: string | number }) {
  const parts = splitValue(value);
  const animated = useCountUp(parts ? parts.num : 0);
  if (!parts) return <>{value}</>;
  return (
    <>
      {parts.prefix}
      {animated.toLocaleString(undefined, {
        minimumFractionDigits: parts.decimals,
        maximumFractionDigits: parts.decimals,
      })}
      {parts.suffix}
    </>
  );
}

export function StatCard({ label, value, delta, hint, icon: Icon, index = 0 }: StatCardProps) {
  const positive = (delta ?? 0) >= 0;
  const DeltaIcon = positive ? ArrowUpRight : ArrowDownRight;

  return (
    <div
      className="surface animate-rise group min-w-0 p-2.5 transition-shadow duration-200 hover:shadow-(--shadow-elevated) sm:p-4 lg:p-5"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="truncate text-[10px] font-medium tracking-tight text-muted-foreground sm:text-[13px]">
          {label}
        </p>
        {Icon ? (
          <Icon className="size-3.5 shrink-0 text-muted-foreground/70 sm:size-4" aria-hidden />
        ) : null}
      </div>

      <p className="mt-1.5 truncate text-[clamp(1rem,4.5vw,2.125rem)] font-bold leading-none tracking-[-0.03em] tabular-nums sm:mt-3">
        <AnimatedValue value={value} />
      </p>

      <div className="mt-1.5 flex items-center gap-1.5 text-[10px] sm:mt-3 sm:gap-2 sm:text-[13px]">
        {delta !== undefined ? (
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-0.5 font-semibold tabular-nums",
              positive ? "text-success" : "text-destructive",
            )}
          >
            <DeltaIcon className="size-3 sm:size-3.5" aria-hidden />
            {Math.abs(delta)}%
          </span>
        ) : null}
        {hint ? <span className="truncate text-muted-foreground">{hint}</span> : null}
      </div>

      {delta !== undefined ? (
        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-muted sm:mt-4">
          <div
            className={cn(
              "h-full rounded-full transition-[width] duration-700 ease-out",
              positive ? "bg-success/70" : "bg-destructive/70",
            )}
            style={{ width: `${Math.min(100, Math.abs(delta) * 5 + 25)}%` }}
          />
        </div>
      ) : null}
    </div>
  );
}
