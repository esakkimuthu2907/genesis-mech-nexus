import type { ReactNode } from "react";
import { SiteSidebar } from "./Sidebar";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex w-full">
      <SiteSidebar />
      <main className="flex-1 lg:ml-64 min-w-0">
        {children}
      </main>
    </div>
  );
}
