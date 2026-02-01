import type { Incident } from "@/lib/incidents";
import type { IncidentActionState } from "@/lib/incidentsActionStore";

export type HarnessMeta = {
  workspaceId: string;
  role: string;
};

export type IncidentActionServerResult =
  | {
      ok: true;
      incidentId: string;
      state: IncidentActionState;
      meta: HarnessMeta;
    }
  | { ok: false; error: string };

export type IncidentsHarnessDataResult =
  | {
      ok: true;
      incidents: Incident[];
      states: Record<string, IncidentActionState>;
      meta: HarnessMeta;
    }
  | { ok: false; error: string };

export type IncidentsActionsDebugResult =
  | {
      ok: true;
      debug: { storeInstanceId: string; size: number };
      meta: HarnessMeta;
    }
  | { ok: false; error: string };
