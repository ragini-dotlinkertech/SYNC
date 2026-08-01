import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import { PRODUCT_NAME } from "@sync-platform/config";
import {
  Button,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@sync-platform/ui";
import { LANDING_ROUTES } from "@/constants/routes";
import { PRIMARY_NAV, CROSS_APP_LINKS } from "@/constants/navigation";

function navLinkClassName({ isActive }: { isActive: boolean }) {
  return isActive
    ? "text-sm font-medium text-foreground"
    : "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to={LANDING_ROUTES.home}
          className="font-display text-lg font-semibold text-foreground"
        >
          {PRODUCT_NAME}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {PRIMARY_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClassName} end={item.to === "/"}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button asChild variant="ghost" size="sm">
            <a href={CROSS_APP_LINKS.adminSignIn}>Sign In</a>
          </Button>
          <Button asChild size="sm">
            <Link to={LANDING_ROUTES.register}>Get Started</Link>
          </Button>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>{PRODUCT_NAME}</SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col gap-4">
              {PRIMARY_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={navLinkClassName}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-2 border-t border-border pt-6">
              <Button asChild variant="outline" onClick={() => setMobileOpen(false)}>
                <a href={CROSS_APP_LINKS.adminSignIn}>Sign In</a>
              </Button>
              <Button asChild onClick={() => setMobileOpen(false)}>
                <Link to={LANDING_ROUTES.register}>Get Started</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
