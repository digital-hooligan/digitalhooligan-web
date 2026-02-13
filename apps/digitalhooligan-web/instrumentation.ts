import { logger } from "@/lib/observability/logger";

/**
 * Observability v0.1
 *
 * Next dev/preview can evaluate instrumentation in Edge runtime pathways.
 * Edge forbids Node APIs like process.on — and Next will fail compilation if it sees them.
 *
 * Therefore:
 * - Under no circumstances reference `process.on` directly in this file.
 * - Use globalThis indirection so Edge analyzers do not flag Node APIs.
 * - No-op safely in Edge.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getGlobalProcess(): any | undefined {
  // Access through globalThis to avoid direct `process` identifier usage in source.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (globalThis as any)?.process;
}

function isEdgeRuntime(): boolean {
  // Next sets globalThis.EdgeRuntime in Edge.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return typeof (globalThis as any).EdgeRuntime !== "undefined";
}

export async function register() {
  const runtime = isEdgeRuntime() ? "edge" : "node";

  logger.info(
    "boot.observability",
    "observability instrumentation register invoked",
    { extra: { runtime } },
    { force: true },
  );

  // Avoid double-register in hot reload scenarios
  const g = globalThis as unknown as { __dhObsRegistered?: boolean };
  if (g.__dhObsRegistered) return;
  g.__dhObsRegistered = true;

  // Edge: cannot attach Node process handlers.
  if (isEdgeRuntime()) {
    logger.info(
      "boot.observability",
      "observability instrumentation skipped (edge runtime)",
      undefined,
      { force: true },
    );
    return;
  }

  const p = getGlobalProcess();
  if (!p || typeof p.on !== "function") {
    logger.info(
      "boot.observability",
      "observability instrumentation skipped (no process.on available)",
      undefined,
      { force: true },
    );
    return;
  }

  // Node-only hooks (no direct `process.on` reference anywhere above)
  p.on("unhandledRejection", (reason: unknown) => {
    logger.error("error.unhandledRejection", "unhandled promise rejection", {
      error: reason,
    });
  });

  p.on("uncaughtException", (err: unknown) => {
    logger.fatal("error.uncaughtException", "uncaught exception", {
      error: err,
    });
  });

  logger.info(
    "boot.observability",
    "observability instrumentation registered (node runtime)",
    undefined,
    { force: true },
  );
}
