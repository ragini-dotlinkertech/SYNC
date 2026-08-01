const DEFAULT_SESSION_STORAGE_KEY = "sync-platform:session";

/**
 * Per-origin localStorage today — each app's own session, not shared across
 * ports/origins. A real backend's Set-Cookie (scoped to a shared parent
 * domain) replaces this later without changing AuthService's callers.
 *
 * `storageKey` lets each consumer (e.g. one per app) scope its session under
 * its own key; it defaults to the shared key used by the singleton
 * `authService` below.
 */
export function readStoredSession<T>(storageKey: string = DEFAULT_SESSION_STORAGE_KEY): T | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(storageKey);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function writeStoredSession(
  session: unknown,
  storageKey: string = DEFAULT_SESSION_STORAGE_KEY,
): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey, JSON.stringify(session));
}

export function clearStoredSession(storageKey: string = DEFAULT_SESSION_STORAGE_KEY): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(storageKey);
}
