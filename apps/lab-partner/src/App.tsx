import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { createQueryClient } from '@sync-platform/api';
import { AppRoutes } from './routes';

const queryClient = createQueryClient({
  queries: { staleTime: 1000 * 60 * 5 }, // 5 mins, preserves this app's original staleTime
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* react-router's basename must not have a trailing slash; Vite's BASE_URL always does. */}
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <AppRoutes />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
