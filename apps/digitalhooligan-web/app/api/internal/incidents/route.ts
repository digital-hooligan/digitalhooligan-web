// apps/digitalhooligan-web/app/api/internal/incidents/route.ts

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import {
  requireAuthorityContextV02,
  toInternalApiErrorEnvelope,
} from "@/lib/server/requireAuthorityContextV02";
import {
  authorizeInternalRoleV02,
  InternalAuthorizationErrorV02,
} from "@/lib/server/authorizeInternalRoleV02";

function getOriginFromRequest(request: NextRequest): string {
  const url = new URL(request.url);
  return url.origin;
}

function toAuthzEnvelope(err: unknown): { status: number; body: unknown } {
  if (err instanceof InternalAuthorizationErrorV02) {
    return {
      status: err.status,
      body: { data: null, error: err.message, meta: {} },
    };
  }
  return {
    status: 500,
    body: { data: null, error: "Internal error", meta: {} },
  };
}

export async function GET(request: NextRequest) {
  try {
    const ctx = requireAuthorityContextV02(request);

    authorizeInternalRoleV02({
      ctx,
      allowedRoles: ["ceo", "operator", "founder"],
    });

    const origin = getOriginFromRequest(request);

    const res = await fetch(`${origin}/api/incidents`, {
      method: "GET",
      headers: {
        // Minimal headers; do not forward cookies by default.
        "content-type": "application/json",
      },
      cache: "no-store",
    });

    const body = await res.json().catch(() => null);

    if (!res.ok) {
      return NextResponse.json(
        { data: null, error: "Upstream error", meta: { status: res.status } },
        { status: res.status },
      );
    }

    return NextResponse.json(
      {
        data: body,
        error: null,
        meta: { workspaceId: ctx.workspaceId, requestId: ctx.requestId },
      },
      { status: 200 },
    );
  } catch (err) {
    if (err instanceof InternalAuthorizationErrorV02) {
      const { status, body } = toAuthzEnvelope(err);
      return NextResponse.json(body, { status });
    }
    const { body, status } = toInternalApiErrorEnvelope(err);
    return NextResponse.json(body, { status });
  }
}
