// apps/digitalhooligan-web/app/api/kpis/incidents/route.ts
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
import { handleIncidentsListGet } from "@/lib/server/incidents/incidentsListHandler";

import { computeIncidentCounts } from "radix-core";
import { toIsoNow } from "@/lib/server/time/toIsoNow";

export const dynamic = "force-dynamic";

/**
 * Deterministic KPI endpoint for incident counts.
 * - Same authority gate as /api/internal/incidents
 * - Counts only (no titles/bodies).
 * - No payload logging.
 */

type IncidentLike = {
  status?: string;
  severity?: string;
  substantiatedAt?: string | null;
};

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

    const result = await handleIncidentsListGet();
    const body = result.body as unknown;

    const incidents: IncidentLike[] = Array.isArray(body)
      ? (body as IncidentLike[])
      : Array.isArray((body as any)?.incidents)
        ? ((body as any).incidents as IncidentLike[])
        : Array.isArray((body as any)?.data?.incidents)
          ? ((body as any).data.incidents as IncidentLike[])
          : [];

    const computedAt = toIsoNow();

    const computed = computeIncidentCounts({
      incidents,
      computedAt,
      source: "integration",
    });

    return NextResponse.json(
      {
        data: computed,
        error: null,
        meta: { workspaceId: ctx.workspaceId, requestId: ctx.requestId },
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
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
