/**
 * True if `role` is included in `allowed`. An omitted or empty `allowed`
 * list means "everyone" — most nav items/routes have no restriction.
 *
 * Generic over the role type so each app can use its own role vocabulary
 * (e.g. admin's platform roles vs. lab-partner's staff-title roles) with the
 * same primitive — mirrors how @sync-platform/auth's createAuthStore<TUser>
 * lets each app supply its own user shape.
 */
export function hasAccess<TRole extends string>(
  role: TRole | null | undefined,
  allowed?: TRole[],
): boolean {
  if (!allowed || allowed.length === 0) return true;
  if (!role) return false;
  return allowed.includes(role);
}

/** Marker interface for anything (a nav item, a route) that can be role-gated. */
export interface RoleGated<TRole extends string> {
  /** Roles allowed to see/use this. Omitted means everyone. */
  roles?: TRole[];
}
