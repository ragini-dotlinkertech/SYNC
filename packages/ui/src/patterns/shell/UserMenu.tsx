import type { ReactNode } from "react";
import { LogOut } from "lucide-react";
import { Avatar, AvatarFallback } from "../../primitives/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../primitives/dropdown-menu";
import { cn } from "../../lib/utils";

export interface UserMenuAction {
  key: string;
  label: string;
  icon?: ReactNode;
  onClick: () => void;
}

export interface UserMenuProps {
  name: string;
  subtitle?: string;
  avatarFallback: string;
  avatarClassName?: string;
  actions?: UserMenuAction[];
  onSignOut: () => void;
  signOutLabel?: string;
  align?: "start" | "center" | "end";
}

/** Shared account-avatar dropdown shell: identity header + app-supplied actions + sign out. */
export function UserMenu({
  name,
  subtitle,
  avatarFallback,
  avatarClassName,
  actions = [],
  onSignOut,
  signOutLabel = "Sign out",
  align = "end",
}: UserMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="flex items-center gap-2 rounded-full p-0.5 transition-colors hover:bg-muted"
          aria-label="Account menu"
        >
          <Avatar className="size-8">
            <AvatarFallback
              className={cn("bg-primary-soft text-xs font-medium text-primary", avatarClassName)}
            >
              {avatarFallback}
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="w-56">
        <DropdownMenuLabel className="flex flex-col">
          <span>{name}</span>
          {subtitle ? (
            <span className="text-xs font-normal text-muted-foreground">{subtitle}</span>
          ) : null}
        </DropdownMenuLabel>
        {actions.length > 0 ? (
          <>
            <DropdownMenuSeparator />
            {actions.map((action) => (
              <DropdownMenuItem key={action.key} onClick={action.onClick}>
                {action.icon}
                {action.label}
              </DropdownMenuItem>
            ))}
          </>
        ) : null}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onSignOut}>
          <LogOut className="size-4" aria-hidden />
          {signOutLabel}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
