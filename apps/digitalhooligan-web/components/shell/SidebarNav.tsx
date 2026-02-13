"use client";

import Link from "next/link";
import * as React from "react";
import { HQ_PRIMARY_NAV_STUB } from "./moduleRegistry.stub";

const SECONDARY = [
  { id: "settings", label: "Settings", href: "/labs/hq/settings" },
  { id: "help", label: "Help", href: "/labs/hq/help" },
];

export function SidebarNav() {
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <aside
      className={`h-full border-r bg-white ${collapsed ? "w-16" : "w-64"}`}
    >
      <div className="flex h-full flex-col">
        <div className="border-b p-3">
          <div className="text-xs font-semibold opacity-70">
            {collapsed ? "HQ" : "Launch HQ"}
          </div>
        </div>

        <nav className="flex-1 p-2">
          <div className="mb-2 px-2 text-xs font-semibold opacity-60">
            {collapsed ? "NAV" : "Primary"}
          </div>
          <div className="space-y-1">
            {HQ_PRIMARY_NAV_STUB.map((n) => (
              <Link
                key={n.id}
                href={n.href}
                className="block rounded-lg border px-3 py-2 text-sm hover:opacity-90"
                title={collapsed ? n.label : undefined}
              >
                {collapsed ? n.label.slice(0, 2).toUpperCase() : n.label}
              </Link>
            ))}
          </div>

          <div className="my-4 border-t" />

          <div className="mb-2 px-2 text-xs font-semibold opacity-60">
            {collapsed ? "SYS" : "Shell"}
          </div>
          <div className="space-y-1">
            {SECONDARY.map((n) => (
              <Link
                key={n.id}
                href={n.href}
                className="block rounded-lg border px-3 py-2 text-sm hover:opacity-90"
                title={collapsed ? n.label : undefined}
              >
                {collapsed ? n.label.slice(0, 2).toUpperCase() : n.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => setCollapsed((v) => !v)}
              className="block w-full rounded-lg border px-3 py-2 text-left text-sm hover:opacity-90"
            >
              {collapsed ? ">>" : "Collapse"}
            </button>
          </div>
        </nav>
      </div>
    </aside>
  );
}
