// apps/digitalhooligan-web/lib/server/incidents/incidentActionsPersistSchemaV1.ts

import type { IncidentActionState } from "@/lib/incidentsActionStore";

export type IncidentActionsPersistEnvelopeV1 = {
  v: 1;
  workspaceId: string;
  incidentId: string;
  updatedAtMs: number;
  state: Omit<IncidentActionState, "id">;
};

export type ReadPersistedIncidentActionResult = {
  state: IncidentActionState;
  storedKind: "v1" | "legacy" | "empty" | "invalid";
  envelope?: IncidentActionsPersistEnvelopeV1;
};

function isRecord(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

function coerceBool(v: unknown): boolean | undefined {
  if (typeof v === "boolean") return v;
  return undefined;
}

function coerceNumber(v: unknown): number | undefined {
  return typeof v === "number" && Number.isFinite(v) ? v : undefined;
}

function coerceString(v: unknown): string | undefined {
  return typeof v === "string" && v.length > 0 ? v : undefined;
}

function coerceStateLike(v: unknown, incidentId: string): IncidentActionState {
  if (!isRecord(v)) return { id: incidentId };

  return {
    id: incidentId,
    acked: coerceBool(v.acked) ?? Boolean(v.acked),
    ackedAt: coerceNumber(v.ackedAt),
    ackedBy: coerceString(v.ackedBy),
    resolved: coerceBool(v.resolved) ?? Boolean(v.resolved),
    resolvedAt: coerceNumber(v.resolvedAt),
    resolvedBy: coerceString(v.resolvedBy),
  };
}

export function toEnvelopeV1(args: {
  workspaceId: string;
  incidentId: string;
  state: IncidentActionState;
  updatedAtMs?: number;
}): IncidentActionsPersistEnvelopeV1 {
  const { workspaceId, incidentId } = args;

  const updatedAtMs =
    typeof args.updatedAtMs === "number" ? args.updatedAtMs : Date.now();

  const { id: _ignore, ...rest } = args.state;
  void _ignore;

  return {
    v: 1,
    workspaceId,
    incidentId,
    updatedAtMs,
    state: rest,
  };
}

/**
 * Reads a stored KV/FS value and returns a domain IncidentActionState.
 *
 * Supported stored shapes:
 * - v1 envelope: { v:1, workspaceId, incidentId, updatedAtMs, state:{...} }
 * - legacy: IncidentActionState-like object stored directly
 */
export function readPersistedIncidentAction(args: {
  stored: unknown;
  workspaceId: string;
  incidentId: string;
}): ReadPersistedIncidentActionResult {
  const { stored, workspaceId, incidentId } = args;

  if (stored == null) {
    return { state: { id: incidentId }, storedKind: "empty" };
  }

  if (!isRecord(stored)) {
    return { state: { id: incidentId }, storedKind: "invalid" };
  }

  // v1 envelope
  if (stored.v === 1) {
    const ws = stored.workspaceId;
    const inc = stored.incidentId;
    const updatedAtMs = stored.updatedAtMs;
    const stateObj = stored.state;

    if (
      typeof ws === "string" &&
      typeof inc === "string" &&
      typeof updatedAtMs === "number" &&
      isRecord(stateObj)
    ) {
      // If mismatched ids, treat as invalid rather than binding wrong state.
      if (ws !== workspaceId || inc !== incidentId) {
        return { state: { id: incidentId }, storedKind: "invalid" };
      }

      const domain = coerceStateLike(stateObj, incidentId);

      return {
        state: domain,
        storedKind: "v1",
        envelope: {
          v: 1,
          workspaceId: ws,
          incidentId: inc,
          updatedAtMs,
          state: { ...domain, id: undefined } as unknown as Omit<
            IncidentActionState,
            "id"
          >,
        },
      };
    }

    return { state: { id: incidentId }, storedKind: "invalid" };
  }

  // legacy direct state-like
  const legacy = coerceStateLike(stored, incidentId);
  return {
    state: legacy,
    storedKind: "legacy",
    envelope: toEnvelopeV1({ workspaceId, incidentId, state: legacy }),
  };
}
