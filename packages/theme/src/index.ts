export const brand = {
  brand: "#0B6F72",
  brandLight: "#49BDD2",
  white: "#ffffff",
  brandInk: "#122829",
} as const;

/**
 * Breakpoints, mirrored from Tailwind's default `--breakpoint-*` scale (see
 * tokens.css — neither app overrides it, so this is the single source for
 * JS-side consumers that need the same values, e.g. matchMedia hooks).
 */
export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

/** Base spacing unit, mirrored from Tailwind's default `--spacing` scale (4px = 1 unit). */
export const spacingUnit = 4;
