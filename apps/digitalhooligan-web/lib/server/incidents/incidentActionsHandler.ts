// apps/digitalhooligan-web/lib/server/incidents/incidentActionsHandler.ts

import {
  getActionState,
  setActionState,
  type IncidentActionState,
} from "@/lib/incidentsActionStore";

type JsonResult =
  | { ok: true; status: number; body: unknown }
  | { ok: false; status: number; body: { error: string } };

function safeString(v: unknown): string {
  return typeof v === "string" ? v : "";
}

function nowMs(): number {
  return Date.now();
}

/**
 * Shared incident actions handler.
 *
 * This module centralizes incident action logic so that:
 * - legacy routes keep existing behavior
 * - internal routes apply authorization before calling the same logic
 */
export async function handleIncidentActionGet(args: {
  incidentId: string;
}): Promise<JsonResult> {
  const { incidentId } = args;

  return {
    ok: true,
    status: 200,
    body: { incidentId, state: getActionState(incidentId) },
  };
}

export async function handleIncidentActionPost(args: {
  req: Request;
  incidentId: string;
  actorLabel?: string;
}): Promise<JsonResult> {
  const { req, incidentId, actorLabel } = args;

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

  if (action !== "ack" && action !== "resolve") {
    return {
      ok: false,
      status: 400,
      body: { error: 'action value must be either "ack" or "resolve"' },
    };
  }

  const existing = getActionState(incidentId);
  let next: IncidentActionState = { ...existing, id: incidentId };

  if (action === "ack") {
    next = {
      ...next,
      acked: true,
      ackedAt: next.ackedAt ?? nowMs(),
      ackedBy: next.ackedBy ?? by,
    };
  } else {
    // resolve includes acknowledgement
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

  setActionState(incidentId, next);

  return {
    ok: true,
    status: 200,
    body: { incidentId, state: next },
  };
}
