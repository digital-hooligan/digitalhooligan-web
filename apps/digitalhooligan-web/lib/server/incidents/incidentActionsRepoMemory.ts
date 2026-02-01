// apps/digitalhooligan-web/lib/server/incidents/incidentActionsRepoMemory.ts

import type { IncidentActionState } from "@/lib/incidentsActionStore";
import {
  getActionState,
  getActionStateScoped,
  getIncidentsActionStoreDebugInfo,
  getManyActionStates,
  getManyActionStatesScoped,
  setActionState,
  setActionStateScoped,
} from "@/lib/incidentsActionStore";
import type {
  IncidentActionsRepo,
  IncidentActionsRepoDebugInfo,
} from "@/lib/server/incidents/incidentActionsRepo";

export function createIncidentActionsRepoMemory(): IncidentActionsRepo {
  return {
    async get(args: {
      incidentId: string;
      workspaceId?: string;
    }): Promise<IncidentActionState> {
      if (args.workspaceId) {
        return getActionStateScoped({
          workspaceId: args.workspaceId,
          id: args.incidentId,
        });
      }
      return getActionState(args.incidentId);
    },

    async set(args: {
      incidentId: string;
      workspaceId?: string;
      state: IncidentActionState;
    }): Promise<void> {
      if (args.workspaceId) {
        setActionStateScoped({
          workspaceId: args.workspaceId,
          id: args.incidentId,
          state: args.state,
        });
        return;
      }

      setActionState(args.incidentId, args.state);
    },

    async getMany(args: {
      incidentIds: string[];
      workspaceId?: string;
    }): Promise<Record<string, IncidentActionState>> {
      if (args.workspaceId) {
        return getManyActionStatesScoped({
          workspaceId: args.workspaceId,
          ids: args.incidentIds,
        });
      }

      return getManyActionStates(args.incidentIds);
    },

    async debugInfo(): Promise<IncidentActionsRepoDebugInfo> {
      const info = getIncidentsActionStoreDebugInfo({ sampleLimit: 5 });
      return {
        mode: "memory",
        details: {
          storeInstanceId: info.storeInstanceId,
          size: info.size,
          keysSample: info.keysSample,
        },
      };
    },
  };
}
