"use server";

import { notFound } from "next/navigation";

import { FEATURE_FLAGS } from "@/lib/config/featureFlags";
import {
  getIncidentsActionStoreDebugInfo,
  type IncidentActionState,
} from "@/lib/incidentsActionStore";
import type { Incident } from "@/lib/incidents";
import { requireInternalAuthorityV02 } from "@/lib/server/requireInternalAuthorityV02";
import {
  handleIncidentActionGet,
  handleIncidentActionPost,
} from "@/lib/server/incidents/incidentActionsHandler";
import { handleIncidentsActionsMapGet } from "@/lib/server/incidents/incidentsActionsMapHandler";
import { handleIncidentsListGet } from "@/lib/server/incidents/incidentsListHandler";

export type IncidentActionServerResult =
  | {
      ok: true;
      incidentId: string;
      state: IncidentActionState;
      meta: { workspaceId: string; role: string };
    }
  | { ok: false; error: string };

export type IncidentsHarnessDataResult =
  | {
      ok: true;
      incidents: Incident[];
      states: Record<string, IncidentActionState>;
      meta: { workspaceId: string; role: string };
    }
  | { ok: false; error: string };

export type IncidentsActionsDebugResult =
  | {
      ok: true;
      debug: { storeInstanceId: string; size: number };
      meta: { workspaceId: string; role: string };
    }
  | { ok: false; error: string };

type IncidentLike = { id?: string; incidentId?: string };

function isRecord(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

function extractIncidentIds(incidents: Incident[]): string[] {
  return incidents
    .map(
      (i) => (i as IncidentLike)?.id ?? (i as IncidentLike)?.incidentId ?? "",
    )
    .map((s) => String(s).trim())
    .filter(Boolean);
}

function readIncidentsFromListBody(body: unknown): Incident[] {
  if (!isRecord(body)) return [];
  const incidents = body["incidents"];
  return Array.isArray(incidents) ? (incidents as Incident[]) : [];
}

function readStatesFromActionsBody(
  body: unknown,
): Record<string, IncidentActionState> {
  if (!isRecord(body)) return {};
  const states = body["states"];
  return isRecord(states)
    ? (states as Record<string, IncidentActionState>)
    : {};
}

function readStateFromIncidentGetBody(body: unknown): IncidentActionState {
  if (!isRecord(body)) return { id: "" };
  const state = body["state"];
  return isRecord(state) ? (state as IncidentActionState) : { id: "" };
}

async function requireInternalCtx() {
  if (!FEATURE_FLAGS.authWorkspaceV02) {
    notFound();
  }

  return await requireInternalAuthorityV02({
    allowedRoles: ["ceo", "operator", "founder"],
  });
}

export async function getIncidentsActionsDebug(): Promise<IncidentsActionsDebugResult> {
  try {
    const ctx = await requireInternalCtx();

    const info = getIncidentsActionStoreDebugInfo({ sampleLimit: 0 });

    return {
      ok: true,
      debug: { storeInstanceId: info.storeInstanceId, size: info.size },
      meta: { workspaceId: ctx.workspaceId, role: ctx.role },
    };
  } catch {
    return { ok: false, error: "Debug read failed" };
  }
}

export async function getIncidentsHarnessData(): Promise<IncidentsHarnessDataResult> {
  try {
    const ctx = await requireInternalCtx();

    const list = await handleIncidentsListGet();
    const incidents = readIncidentsFromListBody(list.body);

    const ids = extractIncidentIds(incidents);
    const qs = ids.length ? `?ids=${encodeURIComponent(ids.join(","))}` : "";

    const actions = await handleIncidentsActionsMapGet({
      requestUrl: `http://local/incidents/actions${qs}`,
      workspaceId: ctx.workspaceId,
    });

    const states = readStatesFromActionsBody(actions.body);

    return {
      ok: true,
      incidents,
      states,
      meta: { workspaceId: ctx.workspaceId, role: ctx.role },
    };
  } catch {
    return { ok: false, error: "Data load failed" };
  }
}

export async function runIncidentAction(args: {
  incidentId: string;
  action: "ack" | "resolve";
}): Promise<IncidentActionServerResult> {
  const ctx = await requireInternalCtx();

  const req = new Request("http://local/incident-action", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action: args.action, by: "RadixOS" }),
  });

  const writeResult = await handleIncidentActionPost({
    req,
    incidentId: args.incidentId,
    actorLabel: ctx.role.toUpperCase(),
    workspaceId: ctx.workspaceId,
  });

  if (!writeResult.ok) {
    return { ok: false, error: (writeResult.body as { error: string }).error };
  }

  const readBack = await handleIncidentActionGet({
    incidentId: args.incidentId,
    workspaceId: ctx.workspaceId,
  });

  const state = readStateFromIncidentGetBody(readBack.body);

  return {
    ok: true,
    incidentId: args.incidentId,
    state,
    meta: { workspaceId: ctx.workspaceId, role: ctx.role },
  };
}
