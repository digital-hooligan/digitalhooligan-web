import { logInfo } from "./logger";

/**
 * Duration Single-Source Parity Enforcement:
 * - compute duration once
 * - reuse exact integer milliseconds for:
 *   - log.metrics.durationMs
 *   - Server-Timing header (app;dur=<ms>)
 */
export async function withTiming(args: {
  req: Request;
  eventName: string;
  message: string;
  handler: () => Promise<Response>;
  http?: { method?: string; path?: string };
}): Promise<Response> {
  const start = performance.now();
  const res = await args.handler();
  const end = performance.now();

  const durationMs = Math.max(0, Math.round(end - start));

  const headers = new Headers(res.headers);
  headers.set("Server-Timing", `app;dur=${durationMs}`);

  logInfo({
    req: args.req,
    eventName: args.eventName,
    message: args.message,
    http: {
      method: args.http?.method ?? args.req.method,
      path: args.http?.path,
      status: res.status,
      userAgent: args.req.headers.get("user-agent") ?? undefined,
    },
    metrics: { durationMs },
  });

  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers,
  });
}
