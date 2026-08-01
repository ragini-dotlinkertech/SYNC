import { useEffect, useMemo, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, ChevronLeft } from "lucide-react";
import {
  NAV_ITEMS,
  DEFAULT_EXPANDED_GROUP,
  APP_NAME,
  type NavEntry,
  type NavLink,
} from "@/constants/navigation";
import { cn } from "@sync-platform/ui";
import { Button } from "@sync-platform/ui";
import { hasAccess } from "@sync-platform/permissions";
import { useAuthStore } from "@/store/auth";

const EXPANDED_GROUP_STORAGE_KEY = "sync-admin:sidebar-expanded-group";

interface SidebarNavProps {
  collapsed: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
}

function isLinkActive(item: NavLink, pathname: string) {
  return pathname === item.to || pathname.startsWith(`${item.to}/`);
}

function NavLinkRow({
  item,
  active,
  collapsed,
  indented,
  onNavigate,
}: {
  item: NavLink;
  active: boolean;
  collapsed: boolean;
  indented?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      title={collapsed ? item.label : undefined}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative flex h-10 items-center gap-3 rounded-[10px] px-3 text-[14px] font-medium transition-colors duration-150",
        active
          ? "bg-sidebar-accent/70 text-sidebar-accent-foreground"
          : "text-muted-foreground hover:bg-sidebar-accent/40 hover:text-foreground",
        collapsed && "justify-center px-0",
        indented && !collapsed && "pl-9",
      )}
    >
      {active && !collapsed ? (
        <span
          className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-primary"
          aria-hidden
        />
      ) : null}
      <item.icon
        className={cn("size-[18px] shrink-0", active ? "text-primary" : "text-current")}
        aria-hidden
      />
      {!collapsed ? <span className="truncate">{item.label}</span> : null}
    </Link>
  );
}

export function SidebarNav({ collapsed, onToggle, onNavigate }: SidebarNavProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const role = useAuthStore((s) => s.user?.role);

  // Sidebar items are permission-driven: a group disappears entirely once
  // none of its links are visible to the current role.
  const visibleNavItems = useMemo(() => {
    return NAV_ITEMS.filter((entry) => hasAccess(role, entry.roles))
      .map((entry) =>
        entry.type === "group"
          ? { ...entry, items: entry.items.filter((item) => hasAccess(role, item.roles)) }
          : entry,
      )
      .filter((entry) => entry.type !== "group" || entry.items.length > 0);
  }, [role]);

  const activeGroupKey = useMemo(() => {
    for (const entry of visibleNavItems) {
      if (entry.type === "group" && entry.items.some((item) => isLinkActive(item, pathname))) {
        return entry.key;
      }
    }
    return null;
  }, [visibleNavItems, pathname]);

  const [expandedKey, setExpandedKey] = useState<string | null>(() => {
    if (typeof window === "undefined") return DEFAULT_EXPANDED_GROUP;
    return window.localStorage.getItem(EXPANDED_GROUP_STORAGE_KEY) ?? DEFAULT_EXPANDED_GROUP;
  });

  // The active page's parent group always takes priority over the remembered state.
  useEffect(() => {
    if (activeGroupKey) setExpandedKey(activeGroupKey);
  }, [activeGroupKey]);

  function toggleGroup(key: string) {
    setExpandedKey((prev) => {
      const next = prev === key ? null : key;
      if (typeof window !== "undefined") {
        window.localStorage.setItem(EXPANDED_GROUP_STORAGE_KEY, next ?? "");
      }
      return next;
    });
  }

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "flex h-full flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        collapsed ? "w-[72px]" : "w-[264px]",
      )}
    >
      <div
        className={cn("flex h-[72px] items-center gap-3 px-4", collapsed && "justify-center px-0")}
      >
        {!collapsed ? (
          <img
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt={APP_NAME}
            className="h-11 w-auto object-contain"
          />
        ) : (
          <img
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt={APP_NAME}
            className="h-8 w-auto object-contain"
          />
        )}
        {!collapsed ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            aria-label="Collapse sidebar"
            className="ml-auto hidden size-7 text-muted-foreground lg:inline-flex"
          >
            <ChevronLeft className="size-4" aria-hidden />
          </Button>
        ) : null}
      </div>

      <div className="scrollbar-hide flex-1 overflow-y-auto px-3 pb-4">
        <ul className="mb-4 space-y-1">
          {visibleNavItems
            .filter((entry): entry is NavLink => entry.type === "link")
            .map((item) => (
              <li key={item.to}>
                <NavLinkRow
                  item={item}
                  active={isLinkActive(item, pathname)}
                  collapsed={collapsed}
                  onNavigate={onNavigate}
                />
              </li>
            ))}
        </ul>

        {!collapsed ? (
          <div className="mb-3 h-px bg-sidebar-border" aria-hidden />
        ) : (
          <div className="mx-auto mb-3 h-px w-6 bg-sidebar-border" aria-hidden />
        )}

        {visibleNavItems
          .filter((entry): entry is Extract<NavEntry, { type: "group" }> => entry.type === "group")
          .map((group) => {
            const isOpen = expandedKey === group.key;
            return (
              <div key={group.key} className="mb-1 last:mb-0">
                {collapsed ? (
                  <ul className="space-y-1">
                    {group.items.map((item) => (
                      <li key={item.to}>
                        <NavLinkRow
                          item={item}
                          active={isLinkActive(item, pathname)}
                          collapsed={collapsed}
                          onNavigate={onNavigate}
                        />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.key)}
                      aria-expanded={isOpen}
                      className="flex h-10 w-full items-center justify-between rounded-[10px] px-3 text-[11px] font-semibold uppercase tracking-[0.09em] text-muted-foreground transition-colors duration-150 hover:text-foreground"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={cn(
                          "size-3.5 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          isOpen && "rotate-180",
                        )}
                        aria-hidden
                      />
                    </button>
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                      )}
                    >
                      <div className="overflow-hidden">
                        <ul className="space-y-1 pb-2 pt-1">
                          {group.items.map((item) => (
                            <li key={item.to}>
                              <NavLinkRow
                                item={item}
                                active={isLinkActive(item, pathname)}
                                collapsed={collapsed}
                                indented
                                onNavigate={onNavigate}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
      </div>

      {collapsed ? (
        <div className="p-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            aria-label="Expand sidebar"
            className="w-full text-muted-foreground"
          >
            <ChevronLeft className="size-4 rotate-180" aria-hidden />
          </Button>
        </div>
      ) : null}
    </nav>
  );
}
