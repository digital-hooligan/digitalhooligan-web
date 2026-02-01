// apps/digitalhooligan-web/app/api/internal/incidents/actions/repo/route.ts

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
import {
  getIncidentActionsRepo,
  getIncidentActionsRepoStatusV01,
} from "@/lib/server/incidents/incidentActionsRepo";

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

    const status = await getIncidentActionsRepoStatusV01();
    const repo = getIncidentActionsRepo();
    const repoInfo = await repo.debugInfo();

    return NextResponse.json(
      {
        data: {
          mode: status.mode,
          kvConfigured: status.kvConfigured,
          runtime: status.runtime,
          flags: status.flags,
          reasons: status.reasons,
          repoInfo,
        },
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
