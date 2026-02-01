// apps/digitalhooligan-web/app/api/internal/incidents/actions/debug/route.ts

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { getIncidentsActionStoreDebugInfo } from "@/lib/incidentsActionStore";
import {
  requireAuthorityContextV02,
  toInternalApiErrorEnvelope,
} from "@/lib/server/requireAuthorityContextV02";
import {
  authorizeInternalRoleV02,
  InternalAuthorizationErrorV02,
} from "@/lib/server/authorizeInternalRoleV02";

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

    const url = new URL(request.url);
    const sampleLimitRaw = url.searchParams.get("sampleLimit");
    const sampleLimit = sampleLimitRaw ? Number(sampleLimitRaw) : undefined;

    const info = getIncidentsActionStoreDebugInfo({
      sampleLimit: Number.isFinite(sampleLimit) ? sampleLimit : undefined,
    });

    return NextResponse.json(
      {
        data: info,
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
