// apps/digitalhooligan-web/lib/server/incidents/incidentActionsHandler.ts

import type { IncidentActionState } from "@/lib/incidentsActionStore";
import { getIncidentActionsRepo } from "@/lib/server/incidents/incidentActionsRepo";

type JsonResult =
  | { ok: true; status: number; body: unknown }
  | { ok: false; status: number; body: { error: string } };

function safeString(v: unknown): string {
  return typeof v === "string" ? v : "";
}

function nowMs(): number {
  return Date.now();
}

export async function handleIncidentActionGet(args: {
  incidentId: string;
  workspaceId?: string;
}): Promise<JsonResult> {
  const repo = getIncidentActionsRepo();
  const state = await repo.get({
    incidentId: args.incidentId,
    workspaceId: args.workspaceId,
  });

  return {
    ok: true,
    status: 200,
    body: { incidentId: args.incidentId, state },
  };
}

export async function handleIncidentActionPost(args: {
  req: Request;
  incidentId: string;
  actorLabel?: string;
  workspaceId?: string;
}): Promise<JsonResult> {
  const { req, incidentId, actorLabel, workspaceId } = args;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return { ok: false, status: 400, body: { error: "Invalid JSON" } };
  }

  const obj =
    body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const action = safeString(obj.action).trim();
  const by = safeString(obj.by).trim() || actorLabel || "CEO";

  // apps/digitalhooligan-web/lib/server/incidents/incidentActionsHandler.ts

  if (action !== "ack" && action !== "resolve") {
    return {
      ok: false,
      status: 400,
      body: {
        error: 'invalid action value; supported values are "ack" and "resolve"',
      },
    };
  }

  const repo = getIncidentActionsRepo();
  const existing = await repo.get({ incidentId, workspaceId });

  let next: IncidentActionState = { ...existing, id: incidentId };

  if (action === "ack") {
    next = {
      ...next,
      acked: true,
      ackedAt: next.ackedAt ?? nowMs(),
      ackedBy: next.ackedBy ?? by,
    };
  } else {
    next = {
      ...next,
      resolved: true,
      resolvedAt: next.resolvedAt ?? nowMs(),
      resolvedBy: next.resolvedBy ?? by,
      acked: true,
      ackedAt: next.ackedAt ?? nowMs(),
      ackedBy: next.ackedBy ?? by,
    };
  }

  await repo.set({ incidentId, workspaceId, state: next });

  return {
    ok: true,
    status: 200,
    body: { incidentId, state: next },
  };
}
