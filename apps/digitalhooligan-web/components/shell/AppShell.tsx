import * as React from "react";
import { TopBar } from "./TopBar";
import { SidebarNav } from "./SidebarNav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <TopBar />
      <div className="flex min-h-[calc(100vh-56px)]">
        <SidebarNav />
        <main className="flex-1 p-4">{children}</main>
      </div>
    </div>
  );
}
