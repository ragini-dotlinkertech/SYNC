import { useNavigate } from "@tanstack/react-router";
import { Menu, Settings, User } from "lucide-react";
import { Button, NotificationsMenu, UserMenu, ThemeToggle } from "@sync-platform/ui";
import { PLATFORM_ROLE_LABELS } from "@sync-platform/config";
import { useAuthStore } from "@/store/auth";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { useTheme } from "@/hooks/use-theme";
import { initials } from "@/utils/format";

const NOTIFICATIONS = [
  { id: "n1", title: "3 lab results pending review", time: "10 min ago" },
  { id: "n2", title: "Payment gateway latency elevated", time: "1 hr ago" },
  { id: "n3", title: "12 subscriptions renew tomorrow", time: "4 hrs ago" },
];

export function Topbar({ onOpenDrawer }: { onOpenDrawer: () => void }) {
  const { theme, toggle } = useTheme();
  const logout = useAuthStore((s) => s.logout);
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const handleSignOut = () => {
    logout();
    navigate({ to: "/login" });
  };

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center gap-3 border-b border-border/60 bg-linear-to-r from-primary-soft/60 via-background/80 to-background/80 px-4 backdrop-blur-xl lg:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onOpenDrawer}
        aria-label="Open navigation"
      >
        <Menu className="size-5" aria-hidden />
      </Button>

      <div className="hidden min-w-0 md:block">
        <Breadcrumbs />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <ThemeToggle isDark={theme === "dark"} onToggle={toggle} />

        <NotificationsMenu
          items={NOTIFICATIONS}
          keyExtractor={(n) => n.id}
          unreadCount={NOTIFICATIONS.length}
          renderItem={(n) => (
            <div className="flex flex-col items-start gap-0.5 rounded-sm px-2 py-1.5 text-sm hover:bg-accent">
              <span className="text-sm">{n.title}</span>
              <span className="text-xs text-muted-foreground">{n.time}</span>
            </div>
          )}
        />

        <UserMenu
          name={user?.displayName ?? "Signed out"}
          subtitle={user ? `${user.email} · ${PLATFORM_ROLE_LABELS[user.role]}` : undefined}
          avatarFallback={user ? initials(user.displayName) : "?"}
          actions={[
            {
              key: "profile",
              label: "Profile",
              icon: <User className="size-4" aria-hidden />,
              onClick: () => navigate({ to: "/settings" }),
            },
            {
              key: "security",
              label: "Security",
              icon: <Settings className="size-4" aria-hidden />,
              onClick: () => navigate({ to: "/settings" }),
            },
          ]}
          onSignOut={handleSignOut}
        />
      </div>
    </header>
  );
}
