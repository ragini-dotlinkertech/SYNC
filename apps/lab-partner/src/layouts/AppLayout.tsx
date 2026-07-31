import React from 'react';
import { Outlet } from 'react-router-dom';
import { Toaster } from '@sync-platform/ui';
import { Sidebar } from './Sidebar';
import { TopNav } from './TopNav';

export const AppLayout: React.FC = () => {
  return (
    <div className="flex h-[100dvh] w-full max-w-full overflow-hidden bg-zinc-50 dark:bg-zinc-950 font-sans antialiased text-zinc-900 dark:text-zinc-100">
      {/* Toast Notification Mount */}
      <Toaster position="top-right" richColors closeButton />

      {/* Collapsible Left Sidebar / Mobile Drawer */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden min-h-0">
        {/* Top Navbar */}
        <TopNav />

        {/* Dynamic Route View */}
        <main className="flex-1 overflow-y-auto p-3 sm:p-5 md:p-8 max-w-7xl w-full mx-auto space-y-6 min-h-0 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
