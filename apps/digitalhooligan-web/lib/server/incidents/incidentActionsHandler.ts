// apps/digitalhooligan-web/lib/server/incidents/incidentActionsHandler.ts

import {
  getActionState,
  getActionStateScoped,
  setActionState,
  setActionStateScoped,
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

function readExisting(args: {
  incidentId: string;
  workspaceId?: string;
}): IncidentActionState {
  if (args.workspaceId) {
    return getActionStateScoped({
      workspaceId: args.workspaceId,
      id: args.incidentId,
    });
  }
  return getActionState(args.incidentId);
}

function writeNext(args: {
  incidentId: string;
  next: IncidentActionState;
  workspaceId?: string;
}): void {
  if (args.workspaceId) {
    setActionStateScoped({
      workspaceId: args.workspaceId,
      id: args.incidentId,
      state: args.next,
    });
    return;
  }
  setActionState(args.incidentId, args.next);
}

export async function handleIncidentActionGet(args: {
  incidentId: string;
  workspaceId?: string;
}): Promise<JsonResult> {
  const { incidentId, workspaceId } = args;

  return {
    ok: true,
    status: 200,
    body: { incidentId, state: readExisting({ incidentId, workspaceId }) },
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

  if (action !== "ack" && action !== "resolve") {
    return {
      ok: false,
      status: 400,
      body: { error: 'action value accepts "ack" or "resolve"' },
    };
  }

  const existing = readExisting({ incidentId, workspaceId });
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

  writeNext({ incidentId, next, workspaceId });

  return {
    ok: true,
    status: 200,
    body: { incidentId, state: next },
  };
}
