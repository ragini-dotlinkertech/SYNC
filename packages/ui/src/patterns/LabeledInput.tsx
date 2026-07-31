import * as React from "react";
import { Input } from "../primitives/input";
import { cn } from "../lib/utils";

export interface LabeledInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const LabeledInput = React.forwardRef<HTMLInputElement, LabeledInputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label ? (
          <label htmlFor={inputId} className="text-xs font-medium text-foreground">
            {label} {props.required ? <span className="text-destructive">*</span> : null}
          </label>
        ) : null}
        <div className="relative flex items-center">
          {leftIcon ? (
            <div className="pointer-events-none absolute left-3 flex items-center text-muted-foreground">
              {leftIcon}
            </div>
          ) : null}
          <Input
            id={inputId}
            ref={ref}
            className={cn(
              leftIcon && "pl-9",
              rightIcon && "pr-9",
              error && "border-destructive focus-visible:ring-destructive",
              className,
            )}
            {...props}
          />
          {rightIcon ? (
            <div className="absolute right-3 flex items-center text-muted-foreground">
              {rightIcon}
            </div>
          ) : null}
        </div>
        {error ? (
          <span className="text-xs text-destructive">{error}</span>
        ) : helperText ? (
          <span className="text-xs text-muted-foreground">{helperText}</span>
        ) : null}
      </div>
    );
  },
);
LabeledInput.displayName = "LabeledInput";
