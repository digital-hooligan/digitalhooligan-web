// apps/digitalhooligan-web/lib/server/incidents/incidentActionsMigrationToolsV01.ts

import type { Redis } from "@upstash/redis";
import { Redis as UpstashRedis } from "@upstash/redis";
import type { IncidentActionsRepoMode } from "@/lib/server/incidents/incidentActionsRepo";
import { FEATURE_FLAGS } from "@/lib/config/featureFlags";
import type { IncidentActionState } from "@/lib/incidentsActionStore";
import { readPersistedIncidentAction } from "@/lib/server/incidents/incidentActionsPersistSchemaV1";
import { getIncidentActionsRepo } from "@/lib/server/incidents/incidentActionsRepo";

export type IncidentActionsStorageShapeSummary = {
  mode: IncidentActionsRepoMode;
  total: number;
  counts: {
    v1: number;
    legacy: number;
    empty: number;
    invalid: number;
  };
};

export type IncidentActionsMigrationResult = {
  mode: IncidentActionsRepoMode;
  dryRun: boolean;
  attempted: number;
  migrated: number;
  skipped: number;
  failed: number;
};

function isKvConfigured(): boolean {
  return Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
  );
}

function createClient(): Redis {
  return new UpstashRedis({
    url: process.env.UPSTASH_REDIS_REST_URL ?? "",
    token: process.env.UPSTASH_REDIS_REST_TOKEN ?? "",
  });
}

function keyFor(args: { workspaceId: string; incidentId: string }): string {
  return `dh:v02:incidents:actions:${args.workspaceId}:${args.incidentId}`;
}

type RedisMget = {
  mget: (keys: string[]) => Promise<unknown[]>;
};

export async function summarizeIncidentActionShapes(args: {
  workspaceId: string;
  incidentIds: string[];
}): Promise<IncidentActionsStorageShapeSummary> {
  const repo = getIncidentActionsRepo();
  const info = await repo.debugInfo();

  const summary: IncidentActionsStorageShapeSummary = {
    mode: info.mode,
    total: args.incidentIds.length,
    counts: { v1: 0, legacy: 0, empty: 0, invalid: 0 },
  };

  // Only KV mode can be inspected without changing repo contracts.
  if (info.mode !== "kv") return summary;
  if (!isKvConfigured()) return summary;

  const kv = createClient() as unknown as RedisMget;
  const keys = args.incidentIds.map((incidentId) =>
    keyFor({ workspaceId: args.workspaceId, incidentId }),
  );

  let values: unknown[] = [];
  try {
    values = await kv.mget(keys);
  } catch {
    return summary;
  }

  for (let i = 0; i < args.incidentIds.length; i++) {
    const incidentId = args.incidentIds[i];
    const stored = values?.[i];

    const parsed = readPersistedIncidentAction({
      stored,
      workspaceId: args.workspaceId,
      incidentId,
    });

    if (parsed.storedKind === "v1") summary.counts.v1 += 1;
    else if (parsed.storedKind === "legacy") summary.counts.legacy += 1;
    else if (parsed.storedKind === "empty") summary.counts.empty += 1;
    else summary.counts.invalid += 1;
  }

  return summary;
}

export async function migrateIncidentActionShapesToV1(args: {
  workspaceId: string;
  incidentIds: string[];
  dryRun: boolean;
}): Promise<IncidentActionsMigrationResult> {
  const repo = getIncidentActionsRepo();
  const info = await repo.debugInfo();

  const result: IncidentActionsMigrationResult = {
    mode: info.mode,
    dryRun: args.dryRun,
    attempted: args.incidentIds.length,
    migrated: 0,
    skipped: 0,
    failed: 0,
  };

  // Safety: tooling enabled.
  if (!FEATURE_FLAGS.incidentActionsMigrationToolsV01) {
    result.failed = args.incidentIds.length;
    return result;
  }

  // Migration requires schema hardening ON so repo.set emits v1 envelopes.
  if (!FEATURE_FLAGS.incidentActionsSchemaHardenV01) {
    result.failed = args.incidentIds.length;
    return result;
  }

  if (info.mode !== "kv") {
    result.skipped = args.incidentIds.length;
    return result;
  }

  if (!isKvConfigured()) {
    result.failed = args.incidentIds.length;
    return result;
  }

  // Inspect storage directly so we only migrate legacy shapes.
  const kv = createClient() as unknown as RedisMget;
  const keys = args.incidentIds.map((incidentId) =>
    keyFor({ workspaceId: args.workspaceId, incidentId }),
  );

  let values: unknown[] = [];
  try {
    values = await kv.mget(keys);
  } catch {
    result.failed = args.incidentIds.length;
    return result;
  }

  for (let i = 0; i < args.incidentIds.length; i++) {
    const incidentId = args.incidentIds[i];
    const stored = values?.[i];

    const parsed = readPersistedIncidentAction({
      stored,
      workspaceId: args.workspaceId,
      incidentId,
    });

    if (parsed.storedKind !== "legacy") {
      result.skipped += 1;
      continue;
    }

    if (args.dryRun) {
      result.migrated += 1;
      continue;
    }

    try {
      const state: IncidentActionState = parsed.state;
      await repo.set({ workspaceId: args.workspaceId, incidentId, state });
      result.migrated += 1;
    } catch {
      result.failed += 1;
    }
  }

  return result;
}
