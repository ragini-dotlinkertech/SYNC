import type { PlatformRole, AppId, Session } from "@sync-platform/types";

export interface LoginCredentials {
  email: string;
  password: string;
}

/** Lab Partner application payload — registration is Lab Partner-only, per platform architecture. */
export interface LabPartnerApplicationPayload {
  businessName: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  addressLine: string;
  city: string;
  region: string;
  labName: string;
  licenseNumber: string;
  services: string[];
  collectionAvailable: boolean;
  homeCollectionAvailable: boolean;
  workingHours: string;
  documents?: File[];
}

export interface LoginResult {
  otpRequired: boolean;
}

export interface RegisterResult {
  applicationId: string;
}

/**
 * Backend-agnostic identity/session contract. One mock implementation today
 * (see mock-service.ts); a real NestJS-JWT-backed implementation later
 * satisfies the same shape — consuming apps never change. This contract is
 * frozen: extend individual method behavior, don't add new methods casually.
 */
export interface AuthService {
  login(credentials: LoginCredentials): Promise<LoginResult>;
  register(payload: LabPartnerApplicationPayload): Promise<RegisterResult>;
  verifyOTP(code: string): Promise<Session>;
  forgotPassword(email: string): Promise<void>;
  resetPassword(token: string, newPassword: string): Promise<void>;
  refresh(): Promise<Session>;
  getSession(): Session | null;
  logout(): void;
  hasPermission(allowedRoles: PlatformRole[]): boolean;
  getCurrentPortal(): AppId | null;
}
