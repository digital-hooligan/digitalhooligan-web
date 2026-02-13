"use client";

import React, { useEffect } from "react";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

function getDigest(e: unknown): string | undefined {
  if (!e || typeof e !== "object") return undefined;
  const rec = e as Record<string, unknown>;
  const d = rec["digest"];
  return typeof d === "string" ? d.slice(0, 200) : undefined;
}

export default function GlobalError({ error, reset }: Props) {
  useEffect(() => {
    const payload = {
      // client-safe: short message only; redaction occurs server-side too
      message: String(error?.message ?? "unknown client error").slice(0, 500),
      digest: getDigest(error),
      path:
        typeof window !== "undefined" ? window.location.pathname : undefined,
    };

    fetch("/api/observability/client-error", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {
      // under no circumstances should console.* be used  here
    });
  }, [error]);

  return (
    <html>
      <body style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
        <h1>Something went wrong</h1>
        <p>We’ve recorded this error for review.</p>
        <button onClick={() => reset()} style={{ padding: "8px 12px" }}>
          Try again
        </button>
      </body>
    </html>
  );
}
