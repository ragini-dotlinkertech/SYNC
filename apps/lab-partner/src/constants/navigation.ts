import {
  LayoutDashboard,
  ClipboardList,
  FileCheck2,
  FileSpreadsheet,
  Bell,
  User,
  Settings,
  TestTube,
  CalendarClock,
  Users,
  UserCog,
} from 'lucide-react';
import { UserStaffProfile } from '../types';

export type StaffRole = UserStaffProfile['role'];

export type NavBadgeKey = 'activeOrders' | 'pendingValidation';

export interface NavLinkItem {
  type: 'link';
  label: string;
  path: string;
  icon: typeof LayoutDashboard;
  badgeKey?: NavBadgeKey;
  badgeColor?: string;
  roles?: StaffRole[];
}

export interface NavGroupItem {
  type: 'group';
  key: string;
  label: string;
  items: NavLinkItem[];
}

export type NavEntry = NavLinkItem | NavGroupItem;

// Groups establish the target information architecture (Sample Management / Patients /
// Reports / Staff / Settings) even where a group currently holds only one item — new
// pages (Today's Samples, Collection Queue, Patients, Staff, Roles, etc.) slot into
// their group as they're built, rather than triggering another reshuffle.
export const NAV_ITEMS: NavEntry[] = [
  { type: 'link', label: 'Operational Dashboard', path: '/dashboard', icon: LayoutDashboard },
  {
    type: 'link',
    label: 'Assigned Orders Queue',
    path: '/orders',
    icon: ClipboardList,
    badgeKey: 'activeOrders',
  },
  {
    type: 'group',
    key: 'sample-management',
    label: 'Sample Management',
    items: [
      { type: 'link', label: "Today's Samples", path: '/samples-today', icon: TestTube },
      { type: 'link', label: 'Collection Schedule', path: '/schedule', icon: CalendarClock },
      {
        type: 'link',
        label: 'Validated Results',
        path: '/validation',
        icon: FileCheck2,
        badgeKey: 'pendingValidation',
        badgeColor: 'bg-purple-100 text-purple-800',
        roles: ['SENIOR_LAB_TECHNOLOGIST', 'PATHOLOGIST'],
      },
    ],
  },
  {
    type: 'group',
    key: 'people',
    label: 'Patients & Staff',
    items: [
      { type: 'link', label: 'Patients', path: '/patients', icon: Users },
      { type: 'link', label: 'Staff', path: '/staff', icon: UserCog },
    ],
  },
  {
    type: 'group',
    key: 'reports',
    label: 'Reports',
    items: [
      {
        type: 'link',
        label: 'Turnaround Reports',
        path: '/reports',
        icon: FileSpreadsheet,
        roles: ['SENIOR_LAB_TECHNOLOGIST', 'PATHOLOGIST'],
      },
    ],
  },
  {
    type: 'group',
    key: 'settings',
    label: 'Settings',
    items: [
      { type: 'link', label: 'Staff Profile & License', path: '/profile', icon: User },
      { type: 'link', label: 'Notification Center', path: '/notifications', icon: Bell },
      { type: 'link', label: 'Portal Settings', path: '/settings', icon: Settings },
    ],
  },
];

export const DEFAULT_EXPANDED_GROUP = 'sample-management';
