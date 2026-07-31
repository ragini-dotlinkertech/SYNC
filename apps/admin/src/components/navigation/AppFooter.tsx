import { APP_NAME } from "@/constants/navigation";

export function AppFooter() {
  return (
    <footer className="border-t border-border px-4 py-4 lg:px-6">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
        </p>
        <p className="flex items-center gap-3">
          <span>v0.1.0 · Admin Portal</span>
          <span className="hidden sm:inline">Accra, Ghana</span>
        </p>
      </div>
    </footer>
  );
}
