import { NextRequest, NextResponse } from "next/server";
import {
  CORRELATION_HEADER,
  getOrCreateCorrelationId,
} from "@digitalhooligan/shared-platform-primitives/edge";

/**
 * Observability v0.1:
 * - Accept inbound correlation id ONLY if valid.
 * - Otherwise generate a new one.
 * - Perpetually echo CORRELATION_HEADER back on response.
 *
 * Note: We keep using shared-platform-primitives for generation behavior,
 * but we add a strict validation gate here to deter header injection / overlong values.
 */
function isValidCorrelationId(value: string): boolean {
  // Strict-but-practical: allow common token chars, bounded length.
  // Reject whitespace, control chars, quotes, etc.
  if (value.length < 8 || value.length > 128) return false;
  return /^[A-Za-z0-9._:-]+$/.test(value);
}

export function middleware(req: NextRequest) {
  const incomingRaw = req.headers.get(CORRELATION_HEADER);
  const incoming =
    incomingRaw && isValidCorrelationId(incomingRaw) ? incomingRaw : undefined;

  const correlationId = getOrCreateCorrelationId(incoming);

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set(CORRELATION_HEADER, correlationId);

  const res = NextResponse.next({
    request: { headers: requestHeaders },
  });

  res.headers.set(CORRELATION_HEADER, correlationId);
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
