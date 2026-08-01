import type { AuthUser, PlatformRole } from "@sync-platform/types";

export interface AdminUser extends AuthUser {
  role: PlatformRole;
}

export const CURRENT_ADMIN_USER: AdminUser = {
  id: "ADM-0042",
  displayName: "Adjoa Danso",
  email: "demo-admin@synkhealth.com",
  role: "admin",
};

/** Intentionally fake credentials for demo/presentation logins only. */
export const ADMIN_DEMO_CREDENTIALS = {
  email: "demo-admin@synkhealth.com",
  password: "Demo@12345",
  otp: "123456",
};
