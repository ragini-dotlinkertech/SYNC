import React, { useEffect, useMemo, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronLeft, ChevronRight, Shield, LogOut, X } from 'lucide-react';
import { hasAccess } from '@sync-platform/permissions';
import { useThemeStore } from '../store/themeStore';
import { useOrderStore } from '../store/orderStore';
import { useAuthStore } from '../store/authStore';
import {
  NAV_ITEMS,
  DEFAULT_EXPANDED_GROUP,
  type NavEntry,
  type NavLinkItem,
  type NavBadgeKey,
} from '../constants/navigation';

const EXPANDED_GROUP_STORAGE_KEY = 'synk-lab:sidebar-expanded-group';

function isLinkActive(item: NavLinkItem, pathname: string) {
  return pathname === item.path || pathname.startsWith(`${item.path}/`);
}

export const Sidebar: React.FC = () => {
  const { sidebarCollapsed, toggleSidebar, mobileSidebarOpen, setMobileSidebarOpen } = useThemeStore();
  const { orders } = useOrderStore();
  const { user, logout } = useAuthStore();
  const { pathname } = useLocation();

  const pendingValidationCount = orders.filter((o) => o.currentStatus === 'VALIDATION_PENDING').length;
  const activeOrdersCount = orders.filter((o) => o.currentStatus !== 'COMPLETED' && o.currentStatus !== 'CANCELLED').length;

  const badgeValues: Record<NavBadgeKey, number | undefined> = {
    activeOrders: activeOrdersCount > 0 ? activeOrdersCount : undefined,
    pendingValidation: pendingValidationCount > 0 ? pendingValidationCount : undefined,
  };

  // Sidebar items are permission-driven: a group disappears entirely once none of its links are visible to the current role.
  const visibleNavItems = useMemo(() => {
    return NAV_ITEMS.filter((entry) => entry.type !== 'link' || hasAccess(user?.role, entry.roles))
      .map((entry) =>
        entry.type === 'group'
          ? { ...entry, items: entry.items.filter((item) => hasAccess(user?.role, item.roles)) }
          : entry,
      )
      .filter((entry) => entry.type !== 'group' || entry.items.length > 0);
  }, [user?.role]);

  const activeGroupKey = useMemo(() => {
    for (const entry of visibleNavItems) {
      if (entry.type === 'group' && entry.items.some((item) => isLinkActive(item, pathname))) {
        return entry.key;
      }
    }
    return null;
  }, [visibleNavItems, pathname]);

  const [expandedKey, setExpandedKey] = useState<string | null>(() => {
    if (typeof window === 'undefined') return DEFAULT_EXPANDED_GROUP;
    return window.localStorage.getItem(EXPANDED_GROUP_STORAGE_KEY) ?? DEFAULT_EXPANDED_GROUP;
  });

  useEffect(() => {
    if (activeGroupKey) setExpandedKey(activeGroupKey);
  }, [activeGroupKey]);

  function toggleGroup(key: string) {
    setExpandedKey((prev) => {
      const next = prev === key ? null : key;
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(EXPANDED_GROUP_STORAGE_KEY, next ?? '');
      }
      return next;
    });
  }

  const renderLink = (item: NavLinkItem, isCollapsed: boolean, isMobile: boolean, indented?: boolean) => {
    const Icon = item.icon;
    const badge = item.badgeKey ? badgeValues[item.badgeKey] : undefined;
    return (
      <NavLink
        key={item.path}
        to={item.path}
        onClick={() => isMobile && setMobileSidebarOpen(false)}
        className={({ isActive }) =>
          `relative flex items-center gap-3 py-2.5 sm:py-2 text-xs font-semibold transition-colors border-l-[3px] ${
            isActive
              ? 'bg-brand-50 dark:bg-brand-950/40 border-brand-600 text-brand-800 dark:text-brand-300'
              : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-200'
          } ${isCollapsed ? 'justify-center px-0' : 'px-3'} ${indented && !isCollapsed ? 'pl-8' : ''}`
        }
        title={isCollapsed ? item.label : undefined}
      >
        {({ isActive }) => (
          <>
            <Icon className="w-4 h-4 flex-shrink-0" />
            {!isCollapsed && <span className="truncate flex-1">{item.label}</span>}
            {!isCollapsed && badge !== undefined && (
              <span
                className={`px-1.5 py-0.5 text-[10px] rounded-full font-bold ${
                  isActive ? 'bg-brand-100 dark:bg-brand-900/60 text-brand-800 dark:text-brand-300' : item.badgeColor || 'bg-brand-100 text-brand-800'
                }`}
              >
                {badge}
              </span>
            )}
          </>
        )}
      </NavLink>
    );
  };

  const renderNavContent = (isMobile: boolean = false) => {
    const isCollapsed = isMobile ? false : sidebarCollapsed;

    return (
      <div className="flex flex-col h-full bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800">
        {/* Brand Header */}
        <div className="h-16 px-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between flex-shrink-0 bg-white dark:bg-zinc-900">
          {!isCollapsed ? (
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Synk Health" className="h-10 w-auto object-contain" />
          ) : (
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Synk Health" className="h-8 w-auto object-contain mx-auto" />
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
          <div className="p-3 mx-3 my-2.5 bg-brand-50 dark:bg-zinc-800/60 rounded-lg border border-brand-200/70 dark:border-zinc-700/60 flex items-center gap-2 text-xs flex-shrink-0">
            <Shield className="w-4 h-4 text-brand-700 dark:text-brand-400 flex-shrink-0" />
            <div className="overflow-hidden">
              <p className="font-medium text-zinc-800 dark:text-zinc-200 truncate">{user.facility.name}</p>
              <p className="text-[10px] text-zinc-400 truncate">AHPC Lic: {user.licenseNumber}</p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="scrollbar-hide flex-1 p-2 space-y-1 overflow-y-auto">
          {visibleNavItems
            .filter((entry): entry is NavLinkItem => entry.type === 'link')
            .map((item) => renderLink(item, isCollapsed, isMobile))}

          {visibleNavItems.some((entry) => entry.type === 'group') ? (
            isCollapsed ? null : (
              <div className="!mt-3 mb-1 h-px bg-zinc-100 dark:bg-zinc-800" aria-hidden />
            )
          ) : null}

          {visibleNavItems
            .filter((entry): entry is Extract<NavEntry, { type: 'group' }> => entry.type === 'group')
            .map((group) => {
              const isOpen = expandedKey === group.key;
              return (
                <div key={group.key}>
                  {isCollapsed ? (
                    group.items.map((item) => renderLink(item, isCollapsed, isMobile))
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.key)}
                        aria-expanded={isOpen}
                        className="flex h-9 w-full items-center justify-between rounded-lg px-3 text-[10px] font-bold uppercase tracking-[0.08em] text-zinc-400 dark:text-zinc-500 transition-colors hover:text-zinc-700 dark:hover:text-zinc-300"
                      >
                        <span>{group.label}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <div
                        className={`grid transition-[grid-template-rows] duration-200 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                      >
                        <div className="overflow-hidden">
                          <div className="space-y-1 pb-1 pt-0.5">
                            {group.items.map((item) => renderLink(item, isCollapsed, isMobile, true))}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
        </nav>

        {/* Footer Profile User Card */}
        <div className="p-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between flex-shrink-0">
          {!isCollapsed && user ? (
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-7 h-7 rounded-full bg-brand-600 flex items-center justify-center font-semibold text-xs text-white flex-shrink-0">
                {user.displayName.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">{user.displayName}</p>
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
