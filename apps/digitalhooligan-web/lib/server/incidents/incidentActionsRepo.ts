// apps/digitalhooligan-web/lib/server/incidents/incidentActionsRepo.ts

import { FEATURE_FLAGS } from "@/lib/config/featureFlags";
import type { IncidentActionState } from "@/lib/incidentsActionStore";
import { createIncidentActionsRepoKv } from "@/lib/server/incidents/incidentActionsRepoKv";
import { createIncidentActionsRepoMemory } from "@/lib/server/incidents/incidentActionsRepoMemory";

export type IncidentActionsRepoDebugInfo = {
  mode: "memory" | "kv";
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

function isKvConfigured(): boolean {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
  );
}

let cachedRepo: IncidentActionsRepo | undefined;

/**
 * Central selector for the incident actions repository.
 * Default path is memory-backed. KV-backed persistence is flag-gated.
 */
export function getIncidentActionsRepo(): IncidentActionsRepo {
  if (cachedRepo) return cachedRepo;

  const memory = createIncidentActionsRepoMemory();

  const useKv =
    FEATURE_FLAGS.incidentActionsPersistKvV01 === true &&
    isNodeRuntimeAvailable() &&
    isKvConfigured();

  cachedRepo = useKv
    ? createIncidentActionsRepoKv({ fallback: memory })
    : memory;

  return cachedRepo;
}
