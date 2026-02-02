// apps/digitalhooligan-web/lib/server/incidents/incidentActionsRepo.ts

import { FEATURE_FLAGS } from "@/lib/config/featureFlags";
import type { IncidentActionState } from "@/lib/incidentsActionStore";
import { createIncidentActionsRepoKv } from "@/lib/server/incidents/incidentActionsRepoKv";
import { createIncidentActionsRepoMemory } from "@/lib/server/incidents/incidentActionsRepoMemory";
export const INCIDENT_ACTIONS_REPO_MODES = ["memory", "kv"] as const;

export type IncidentActionsRepoMode =
  (typeof INCIDENT_ACTIONS_REPO_MODES)[number];

export type IncidentActionsRepoDebugInfo = {
  mode: IncidentActionsRepoMode;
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

export type RepoStatusV01 = {
  mode: IncidentActionsRepoMode;
  kvConfigured: boolean;
  runtime: "node" | "edge";
  flags: {
    persistKvV01: boolean;
    schemaHardenV01: boolean;
    migrationToolsV01: boolean;
  };
  reasons: string[];

  /**
   * Optional KV adapter counters, when present.
   * Returned as unknown to avoid coupling to adapter-internal types.
   */
  kvCounts: unknown;
};

function computeRepoStatusV01(): Omit<RepoStatusV01, "kvCounts"> {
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
let cachedStatusBase: Omit<RepoStatusV01, "kvCounts"> | undefined;

/**
 * Central selector for the incident actions repository.
 * Default is memory-backed. KV-backed persistence is flag-gated.
 */
export function getIncidentActionsRepo(): IncidentActionsRepo {
  if (cachedRepo) return cachedRepo;

  const statusBase = computeRepoStatusV01();
  cachedStatusBase = statusBase;

  const memory = createIncidentActionsRepoMemory();

  cachedRepo =
    statusBase.mode === "kv"
      ? createIncidentActionsRepoKv({ fallback: memory })
      : memory;

  // One-time server diagnostic log. No secrets are emitted.
  try {
    //* eslint-disable-next-line no-console
    console.info("[incident-actions.repo]", {
      mode: statusBase.mode,
      runtime: statusBase.runtime,
      kvConfigured: statusBase.kvConfigured,
      flags: statusBase.flags,
      reasons: statusBase.reasons,
    });
  } catch {
    // ignore
  }

  return cachedRepo;
}

export async function getIncidentActionsRepoStatusV01(): Promise<RepoStatusV01> {
  const repo = getIncidentActionsRepo();

  const base = cachedStatusBase ?? computeRepoStatusV01();

  let kvCounts: unknown = null;
  try {
    const info = await repo.debugInfo();
    const details = info?.details as Record<string, unknown> | undefined;
    kvCounts = details?.counts ?? null;
  } catch {
    kvCounts = null;
  }

  return {
    ...base,
    kvCounts,
  };
}
