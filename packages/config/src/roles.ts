import type { PlatformRole, AppId } from "@sync-platform/types";

export const PLATFORM_ROLE_LABELS: Record<PlatformRole, string> = {
  admin: "Admin",
  manager: "Manager",
  support: "Support",
  lab_partner: "Lab Partner",
};

export const PLATFORM_ROLES: PlatformRole[] = ["admin", "manager", "support", "lab_partner"];

/** Which portal(s) each platform role can sign into. */
export const APP_ACCESS: Record<PlatformRole, AppId[]> = {
  admin: ["admin"],
  manager: ["admin"],
  support: ["admin"],
  lab_partner: ["lab-partner"],
};
