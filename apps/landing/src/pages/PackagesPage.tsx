import { Navigate } from "react-router-dom";
import { LANDING_ROUTES } from "@/constants/routes";

/** The full Synk Check catalog now lives on the Diagnostics page — this route redirects there. */
export function PackagesPage() {
  return <Navigate to={LANDING_ROUTES.diagnostics} replace />;
}
