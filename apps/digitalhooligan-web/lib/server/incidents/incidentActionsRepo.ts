// apps/digitalhooligan-web/lib/server/incidents/incidentActionsRepo.ts

import { FEATURE_FLAGS } from "@/lib/config/featureFlags";
import type { IncidentActionState } from "@/lib/incidentsActionStore";
import { createIncidentActionsRepoFs } from "@/lib/server/incidents/incidentActionsRepoFs";
import { createIncidentActionsRepoMemory } from "@/lib/server/incidents/incidentActionsRepoMemory";

export type IncidentActionsRepoDebugInfo = {
  mode: "memory" | "fs";
  details: Record<string, unknown>;
};

export interface IncidentActionsRepo {
  get(args: {
    incidentId: string;
    workspaceId?: string;
  }): Promise<IncidentActionState>;

  set(args: {
    incidentId: string;
    workspaceId?: string;
    state: IncidentActionState;
  }): Promise<void>;

  getMany(args: {
    incidentIds: string[];
    workspaceId?: string;
  }): Promise<Record<string, IncidentActionState>>;

  debugInfo(): Promise<IncidentActionsRepoDebugInfo>;
}

function isNodeRuntimeAvailable(): boolean {
  const runtime = process.env.NEXT_RUNTIME;
  return runtime !== "edge";
}

function isDevMode(): boolean {
  return process.env.NODE_ENV !== "production";
}

let cachedRepo: IncidentActionsRepo | undefined;

/**
 * Central selector for the incident actions repository.
 * Default path is memory-backed. FS-backed persistence is dev-only and flag-gated.
 */
export function getIncidentActionsRepo(): IncidentActionsRepo {
  if (cachedRepo) return cachedRepo;

  const memory = createIncidentActionsRepoMemory();

  const useFs =
    FEATURE_FLAGS.incidentActionsPersistFsV01 === true &&
    isDevMode() &&
    isNodeRuntimeAvailable();

  cachedRepo = useFs
    ? createIncidentActionsRepoFs({ fallback: memory })
    : memory;

  return cachedRepo;
}
