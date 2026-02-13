export const runtime = "nodejs";

/**
 * Edge-safe instrumentation hook.
 *
 * Next 16 (Turbopack) may statically analyze the instrumentation hook under Edge constraints.
 * Any Node-only APIs referenced here (e.g., process.on) can fail the build/runtime even if guarded.
 *
 * v0.1 stance: Observability is not to be degrade site availability. Unhandled process hooks are disabled here.
 * Application-level errors are still captured via route handlers and client error reporting.
 */
export function register() {
  // Intentionally empty (edge-safe)
}
