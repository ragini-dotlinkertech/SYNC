import { cn } from "../lib/utils";
import { titleCase } from "../lib/format";

type Tone = "neutral" | "success" | "warning" | "danger" | "info";

const TONE_MAP: Record<string, Tone> = {
  active: "success",
  completed: "success",
  paid: "success",
  resolved: "success",
  operational: "success",
  pending: "warning",
  processing: "warning",
  scheduled: "info",
  collected: "info",
  open: "info",
  degraded: "warning",
  past_due: "warning",
  medium: "warning",
  high: "danger",
  critical: "danger",
  failed: "danger",
  cancelled: "danger",
  suspended: "danger",
  refunded: "neutral",
  inactive: "neutral",
  closed: "neutral",
  low: "neutral",
  info: "info",
  warning: "warning",
};

const DOT_CLASSES: Record<Tone, string> = {
  neutral: "bg-muted-foreground/60",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-destructive",
  info: "bg-primary",
};

const TEXT_CLASSES: Record<Tone, string> = {
  neutral: "text-muted-foreground",
  success: "text-foreground",
  warning: "text-foreground",
  danger: "text-foreground",
  info: "text-foreground",
};

/**
 * Subtle, Apple-Health style status indicator: a coloured dot plus quiet label
 * rather than a heavy pill.
 */
export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const tone = TONE_MAP[status.toLowerCase()] ?? "neutral";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap text-[13px] font-medium",
        TEXT_CLASSES[tone],
        className,
      )}
    >
      <span className={cn("size-1.5 shrink-0 rounded-full", DOT_CLASSES[tone])} aria-hidden />
      {titleCase(status)}
    </span>
  );
}
