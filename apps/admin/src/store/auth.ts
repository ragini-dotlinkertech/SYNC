import { createAuthStore } from "@sync-platform/auth";
import { CURRENT_ADMIN_USER, type AdminUser } from "@/constants/user";

export const useAuthStore = createAuthStore<AdminUser>(CURRENT_ADMIN_USER);
