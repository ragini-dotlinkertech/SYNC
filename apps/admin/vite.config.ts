import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type UserConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig(async ({ command, mode }): Promise<UserConfig> => {
  const loadedEnv = loadEnv(mode, process.cwd(), "VITE_");
  const envDefine: Record<string, string> = {};
  for (const [key, value] of Object.entries(loadedEnv)) {
    envDefine[`import.meta.env.${key}`] = JSON.stringify(value);
  }

  const plugins = [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
      server: { entry: "server" },
      importProtection: {
        behavior: "error",
        client: {
          files: ["**/server/**"],
          specifiers: ["server-only"],
        },
      },
      // Admin is served at /admin behind the Landing gateway (see
      // apps/landing/middleware.ts) rather than at its own domain root.
      router: { basepath: "/admin" },
      client: { base: "/admin/" },
    }),
    viteReact(),
  ];

  if (command === "build") {
    const { nitro } = await import("nitro/vite");
    // Vercel sets VERCEL=1 during its build; fall back to Cloudflare Pages otherwise.
    // NITRO_PRESET lets local tooling (e.g. `vite preview`, which can't run the
    // cloudflare-module output directly) request a plain Node server build instead.
    const preset = process.env.VERCEL ? "vercel" : process.env.NITRO_PRESET || "cloudflare-module";
    plugins.push(nitro({ preset }));
  }

  return {
    // Drives import.meta.env.BASE_URL (used by SidebarNav.tsx/__root.tsx for
    // basepath-aware asset URLs) — the tanstackStart plugin's own
    // `client.base` option above does NOT set this; only Vite's top-level
    // `base` does.
    base: "/admin/",
    define: envDefine,
    resolve: {
      alias: { "@": `${process.cwd()}/src` },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
      ignoreOutdatedRequests: true,
    },
    server: {
      host: "::",
      port: 8081,
      strictPort: true,
    },
    plugins,
  };
});
