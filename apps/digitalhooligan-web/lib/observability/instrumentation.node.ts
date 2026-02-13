import {
  logError,
  logFatal,
  safeServerError,
} from "@/lib/observability/logger";

let installed = false;

/**
 * Node-only instrumentation hook.
 * This file intentionally uses Node APIs are not to be loaded in Edge.
 */
export function registerNodeInstrumentation() {
  if (installed) return;
  installed = true;

  process.on("uncaughtException", (err) => {
    logFatal({
      eventName: "error.uncaughtException",
      message: "uncaught exception",
      error: safeServerError(err),
      context: { source: "process" },
    });
  });

  process.on("unhandledRejection", (reason) => {
    logError({
      eventName: "error.unhandledRejection",
      message: "unhandled rejection",
      error: safeServerError(reason),
      context: { source: "process" },
    });
  });
}
