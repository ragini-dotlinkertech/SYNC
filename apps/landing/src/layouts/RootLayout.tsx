import { Outlet } from "react-router-dom";
import { Toaster } from "@sync-platform/ui";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <ScrollToTop />
      <Toaster position="top-right" richColors closeButton />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
