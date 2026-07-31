import { Moon, Sun } from "lucide-react";
import { Button } from "../../primitives/button";

export interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  className?: string;
}

/** Shared light/dark toggle button used in both apps' top bars. */
export function ThemeToggle({ isDark, onToggle, className }: ThemeToggleProps) {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onToggle}
      aria-label="Toggle theme"
      className={className}
    >
      {isDark ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
    </Button>
  );
}
