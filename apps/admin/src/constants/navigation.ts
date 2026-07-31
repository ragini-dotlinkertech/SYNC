import {
  Activity,
  Boxes,
  CreditCard,
  FileBarChart,
  FlaskConical,
  LayoutDashboard,
  LifeBuoy,
  Receipt,
  RefreshCw,
  ScrollText,
  Settings,
  Users,
} from "lucide-react";
import type { PlatformRole } from "@sync-platform/permissions";
import type { RoleGated } from "@sync-platform/permissions";

export interface NavLink extends RoleGated<PlatformRole> {
  type: "link";
  label: string;
  to: string;
  icon: typeof Activity;
}

export interface NavGroup extends RoleGated<PlatformRole> {
  type: "group";
  key: string;
  label: string;
  items: NavLink[];
}

export type NavEntry = NavLink | NavGroup;

// roles omitted = everyone (admin/manager/support) can see it.
export const NAV_ITEMS: NavEntry[] = [
  { type: "link", label: "Dashboard", to: "/home", icon: LayoutDashboard },
  { type: "link", label: "Members", to: "/members", icon: Users, roles: ["admin", "manager"] },
  { type: "link", label: "Orders", to: "/orders", icon: Receipt },
  {
    type: "group",
    key: "management",
    label: "Management",
    roles: ["admin", "manager"],
    items: [
      { type: "link", label: "Payments", to: "/payments", icon: CreditCard },
      { type: "link", label: "Subscriptions", to: "/subscriptions", icon: RefreshCw },
    ],
  },
  {
    type: "group",
    key: "catalogue",
    label: "Catalogue",
    roles: ["admin", "manager"],
    items: [
      { type: "link", label: "Packages", to: "/packages", icon: Boxes },
      { type: "link", label: "Lab Partners", to: "/labs", icon: FlaskConical },
    ],
  },
  {
    type: "group",
    key: "insights",
    label: "Insights",
    roles: ["admin"],
    items: [
      { type: "link", label: "Reports", to: "/reports", icon: FileBarChart },
      { type: "link", label: "Audit Logs", to: "/audit-logs", icon: ScrollText },
      { type: "link", label: "System Health", to: "/system-health", icon: Activity },
    ],
  },
  {
    type: "group",
    key: "settings",
    label: "Settings",
    items: [
      { type: "link", label: "Settings", to: "/settings", icon: Settings },
      { type: "link", label: "Support", to: "/support", icon: LifeBuoy },
    ],
  },
];

export const DEFAULT_EXPANDED_GROUP = "management";

export const APP_NAME = "Synk Health";
export const APP_TAGLINE = "Admin Portal";
export const CURRENCY = "GHS";
