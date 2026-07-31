/**
 * Minimal shape every app's user profile must satisfy to work with
 * createAuthStore. Apps define their own richer profile type (e.g. with a
 * facility, license number, avatar) — it just needs these three fields.
 */
export interface AuthUser {
  id: string;
  email: string;
  role: string;
}
