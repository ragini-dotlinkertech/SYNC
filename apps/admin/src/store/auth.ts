import { createAuthStore } from "@sync-platform/auth";
import { CURRENT_ADMIN_USER, ADMIN_DEMO_CREDENTIALS, type AdminUser } from "@/constants/user";

export const useAuthStore = createAuthStore<AdminUser>({
  demoAccount: {
    user: CURRENT_ADMIN_USER,
    email: ADMIN_DEMO_CREDENTIALS.email,
    password: ADMIN_DEMO_CREDENTIALS.password,
    otp: ADMIN_DEMO_CREDENTIALS.otp,
  },
  storageKey: "sync-admin:session",
});
