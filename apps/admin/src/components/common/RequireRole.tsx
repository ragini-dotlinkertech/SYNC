import type { ReactNode } from "react";
import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { hasAccess } from "@sync-platform/permissions";
import type { PlatformRole } from "@sync-platform/types";
import { useAuthStore } from "@/store/auth";

/** Route-level guard — hides the page (and bounces home) if the signed-in role isn't listed. */
export function RequireRole({ roles, children }: { roles: PlatformRole[]; children: ReactNode }) {
  const role = useAuthStore((s) => s.user?.role);
  const navigate = useNavigate();
  const allowed = hasAccess(role, roles);

  useEffect(() => {
    if (!allowed) navigate({ to: "/home" });
  }, [allowed, navigate]);

  if (!allowed) return null;
  return <>{children}</>;
}
