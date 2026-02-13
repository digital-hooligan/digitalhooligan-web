"use client";

import * as React from "react";

export function GlobalSearch() {
  const [value, setValue] = React.useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Intentionally a no-op:
    // - no logging
    // - no telemetry
    // - no backend calls
    // - no event emission
    void value;
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md">
      <input
        aria-label="Global Search (Placeholder)"
        placeholder="Search (placeholder — no backend)"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full rounded-lg border px-3 py-2 text-sm"
      />
    </form>
  );
}
