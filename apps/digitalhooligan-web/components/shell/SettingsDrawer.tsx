"use client";

import * as React from "react";

type TabKey = "general" | "profile" | "appearance" | "advanced";

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: "general", label: "General (UI Only)" },
  { key: "profile", label: "Profile (UI Only)" },
  { key: "appearance", label: "Appearance (UI Only)" },
  { key: "advanced", label: "Advanced (Coming Soon)" },
];

export function SettingsDrawer() {
  const [open, setOpen] = React.useState(false);
  const [tab, setTab] = React.useState<TabKey>("general");

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-lg border px-3 py-2 text-sm"
      >
        Settings
      </button>

      {open ? (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
            <div className="flex items-start justify-between border-b p-4">
              <div>
                <div className="text-base font-semibold">Settings</div>
                <div className="mt-1 text-xs opacity-70">
                  UI Configuration Preview — No changes are persisted to server.
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border px-3 py-2 text-sm"
              >
                Close
              </button>
            </div>

            <div className="flex gap-2 overflow-x-auto border-b p-3">
              {TABS.map((t) => {
                const active = t.key === tab;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setTab(t.key)}
                    className={`whitespace-nowrap rounded-lg border px-3 py-2 text-sm ${
                      active ? "font-semibold" : "opacity-80 hover:opacity-100"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            <div className="p-4">
              {tab === "general" ? (
                <div className="text-sm">
                  <div className="font-semibold">General</div>
                  <div className="mt-1 opacity-70">Placeholder UI only.</div>
                </div>
              ) : null}

              {tab === "profile" ? (
                <div className="text-sm">
                  <div className="font-semibold">Profile</div>
                  <div className="mt-1 opacity-70">Placeholder UI only.</div>
                </div>
              ) : null}

              {tab === "appearance" ? (
                <div className="text-sm">
                  <div className="font-semibold">Appearance</div>
                  <div className="mt-1 opacity-70">
                    Placeholder UI only. Theme changes (if added later) may be
                    stored locally in the browser. No server persistence.
                  </div>
                </div>
              ) : null}

              {tab === "advanced" ? (
                <div className="text-sm">
                  <div className="font-semibold">Advanced</div>
                  <div className="mt-1 opacity-70">
                    Coming soon. No integrations, external connections, or
                    advanced controls are active in this build.
                  </div>
                </div>
              ) : null}

              <div className="mt-6 flex items-center justify-end gap-2 border-t pt-4">
                <button
                  type="button"
                  className="rounded-lg border px-3 py-2 text-sm"
                  disabled
                  aria-disabled="true"
                >
                  Save (Disabled — Not Active)
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
