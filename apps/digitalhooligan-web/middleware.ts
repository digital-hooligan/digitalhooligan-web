import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function generateCorrelationId(): string {
  return crypto.randomUUID();
}

export function middleware(req: NextRequest) {
  const incoming = req.headers.get("x-correlation-id");

  const correlationId =
    typeof incoming === "string" && incoming.length <= 200
      ? incoming
      : generateCorrelationId();

  const res = NextResponse.next();
  res.headers.set("x-correlation-id", correlationId);

  return res;
}
