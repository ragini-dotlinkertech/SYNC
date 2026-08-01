import { BrowserRouter } from "react-router-dom";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { SEOProvider } from "@/lib/seo";
import { AppRoutes } from "@/routes";

export function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <SEOProvider>
          <AppRoutes />
        </SEOProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
