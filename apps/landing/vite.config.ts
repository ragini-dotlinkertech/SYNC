import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

const ADMIN_DEV = "http://localhost:8081";
const LAB_PARTNER_DEV = "http://localhost:3001";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    port: 3000,
    strictPort: true,
    // Local-dev equivalent of the production gateway (apps/landing/middleware.ts):
    // Admin and Lab Partner keep running as their own dev servers on 8081/3001,
    // but the browser only ever talks to this origin (3000). Path preserved
    // unchanged (no rewrite) since both backing apps serve themselves entirely
    // from these same prefixes — Admin's TanStack Router basepath "/admin"
    // plus Vite's top-level `base: "/admin/"` (apps/admin/vite.config.ts),
    // Lab Partner's Vite `base: "/lab-partner/"` — which both apps apply
    // consistently to every asset/module/tooling path they emit, not just
    // application routes.
    proxy: {
      "/admin": { target: ADMIN_DEV, changeOrigin: true, ws: true },
      "/lab-partner": { target: LAB_PARTNER_DEV, changeOrigin: true, ws: true },
    },
  },
});
