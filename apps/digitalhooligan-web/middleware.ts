import { NextRequest, NextResponse } from "next/server";
import {
  CORRELATION_HEADER,
  getOrCreateCorrelationId,
} from "@digitalhooligan/shared-platform-primitives/edge";

export function middleware(req: NextRequest) {
  const incoming = req.headers.get(CORRELATION_HEADER);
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
