import type { ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useAuthStore } from "@/store/auth";
import { useEffect, useState } from "react";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const navigate = useNavigate();
  // The demo session lives in localStorage, which isn't available during SSR.
  // Rendering nothing until after mount keeps the first client render
  // identical to the server-rendered HTML and avoids a hydration mismatch.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isAuthenticated) navigate({ to: "/login" });
  }, [mounted, isAuthenticated, navigate]);

  if (!mounted || !isAuthenticated) return null;
  return <>{children}</>;
}
