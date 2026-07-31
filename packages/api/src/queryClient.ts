import { QueryClient, type DefaultOptions } from "@tanstack/react-query";

/** Shared React Query defaults; apps can override per-field via `overrides`. */
export function createQueryClient(overrides?: DefaultOptions): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        staleTime: 1000 * 60,
        retry: 1,
        ...overrides?.queries,
      },
      mutations: {
        retry: 0,
        ...overrides?.mutations,
      },
    },
  });
}
