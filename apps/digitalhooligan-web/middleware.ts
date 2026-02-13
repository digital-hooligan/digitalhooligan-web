import { NextResponse, type NextRequest } from "next/server";

const CORR_HEADER = "x-correlation-id";

function isValidCorrelationId(value: string): boolean {
  // Strict but flexible: printable, no spaces, length cap
  if (!value) return false;
  if (value.length > 128) return false;
  return /^[a-zA-Z0-9._:-]+$/.test(value);
}

function newCorrelationId(): string {
  // Middleware runs in edge runtime; crypto.randomUUID is available.
  return crypto.randomUUID();
}

export function middleware(req: NextRequest) {
  const incoming = req.headers.get(CORR_HEADER) ?? "";
  const correlationId = isValidCorrelationId(incoming)
    ? incoming
    : newCorrelationId();

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set(CORR_HEADER, correlationId);

  const res = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  res.headers.set(CORR_HEADER, correlationId);
  return res;
}

export const config = {
  matcher: [
    /*
      Apply broadly, excluding static assets.
    */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
