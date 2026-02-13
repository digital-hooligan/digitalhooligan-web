"use client";

import * as React from "react";

export function NotificationsPlaceholder() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        title="Notifications (Preview — Not Connected)"
        onClick={() => setOpen((v) => !v)}
        className="rounded-lg border px-3 py-2 text-sm"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        Notifications
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-72 rounded-xl border bg-white p-3 shadow-sm"
        >
          <div className="text-sm font-semibold">Notifications</div>
          <div className="mt-1 text-xs opacity-70">
            Preview — Not Connected. No listeners, polling, or event bus is
            active.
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
