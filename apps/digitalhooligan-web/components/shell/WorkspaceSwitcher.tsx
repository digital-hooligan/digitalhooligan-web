"use client";

import * as React from "react";

type Workspace = {
  id: string;
  name: string;
};

const STUB_WORKSPACES: Workspace[] = [
  { id: "ws_001", name: "Invariant — Internal" },
  { id: "ws_002", name: "OpsOS Sandbox" },
  { id: "ws_003", name: "Demo Workspace" },
];

export function WorkspaceSwitcher() {
  const [open, setOpen] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState(
    STUB_WORKSPACES[0]?.id ?? "",
  );
  const selected =
    STUB_WORKSPACES.find((w) => w.id === selectedId) ?? STUB_WORKSPACES[0];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className="font-medium">Workspace (Preview)</span>
        <span className="text-xs opacity-70">{selected?.name ?? "Select"}</span>
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-80 rounded-xl border bg-white p-3 shadow-sm"
        >
          <div className="mb-2">
            <div className="text-sm font-semibold">
              Select Workspace (UI Preview — No Data Separation)
            </div>
            <div className="mt-1 text-xs opacity-70">
              Switching workspaces only changes UI state in this preview. No
              data separation or access control is enforced.
            </div>
          </div>

          <div className="space-y-1">
            {STUB_WORKSPACES.map((w) => {
              const active = w.id === selectedId;
              return (
                <button
                  key={w.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setSelectedId(w.id);
                    setOpen(false);
                  }}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm ${
                    active ? "border" : "hover:border hover:opacity-90"
                  }`}
                >
                  {w.name}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg border px-3 py-2 text-sm"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
