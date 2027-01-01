import { Outlet } from "react-router";

import { AppHeader } from "@/components/app-header";

/** The header, the page and the footer. */
export function AppLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <AppHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6">
        <Outlet />
      </main>
      <footer className="border-t-theme border-border">
        <p className="mx-auto max-w-5xl px-4 py-6 text-sm text-muted-foreground sm:px-6">
          Built with{" "}
          <a href="https://loadout-ui.web.app" className="focus-ring rounded-theme-xs underline">
            Loadout UI
          </a>
        </p>
      </footer>
    </div>
  );
}
