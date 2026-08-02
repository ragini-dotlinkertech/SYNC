import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    // Served at /lab-partner behind the Landing gateway — see
    // apps/landing/middleware.ts. src/App.tsx's BrowserRouter basename and
    // every hardcoded /logo.png-style reference derive from this same value
    // via import.meta.env.BASE_URL, so it's the single source of truth.
    base: '/lab-partner/',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3001,
      strictPort: true,
    },
  };
});
