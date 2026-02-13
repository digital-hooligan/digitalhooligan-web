import { NextResponse } from "next/server";
import { logger } from "./logger";

export function nowMs(): number {
  return Date.now();
}

export function addServerTiming(
  res: NextResponse,
  durationMs: number,
): NextResponse {
  // Server-Timing requires milliseconds. Keep a single metric.
  res.headers.set(
    "Server-Timing",
    `app;dur=${Math.max(0, Math.round(durationMs))}`,
  );
  return res;
}

export function logRequestTiming(params: {
  eventName: string;
  message: string;
  correlationId?: string | null;
  requestId?: string | null;
  http?: {
    method?: string;
    path?: string;
    status?: number;
    userAgent?: string;
  };
  durationMs: number;
}) {
  logger.info(
    params.eventName,
    params.message,
    {
      correlationId: params.correlationId ?? null,
      requestId: params.requestId ?? null,
      http: params.http,
      metrics: { durationMs: params.durationMs },
    },
    // Do not force sampling here; policy only forces health/boot. This stays sampled under info rules.
    undefined,
  );
}
