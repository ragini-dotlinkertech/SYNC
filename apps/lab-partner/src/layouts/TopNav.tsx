import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Search, Clock, CheckCircle2, ShieldAlert, Menu } from 'lucide-react';
import {
  NotificationsMenu,
  UserMenu,
  ThemeToggle,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@sync-platform/ui';
import { useNotificationStore } from '../store/notificationStore';
import { useAuthStore } from '../store/authStore';
import { useOrderStore } from '../store/orderStore';
import { useThemeStore } from '../store/themeStore';

export const TopNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { notifications, unreadCount, markAsRead } = useNotificationStore();
  const { user, logout } = useAuthStore();
  const { setSearchQuery } = useOrderStore();
  const { toggleMobileSidebar, darkMode, toggleDarkMode } = useThemeStore();

  const [searchInput, setSearchInput] = useState('');

  // Breadcrumbs calculation
  const pathParts = location.pathname.split('/').filter(Boolean);
  const pageTitleMap: Record<string, string> = {
    dashboard: 'Operational Dashboard',
    orders: 'Assigned Orders Queue',
    order: 'Order Details',
    entry: 'Result Entry',
    validation: 'Result Validation',
    reports: 'Turnaround Reports',
    notifications: 'Notification Center',
    profile: 'Staff Profile & Credentials',
    settings: 'Portal Settings',
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchQuery(searchInput.trim());
      navigate('/orders');
    }
  };

  return (
    <header className="h-16 bg-linear-to-r from-brand-50/80 via-white to-white dark:from-brand-950/30 dark:via-zinc-900 dark:to-zinc-900 border-b border-zinc-200 dark:border-zinc-800 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 sticky top-0 z-20 flex-shrink-0">
      {/* Left Group: Mobile Menu Button + Breadcrumbs */}
      <div className="flex items-center gap-2 min-w-0 overflow-hidden">
        {/* Mobile Hamburger Drawer Trigger */}
        <button
          onClick={toggleMobileSidebar}
          className="p-1.5 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 lg:hidden flex-shrink-0"
          title="Open Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Breadcrumbs Navigation */}
        <Breadcrumb className="min-w-0 overflow-hidden">
          <BreadcrumbList className="flex-nowrap gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            <BreadcrumbItem>
              <BreadcrumbLink asChild className="flex-shrink-0 font-medium hidden xs:inline hover:text-zinc-900 dark:hover:text-zinc-200">
                <Link to="/dashboard">Portal</Link>
              </BreadcrumbLink>
              <BreadcrumbLink asChild className="flex-shrink-0 font-medium xs:hidden hover:text-zinc-900 dark:hover:text-zinc-200">
                <Link to="/dashboard">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            {pathParts.map((part, index) => {
              const isLast = index === pathParts.length - 1;
              const readableTitle = pageTitleMap[part] || part;
              return (
                <React.Fragment key={index}>
                  <BreadcrumbSeparator className="[&>svg]:w-3.5 [&>svg]:h-3.5 [&>svg]:text-zinc-300 dark:[&>svg]:text-zinc-700 flex-shrink-0" />
                  <BreadcrumbItem>
                    {isLast ? (
                      <BreadcrumbPage className="truncate font-bold text-zinc-900 dark:text-zinc-100">
                        {readableTitle}
                      </BreadcrumbPage>
                    ) : (
                      <span className="truncate hover:text-zinc-900">{readableTitle}</span>
                    )}
                  </BreadcrumbItem>
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      {/* Center Quick Search Bar */}
      <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center max-w-xs w-full relative">
        <Search className="w-4 h-4 text-zinc-400 absolute left-3 pointer-events-none" />
        <input
          type="text"
          placeholder="Search Order ID, Barcode..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 focus:bg-white"
        />
      </form>

      {/* Right Controls */}
      <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
        {/* Ghana Local Time Badge */}
        <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-50 dark:bg-zinc-800 text-[11px] font-semibold text-brand-800 dark:text-brand-300">
          <Clock className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
          <span>Accra (GMT+0)</span>
        </div>

        {/* Dark Mode Toggle */}
        <ThemeToggle isDark={darkMode} onToggle={toggleDarkMode} />

        {/* Notifications */}
        <NotificationsMenu
          items={notifications}
          keyExtractor={(n) => n.id}
          unreadCount={unreadCount}
          label="Portal Notifications"
          renderItem={(n) => (
            <div
              onClick={() => {
                markAsRead(n.id);
                if (n.orderId) navigate(`/order/${n.orderId}`);
              }}
              className={`p-2.5 rounded-lg text-xs cursor-pointer transition-colors ${
                !n.read
                  ? 'bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60'
                  : 'hover:bg-zinc-50 dark:hover:bg-zinc-800'
              }`}
            >
              <div className="flex items-start gap-2">
                {n.type === 'CRITICAL_RESULT' ? (
                  <ShieldAlert className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1 space-y-0.5 min-w-0">
                  <p className="font-semibold text-zinc-900 dark:text-zinc-100 truncate">{n.title}</p>
                  <p className="text-[11px] text-zinc-500 line-clamp-2">{n.message}</p>
                  <span className="text-[10px] text-zinc-400 block pt-0.5">{n.timestamp}</span>
                </div>
              </div>
            </div>
          )}
        />

        {/* Profile Menu */}
        <UserMenu
          name={user?.fullName ?? 'Signed out'}
          subtitle={user?.email}
          avatarFallback={user?.fullName.charAt(0) || 'E'}
          avatarClassName="bg-linear-to-br from-brand-500 to-brand-700 text-white font-bold shadow-sm shadow-brand-900/20"
          actions={[
            {
              key: 'profile',
              label: 'Staff Credentials',
              onClick: () => navigate('/profile'),
            },
            {
              key: 'settings',
              label: 'Portal Settings',
              onClick: () => navigate('/settings'),
            },
          ]}
          onSignOut={logout}
          signOutLabel="Sign Out"
        />
      </div>
    </header>
  );
};
