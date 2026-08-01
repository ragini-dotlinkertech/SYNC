export type Environment = "development" | "staging" | "production";

/**
 * Portable across bundlers — takes whatever env-var string the calling app
 * already reads (e.g. import.meta.env.MODE) instead of reaching into a
 * global itself, so this package has no dependency on Vite/Node globals.
 */
export function resolveEnvironment(value: string | undefined): Environment {
  if (value === "production") return "production";
  if (value === "staging") return "staging";
  return "development";
}
