import type { ReactNode } from "react";
import { useState } from "react";
import { Outlet } from "@tanstack/react-router";
import { Sheet, SheetContent, SheetTitle } from "@sync-platform/ui";
import { SidebarNav } from "@/components/navigation/SidebarNav";
import { useSidebarState } from "@/hooks/use-sidebar-state";
import { Topbar } from "@/components/navigation/Topbar";
import { AppFooter } from "@/components/navigation/AppFooter";

export function AdminLayout({ children }: { children?: ReactNode }) {
  const { collapsed, toggle } = useSidebarState();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside className="sticky top-0 hidden h-screen shrink-0 lg:block">
        <SidebarNav collapsed={collapsed} onToggle={toggle} />
      </aside>

      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SidebarNav
            collapsed={false}
            onToggle={() => setDrawerOpen(false)}
            onNavigate={() => setDrawerOpen(false)}
          />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onOpenDrawer={() => setDrawerOpen(true)} />
        <main className="flex-1 px-4 py-6 lg:px-6 lg:py-8">
          <div className="mx-auto w-full max-w-[1600px] space-y-6">{children ?? <Outlet />}</div>
        </main>
        <AppFooter />
      </div>
    </div>
  );
}
