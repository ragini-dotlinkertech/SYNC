import * as React from "react";
import { cn } from "../lib/utils";

export interface LabeledSelectOption {
  label: string;
  value: string;
}

export interface LabeledSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: LabeledSelectOption[];
  error?: string;
  helperText?: string;
}

export const LabeledSelect = React.forwardRef<HTMLSelectElement, LabeledSelectProps>(
  ({ label, options, error, helperText, className, id, ...props }, ref) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label ? (
          <label htmlFor={selectId} className="text-xs font-medium text-foreground">
            {label} {props.required ? <span className="text-destructive">*</span> : null}
          </label>
        ) : null}
        <select
          id={selectId}
          ref={ref}
          className={cn(
            "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-destructive focus-visible:ring-destructive",
            className,
          )}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error ? (
          <span className="text-xs text-destructive">{error}</span>
        ) : helperText ? (
          <span className="text-xs text-muted-foreground">{helperText}</span>
        ) : null}
      </div>
    );
  },
);
LabeledSelect.displayName = "LabeledSelect";
