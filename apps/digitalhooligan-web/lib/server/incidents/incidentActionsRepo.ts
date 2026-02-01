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

type RepoStatusV01 = {
  mode: "memory" | "kv";
  kvConfigured: boolean;
  runtime: "node" | "edge";
  flags: {
    persistKvV01: boolean;
    schemaHardenV01: boolean;
    migrationToolsV01: boolean;
  };
  reasons: string[];
};

function computeRepoStatusV01(): RepoStatusV01 {
  const reasons: string[] = [];

  const persistKvV01 = FEATURE_FLAGS.incidentActionsPersistKvV01 === true;
  const schemaHardenV01 = FEATURE_FLAGS.incidentActionsSchemaHardenV01 === true;
  const migrationToolsV01 =
    FEATURE_FLAGS.incidentActionsMigrationToolsV01 === true;

  const kvConfigured = isKvConfigured();
  const runtime = runtimeLabel();

  if (!persistKvV01) reasons.push("flag_off");
  if (runtime !== "node") reasons.push("edge_runtime");
  if (!kvConfigured) reasons.push("kv_env_missing");

  const mode =
    persistKvV01 && runtime === "node" && kvConfigured ? "kv" : "memory";

  reasons.unshift(mode === "kv" ? "kv_selected" : "memory_selected");

  return {
    mode,
    kvConfigured,
    runtime,
    flags: { persistKvV01, schemaHardenV01, migrationToolsV01 },
    reasons,
  };
}

let cachedRepo: IncidentActionsRepo | undefined;
let cachedStatus: RepoStatusV01 | undefined;

/**
 * Central selector for the incident actions repository.
 * Default is memory-backed. KV-backed persistence is flag-gated.
 */
export function getIncidentActionsRepo(): IncidentActionsRepo {
  if (cachedRepo) return cachedRepo;

  const status = computeRepoStatusV01();
  cachedStatus = status;

  const memory = createIncidentActionsRepoMemory();

  cachedRepo =
    status.mode === "kv"
      ? createIncidentActionsRepoKv({ fallback: memory })
      : memory;

  // One-time informational log in server runtime.
  // This output is diagnostic and contains no secrets.
  try {
    //* eslint-disable-next-line no-console
    console.info("[incident-actions.repo]", {
      mode: status.mode,
      runtime: status.runtime,
      kvConfigured: status.kvConfigured,
      flags: status.flags,
      reasons: status.reasons,
    });
  } catch {
    // ignore
  }

  return cachedRepo;
}

export async function getIncidentActionsRepoStatusV01(): Promise<RepoStatusV01> {
  // check repo is initialized so cachedStatus is stable per process.
  void getIncidentActionsRepo();
  return cachedStatus ?? computeRepoStatusV01();
}
