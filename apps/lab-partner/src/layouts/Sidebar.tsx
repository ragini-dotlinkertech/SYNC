import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  FileCheck2,
  FileSpreadsheet,
  Bell,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield,
  LogOut,
  X,
} from 'lucide-react';
import { hasAccess } from '@sync-platform/permissions';
import { useThemeStore } from '../store/themeStore';
import { useOrderStore } from '../store/orderStore';
import { useAuthStore } from '../store/authStore';
import { UserStaffProfile } from '../types';

type StaffRole = UserStaffProfile['role'];

export const Sidebar: React.FC = () => {
  const { sidebarCollapsed, toggleSidebar, mobileSidebarOpen, setMobileSidebarOpen } = useThemeStore();
  const { orders } = useOrderStore();
  const { user, logout } = useAuthStore();

  const pendingValidationCount = orders.filter((o) => o.currentStatus === 'VALIDATION_PENDING').length;
  const activeOrdersCount = orders.filter((o) => o.currentStatus !== 'COMPLETED' && o.currentStatus !== 'CANCELLED').length;

  const navItems: {
    label: string;
    path: string;
    icon: typeof LayoutDashboard;
    badge?: number;
    badgeColor?: string;
    roles?: StaffRole[];
  }[] = [
    {
      label: 'Operational Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      label: 'Assigned Orders Queue',
      path: '/orders',
      icon: ClipboardList,
      badge: activeOrdersCount > 0 ? activeOrdersCount : undefined,
    },
    {
      label: 'Result Validation',
      path: '/validation',
      icon: FileCheck2,
      badge: pendingValidationCount > 0 ? pendingValidationCount : undefined,
      badgeColor: 'bg-purple-100 text-purple-800',
      roles: ['SENIOR_LAB_TECHNOLOGIST', 'PATHOLOGIST'] as StaffRole[],
    },
    {
      label: 'Turnaround Reports',
      path: '/reports',
      icon: FileSpreadsheet,
      roles: ['SENIOR_LAB_TECHNOLOGIST', 'PATHOLOGIST'] as StaffRole[],
    },
    {
      label: 'Notification Center',
      path: '/notifications',
      icon: Bell,
    },
    {
      label: 'Staff Profile & License',
      path: '/profile',
      icon: User,
    },
    {
      label: 'Portal Settings',
      path: '/settings',
      icon: Settings,
    },
  ].filter((item) => hasAccess(user?.role, item.roles));

  const renderNavContent = (isMobile: boolean = false) => {
    const isCollapsed = isMobile ? false : sidebarCollapsed;

    return (
      <div className="flex flex-col h-full bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800">
        {/* Brand Header */}
        <div className="h-16 px-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between flex-shrink-0 bg-linear-to-r from-brand-50/70 via-white to-white dark:from-brand-950/30 dark:via-zinc-900 dark:to-zinc-900">
          {!isCollapsed ? (
            <img src="/logo.png" alt="Synk Health" className="h-10 w-auto object-contain" />
          ) : (
            <img src="/logo.png" alt="Synk Health" className="h-8 w-auto object-contain mx-auto" />
          )}

          {/* Toggle / Close Button */}
          {isMobile ? (
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={toggleSidebar}
              className="p-1 rounded-md text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            >
              {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* Facility Badge */}
        {!isCollapsed && user && (
          <div className="p-3 mx-3 my-2.5 bg-linear-to-br from-brand-50 to-brand-100/50 dark:from-brand-950/40 dark:to-zinc-800/60 rounded-lg border border-brand-200/70 dark:border-zinc-700/60 flex items-center gap-2 text-xs flex-shrink-0">
            <Shield className="w-4 h-4 text-brand-700 dark:text-brand-400 flex-shrink-0" />
            <div className="overflow-hidden">
              <p className="font-medium text-zinc-800 dark:text-zinc-200 truncate">{user.facility.name}</p>
              <p className="text-[10px] text-zinc-400 truncate">AHPC Lic: {user.licenseNumber}</p>
            </div>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="scrollbar-hide flex-1 p-2 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => isMobile && setMobileSidebarOpen(false)}
                className={({ isActive }) =>
                  `relative flex items-center gap-3 px-3 py-2.5 sm:py-2 rounded-lg text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-linear-to-r from-brand-700 to-brand-600 text-white shadow-sm shadow-brand-900/25'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-brand-50 dark:hover:bg-zinc-800 hover:text-brand-800 dark:hover:text-brand-300'
                  } ${isCollapsed ? 'justify-center px-0' : ''}`
                }
                title={isCollapsed ? item.label : undefined}
              >
                {({ isActive }) => (
                  <>
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    {!isCollapsed && <span className="truncate flex-1">{item.label}</span>}
                    {!isCollapsed && item.badge !== undefined && (
                      <span
                        className={`px-1.5 py-0.5 text-[10px] rounded-full font-bold ${
                          isActive ? 'bg-white/25 text-white' : item.badgeColor || 'bg-brand-100 text-brand-800'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer Profile User Card */}
        <div className="p-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between flex-shrink-0">
          {!isCollapsed && user ? (
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-7 h-7 rounded-full bg-linear-to-br from-brand-500 to-brand-700 flex items-center justify-center font-semibold text-xs text-white flex-shrink-0">
                {user.fullName.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">{user.fullName}</p>
                <p className="text-[10px] text-zinc-400 truncate">{user.role.replace(/_/g, ' ')}</p>
              </div>
            </div>
          ) : null}

          <button
            onClick={logout}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar (lg and above) */}
      <aside
        className={`hidden lg:flex relative h-full bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 flex-col transition-all duration-200 z-30 select-none ${
          sidebarCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        {renderNavContent(false)}
      </aside>

      {/* Mobile Drawer Sidebar (below lg) */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-zinc-950/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            onClick={() => setMobileSidebarOpen(false)}
          />
          {/* Drawer Content */}
          <div className="relative w-72 max-w-[80vw] h-full z-10 shadow-2xl animate-in slide-in-from-left duration-200">
            {renderNavContent(true)}
          </div>
        </div>
      )}
    </>
  );
};
