// apps/digitalhooligan-web/lib/server/incidents/incidentActionsRepoMemory.ts

import type { IncidentActionState } from "@/lib/incidentsActionsState";
import type {
  IncidentActionsRepo,
  IncidentActionsRepoDebugInfo,
} from "@/lib/server/incidents/incidentActionsRepo";

function nowIso(): string {
  return new Date().toISOString();
}

function defaultState(incidentId: string): IncidentActionState {
  return {
    actionId: incidentId,
    updatedAt: nowIso(),

    // domain extras (allowed via [k: string]: unknown)
    acked: false,
    ackedAt: undefined,
    ackedBy: undefined,
    resolved: false,
    resolvedAt: undefined,
    resolvedBy: undefined,
  };
}

type Store = Map<string, IncidentActionState>; // incidentId -> state

const scopedStores = new Map<string, Store>(); // workspaceId -> Store
const unscopedStore: Store = new Map(); // fallback if workspaceId missing

function getStore(workspaceId?: string): Store {
  if (!workspaceId) return unscopedStore;
  const existing = scopedStores.get(workspaceId);
  if (existing) return existing;
  const created: Store = new Map();
  scopedStores.set(workspaceId, created);
  return created;
}

export function createIncidentActionsRepoMemory(): IncidentActionsRepo {
  return {
    async get(args: {
      incidentId: string;
      workspaceId?: string;
    }): Promise<IncidentActionState> {
      const store = getStore(args.workspaceId);
      return store.get(args.incidentId) ?? defaultState(args.incidentId);
    },

    async set(args: {
      incidentId: string;
      workspaceId?: string;
      state: IncidentActionState;
    }): Promise<void> {
      const store = getStore(args.workspaceId);

      // Normalize required fields
      const normalized: IncidentActionState = {
        ...args.state,
        actionId: args.state.actionId ?? args.incidentId,
        updatedAt: args.state.updatedAt ?? nowIso(),
      };

      store.set(args.incidentId, normalized);
    },

    async getMany(args: {
      incidentIds: string[];
      workspaceId?: string;
    }): Promise<Record<string, IncidentActionState>> {
      const store = getStore(args.workspaceId);
      const out: Record<string, IncidentActionState> = {};

      for (const id of args.incidentIds) {
        out[id] = store.get(id) ?? defaultState(id);
      }
      return out;
    },

    async debugInfo(): Promise<IncidentActionsRepoDebugInfo> {
      return {
        mode: "memory",
        details: {
          backend: "memory",
          configured: true,
        },
      };
    },
  };
}
