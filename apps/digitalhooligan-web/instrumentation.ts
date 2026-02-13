export const runtime = "nodejs";

let installed = false;

/**
 * Edge-safe Next instrumentation entrypoint.
 * Important: Node-only APIs are not to be referenced (e.g., process.on)
 * because Next performs static analysis for Edge compatibility.
 */
export function register() {
  if (installed) return;
  installed = true;

  // Next commonly provides NEXT_RUNTIME = "nodejs" | "edge"
  const nextRuntime = process.env.NEXT_RUNTIME;
  if (nextRuntime && nextRuntime !== "nodejs") {
    return;
  }

  // Avoid static import so Edge builds do not analyze/bundle the Node-only module.
  void (async () => {
    try {
      // Non-literal specifier prevents eager static analysis in Edge compilation.
      const modulePath = "@/lib/observability/" + "instrumentation.node";
      const mod = await import(modulePath);
      if (typeof mod.registerNodeInstrumentation === "function") {
        mod.registerNodeInstrumentation();
      }
    } catch {
      // Swallow: instrumentation must not take the app down.
    }
  })();
}
