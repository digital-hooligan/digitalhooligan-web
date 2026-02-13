import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/lib/observability/logger";
import { addServerTiming, nowMs } from "@/lib/observability/timing";

export const runtime = "nodejs";

type ClientErrorPayload = {
  message: string;
  route?: string;
  correlationId?: string;
  // Intentionally NO stack; established below.
};

function isString(v: unknown): v is string {
  return typeof v === "string";
}

export async function POST(req: NextRequest) {
  const start = nowMs();
  const correlationId = req.headers.get("x-correlation-id");

  let body: unknown = null;
  try {
    body = await req.json();
  } catch {
    // Do not log body. Just a safe event.
    logger.warn(
      "error.client.bad_payload",
      "client error payload parse failed",
      {
        correlationId,
        requestId: correlationId,
        http: {
          method: "POST",
          path: "/api/observability/client-error",
          status: 400,
        },
      },
    );
    const res = NextResponse.json({ ok: false }, { status: 400 });
    return addServerTiming(res, nowMs() - start);
  }

  const payload = body as Partial<ClientErrorPayload>;

  const message = isString(payload.message) ? payload.message : "client error";
  const route = isString(payload.route) ? payload.route : undefined;

  // Enforce: no client stack traces accepted/logged.
  // If a stack field is present, drop it by omission (and mark redaction via logger choke-point).
  logger.error("error.client", "client error reported", {
    correlationId: payload.correlationId || correlationId || null,
    requestId: correlationId || null,
    http: {
      method: "POST",
      path: "/api/observability/client-error",
      status: 204,
    },
    extra: {
      // Safe fields only:
      message,
      route,
    },
  });

  const res = new NextResponse(null, { status: 204 });
  return addServerTiming(res, nowMs() - start);
}
