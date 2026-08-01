export type { AuthUser } from "@sync-platform/types";
export { createAuthStore } from "./store";
export type { AuthState } from "./store";
export { GoogleLoginButton } from "./GoogleLoginButton";

export type {
  AuthService,
  LoginCredentials,
  LoginResult,
  RegisterResult,
  LabPartnerApplicationPayload,
} from "./service";
export { createMockAuthService } from "./mock-service";

import { createMockAuthService } from "./mock-service";
/** Shared singleton — all three apps consume this same instance. */
export const authService = createMockAuthService();
