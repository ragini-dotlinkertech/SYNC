/**
 * Platform-level roles, spanning both portals. These decide which app(s) a
 * person can even get into — see APP_ACCESS below. Once inside the admin
 * portal, admin/manager/support are further gated per nav item (see
 * apps/admin/src/constants/navigation.ts). Lab Partner staff have their own,
 * finer-grained role taxonomy (job titles like "Senior Lab Technologist")
 * layered on top within apps/lab-partner — that's a separate facet from this.
 */
export type PlatformRole = "admin" | "manager" | "support" | "lab_partner";

export const PLATFORM_ROLE_LABELS: Record<PlatformRole, string> = {
  admin: "Admin",
  manager: "Manager",
  support: "Support",
  lab_partner: "Lab Partner",
};

export const PLATFORM_ROLES: PlatformRole[] = ["admin", "manager", "support", "lab_partner"];

export type AppId = "admin" | "lab-partner";

/** Which portal(s) each platform role can sign into. */
export const APP_ACCESS: Record<PlatformRole, AppId[]> = {
  admin: ["admin"],
  manager: ["admin"],
  support: ["admin"],
  lab_partner: ["lab-partner"],
};
