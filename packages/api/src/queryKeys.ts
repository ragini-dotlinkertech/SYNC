/** Builds namespaced, hierarchical React Query keys: keys("orders").detail(id) -> ["orders", "detail", id]. */
export function createQueryKeys(namespace: string) {
  return {
    all: [namespace] as const,
    lists: () => [namespace, "list"] as const,
    list: (params?: Record<string, unknown>) => [namespace, "list", params] as const,
    details: () => [namespace, "detail"] as const,
    detail: (id: string) => [namespace, "detail", id] as const,
  };
}
