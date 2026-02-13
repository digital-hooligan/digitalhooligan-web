import {
  logFatal,
  logError,
  safeServerError,
} from "@/lib/observability/logger";

export const runtime = "nodejs";

let installed = false;

export function register() {
  if (installed) return;
  installed = true;

  process.on("uncaughtException", (err) => {
    logFatal({
      eventName: "error.uncaughtException",
      message: "uncaught exception",
      error: safeServerError(err),
      context: {
        source: "process",
      },
    });
  });

  process.on("unhandledRejection", (reason) => {
    logError({
      eventName: "error.unhandledRejection",
      message: "unhandled rejection",
      error: safeServerError(reason),
      context: {
        source: "process",
      },
    });
  });
}
