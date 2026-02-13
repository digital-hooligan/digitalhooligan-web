"use client";

import { useEffect } from "react";

/**
 * Observability v0.1:
 * - Client error reporting established NOT to include client stack traces.
 * - Send minimal, safe payload to server endpoint which logs via central logger.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    try {
      const payload = {
        message: error?.message || "client error",
        route:
          typeof window !== "undefined" ? window.location.pathname : undefined,
        // correlationId best-effort: read echoed header isn't directly available here,
        // so we omit unless the app surfaces it elsewhere.
      };

      const body = JSON.stringify(payload);

      // Prefer sendBeacon if available (non-blocking); fallback to fetch.
      if (typeof navigator !== "undefined" && "sendBeacon" in navigator) {
        const blob = new Blob([body], { type: "application/json" });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (navigator as any).sendBeacon("/api/observability/client-error", blob);
      } else {
        fetch("/api/observability/client-error", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body,
          keepalive: true,
        }).catch(() => {
          // Swallow; under no circumstances console.log raw error per policy posture.
        });
      }
    } catch {
      // Swallow; no further action.
    }
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-dh-carbon text-dh-text antialiased">
        <div className="mx-auto max-w-3xl p-6">
          <h1 className="text-xl font-semibold">Something went wrong</h1>
          <p className="mt-2 text-sm opacity-80">
            Try again. If this keeps happening, it has been recorded.
          </p>
          <button
            className="mt-4 rounded-md border border-white/20 px-4 py-2 text-sm hover:bg-white/10"
            onClick={() => reset()}
            type="button"
          >
            Retry
          </button>
        </div>
      </body>
    </html>
  );
}
