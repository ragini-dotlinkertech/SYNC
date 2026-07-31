import type { ReactNode } from "react";
import { Bell } from "lucide-react";
import { Button } from "../../primitives/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../primitives/dropdown-menu";
import { cn } from "../../lib/utils";

export interface NotificationsMenuProps<T> {
  items: T[];
  keyExtractor: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  unreadCount?: number;
  label?: string;
  emptyMessage?: string;
  align?: "start" | "center" | "end";
  contentClassName?: string;
}

/** Shared notification bell + dropdown shell. Callers control item content via renderItem to preserve their own visual language. */
export function NotificationsMenu<T>({
  items,
  keyExtractor,
  renderItem,
  unreadCount = 0,
  label = "Notifications",
  emptyMessage = "No notifications yet.",
  align = "end",
  contentClassName,
}: NotificationsMenuProps<T>) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={label} className="relative">
          <Bell className="size-4" aria-hidden />
          {unreadCount > 0 ? (
            <span className="absolute right-2 top-2 size-1.5 rounded-full bg-destructive" />
          ) : null}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className={cn("w-72 sm:w-80", contentClassName)}>
        <DropdownMenuLabel className="flex items-center justify-between gap-2">
          <span>{label}</span>
          {unreadCount > 0 ? (
            <span className="text-xs font-semibold text-primary">{unreadCount} unread</span>
          ) : null}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="max-h-72 overflow-y-auto">
          {items.length === 0 ? (
            <p className="px-2 py-3 text-xs text-muted-foreground">{emptyMessage}</p>
          ) : (
            items.map((item) => <div key={keyExtractor(item)}>{renderItem(item)}</div>)
          )}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
