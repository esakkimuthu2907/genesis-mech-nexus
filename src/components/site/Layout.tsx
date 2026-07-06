import type { ReactNode } from "react";
import { SiteSidebar } from "./Sidebar";
import { MechBackdrop } from "./MechBackdrop";
import { TopBar } from "./TopBar";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex w-full relative">
      <MechBackdrop />
      <SiteSidebar />
      <main className="flex-1 lg:ml-64 min-w-0 relative z-10">
        <TopBar />
        {children}
      </main>
    </div>
  );
}

