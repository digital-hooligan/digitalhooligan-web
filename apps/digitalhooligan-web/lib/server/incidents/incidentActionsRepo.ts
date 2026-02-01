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

function runtimeLabel(): "node" | "edge" {
  return isNodeRuntimeAvailable() ? "node" : "edge";
}

function isKvConfigured(): boolean {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
  );
}

type RepoSelection = {
  selected: "memory" | "kv";
  reasons: string[];
};

function selectRepo(): RepoSelection {
  const reasons: string[] = [];

  if (!FEATURE_FLAGS.incidentActionsPersistKvV01) reasons.push("flag_off");
  if (!isNodeRuntimeAvailable()) reasons.push("edge_runtime");
  if (!isKvConfigured()) reasons.push("kv_env_missing");

  const selected =
    reasons.length === 0 && FEATURE_FLAGS.incidentActionsPersistKvV01
      ? "kv"
      : "memory";

  if (selected === "kv") reasons.unshift("kv_selected");
  else reasons.unshift("memory_selected");

  return { selected, reasons };
}

let cachedRepo: IncidentActionsRepo | undefined;
let cachedSelection: RepoSelection | undefined;

/**
 * Central selector for the incident actions repository.
 * Default path is memory-backed. KV-backed persistence is flag-gated.
 */
export function getIncidentActionsRepo(): IncidentActionsRepo {
  if (cachedRepo) return cachedRepo;

  const memory = createIncidentActionsRepoMemory();
  const selection = selectRepo();

  cachedSelection = selection;

  cachedRepo =
    selection.selected === "kv"
      ? createIncidentActionsRepoKv({ fallback: memory })
      : memory;

  // One-time selection notice for server logs.
  try {
    // eslint-disable-next-line no-console
    console.info("[incident-actions.repo]", {
      selected: selection.selected,
      reasons: selection.reasons,
      runtime: runtimeLabel(),
      kvConfigured: isKvConfigured(),
      flags: {
        persistKvV01: FEATURE_FLAGS.incidentActionsPersistKvV01,
        schemaHardenV01: FEATURE_FLAGS.incidentActionsSchemaHardenV01,
        migrationToolsV01: FEATURE_FLAGS.incidentActionsMigrationToolsV01,
      },
    });
  } catch {
    // ignore
  }

  return cachedRepo;
}

export async function getIncidentActionsRepoSelectionDebug(): Promise<{
  selected: "memory" | "kv";
  reasons: string[];
  runtime: "node" | "edge";
  kvConfigured: boolean;
  flags: {
    persistKvV01: boolean;
    schemaHardenV01: boolean;
    migrationToolsV01: boolean;
  };
}> {
  // Force initialization so selection + repo exist.
  void getIncidentActionsRepo();

  const selection = cachedSelection ?? selectRepo();

  return {
    selected: selection.selected,
    reasons: selection.reasons,
    runtime: runtimeLabel(),
    kvConfigured: isKvConfigured(),
    flags: {
      persistKvV01: FEATURE_FLAGS.incidentActionsPersistKvV01,
      schemaHardenV01: FEATURE_FLAGS.incidentActionsSchemaHardenV01,
      migrationToolsV01: FEATURE_FLAGS.incidentActionsMigrationToolsV01,
    },
  };
}
