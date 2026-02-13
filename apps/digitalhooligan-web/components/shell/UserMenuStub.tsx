"use client";

import * as React from "react";

export function UserMenuStub() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="rounded-lg border px-3 py-2 text-sm"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        User
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-56 rounded-xl border bg-white p-3 shadow-sm"
        >
          <div className="text-sm font-semibold">User Menu (Stub)</div>
          <div className="mt-1 text-xs opacity-70">
            Placeholder only. No auth integration.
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
