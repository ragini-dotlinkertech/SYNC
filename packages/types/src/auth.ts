/**
 * Minimal shape every app's user profile must satisfy to work with
 * createAuthStore. Apps define their own richer profile type (e.g. with a
 * facility, license number, avatar) — it just needs these fields.
 */
export interface AuthUser {
  id: string;
  email: string;
  /** Canonical identity shown throughout the platform (topbar, greetings, etc). */
  displayName: string;
  role: string;
}

/**
 * The session an AuthService returns after a successful login/refresh.
 * `accessToken`/`refreshToken` are placeholders under the mock implementation
 * today (opaque strings) and become real JWTs when a backend replaces it —
 * consuming code never needs to know the difference.
 */
export interface Session<TUser extends AuthUser = AuthUser> {
  user: TUser;
  accessToken: string;
  refreshToken: string;
  /** Which portal this session belongs to — lets a caller redirect without deriving it separately. */
  portal: AppId;
  /** Epoch milliseconds; when the access token should be refreshed/expires. */
  expiresAt: number;
}

/**
 * Platform-level roles, spanning both portals. Once inside the admin portal,
 * admin/manager/support are further gated per nav item (see
 * apps/admin/src/constants/navigation.ts). Lab Partner staff have their own,
 * finer-grained role taxonomy (job titles like "Senior Lab Technologist")
 * layered on top within apps/lab-partner — that's a separate facet from this.
 *
 * Runtime values for this role vocabulary (labels, the full list, and which
 * app(s) each role can enter) live in @sync-platform/config/roles — this
 * file holds only the type.
 */
export type PlatformRole = "admin" | "manager" | "support" | "lab_partner";

export type AppId = "admin" | "lab-partner";
