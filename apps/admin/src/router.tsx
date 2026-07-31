import { createQueryClient } from "@sync-platform/api";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // Preserves this app's original React Query defaults (no custom overrides previously set).
  const queryClient = createQueryClient({
    queries: { staleTime: 0, retry: 3, refetchOnWindowFocus: true },
  });

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
