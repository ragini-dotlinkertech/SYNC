import type { AuthUser } from "@sync-platform/auth";
import type { PlatformRole } from "@sync-platform/permissions";

export interface AdminUser extends AuthUser {
  name: string;
  role: PlatformRole;
}

export const CURRENT_ADMIN_USER: AdminUser = {
  id: "ADM-0042",
  name: "Adjoa Danso",
  email: "admin@synk.gh",
  role: "admin",
};
