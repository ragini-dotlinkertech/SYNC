import {
  Activity,
  BadgeDollarSign,
  Bell,
  BarChart3,
  Boxes,
  Building2,
  CreditCard,
  FileBarChart,
  FlaskConical,
  LayoutDashboard,
  LifeBuoy,
  Plug,
  Receipt,
  RefreshCw,
  RotateCcw,
  Scale,
  ScrollText,
  Settings,
  ShieldCheck,
  TestTube,
  UserCircle,
  UserCog,
  Users,
  Wallet,
} from "lucide-react";
import type { PlatformRole } from "@sync-platform/types";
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
//
// Top-level: Dashboard, Members, Orders — the highest-frequency destinations.
// Everything else is grouped into the target information architecture:
// Management / Catalogue / Operations / Insights / Administration.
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
      { type: "link", label: "Refunds", to: "/refunds", icon: RotateCcw },
      { type: "link", label: "Payouts", to: "/payouts", icon: Wallet },
    ],
  },
  {
    type: "group",
    key: "catalogue",
    label: "Catalogue",
    roles: ["admin", "manager"],
    items: [
      { type: "link", label: "Packages", to: "/packages", icon: Boxes },
      { type: "link", label: "Tests", to: "/tests", icon: TestTube },
      { type: "link", label: "Pricing", to: "/pricing", icon: BadgeDollarSign },
      { type: "link", label: "Lab Partners", to: "/labs", icon: FlaskConical },
      { type: "link", label: "Collection Centres", to: "/collection-centres", icon: Building2 },
    ],
  },
  {
    type: "group",
    key: "operations",
    label: "Operations",
    items: [
      { type: "link", label: "Support", to: "/support", icon: LifeBuoy },
      { type: "link", label: "Disputes", to: "/disputes", icon: Scale },
      { type: "link", label: "Notifications", to: "/notifications", icon: Bell },
    ],
  },
  {
    type: "group",
    key: "insights",
    label: "Insights",
    roles: ["admin"],
    items: [
      { type: "link", label: "Reports", to: "/reports", icon: FileBarChart },
      { type: "link", label: "Analytics", to: "/analytics", icon: BarChart3 },
      { type: "link", label: "Audit Logs", to: "/audit-logs", icon: ScrollText },
      { type: "link", label: "System Health", to: "/system-health", icon: Activity },
    ],
  },
  {
    type: "group",
    key: "administration",
    label: "Administration",
    items: [
      { type: "link", label: "Users", to: "/users", icon: UserCog, roles: ["admin"] },
      {
        type: "link",
        label: "Roles & Permissions",
        to: "/roles-permissions",
        icon: ShieldCheck,
        roles: ["admin"],
      },
      { type: "link", label: "Integrations", to: "/integrations", icon: Plug, roles: ["admin"] },
      { type: "link", label: "Settings", to: "/settings", icon: Settings },
      { type: "link", label: "Profile", to: "/profile", icon: UserCircle },
    ],
  },
];

export const DEFAULT_EXPANDED_GROUP = "catalogue";

export const APP_NAME = "Synk Health";
export const APP_TAGLINE = "Admin Portal";
export const CURRENCY = "GHS";
