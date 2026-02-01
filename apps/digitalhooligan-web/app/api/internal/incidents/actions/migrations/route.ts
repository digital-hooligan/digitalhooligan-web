// apps/digitalhooligan-web/app/api/internal/incidents/actions/migrations/route.ts

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { FEATURE_FLAGS } from "@/lib/config/featureFlags";
import {
  requireAuthorityContextV02,
  toInternalApiErrorEnvelope,
} from "@/lib/server/requireAuthorityContextV02";
import {
  authorizeInternalRoleV02,
  InternalAuthorizationErrorV02,
} from "@/lib/server/authorizeInternalRoleV02";
import {
  migrateIncidentActionShapesToV1,
  summarizeIncidentActionShapes,
} from "@/lib/server/incidents/incidentActionsMigrationToolsV01";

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

function parseIdsParam(url: string): string[] {
  const u = new URL(url);
  const raw = u.searchParams.get("ids") ?? "";
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

export async function GET(request: NextRequest) {
  // Feature-flag gating: behave like missing when disabled.
  if (!FEATURE_FLAGS.incidentActionsMigrationToolsV01) {
    return NextResponse.json(
      { data: null, error: "Not found", meta: {} },
      { status: 404 },
    );
  }

  try {
    const ctx = requireAuthorityContextV02(request);

    authorizeInternalRoleV02({
      ctx,
      allowedRoles: ["ceo", "operator", "founder"],
    });

    const ids = parseIdsParam(request.url);

    const summary = await summarizeIncidentActionShapes({
      workspaceId: ctx.workspaceId,
      incidentIds: ids,
    });

    return NextResponse.json(
      {
        data: summary,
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

export async function POST(request: NextRequest) {
  // Feature-flag gating: behave like missing when disabled.
  if (!FEATURE_FLAGS.incidentActionsMigrationToolsV01) {
    return NextResponse.json(
      { data: null, error: "Not found", meta: {} },
      { status: 404 },
    );
  }

  try {
    const ctx = requireAuthorityContextV02(request);

    authorizeInternalRoleV02({
      ctx,
      allowedRoles: ["ceo", "operator", "founder"],
    });

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { data: null, error: "Invalid JSON", meta: {} },
        { status: 400 },
      );
    }

    const obj = isRecord(body) ? body : {};
    const idsRaw = obj["ids"];
    const dryRunRaw = obj["dryRun"];

    const ids = Array.isArray(idsRaw)
      ? idsRaw.map((v) => String(v).trim()).filter(Boolean)
      : [];

    const dryRun = dryRunRaw === true;

    const result = await migrateIncidentActionShapesToV1({
      workspaceId: ctx.workspaceId,
      incidentIds: ids,
      dryRun,
    });

    return NextResponse.json(
      {
        data: result,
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
