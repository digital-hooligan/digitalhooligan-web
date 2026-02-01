// apps/digitalhooligan-web/lib/server/incidents/incidentActionsMigrationToolsV01.ts

import type { Redis } from "@upstash/redis";
import { Redis as UpstashRedis } from "@upstash/redis";

import { FEATURE_FLAGS } from "@/lib/config/featureFlags";
import type { IncidentActionState } from "@/lib/incidentsActionStore";
import { readPersistedIncidentAction } from "@/lib/server/incidents/incidentActionsPersistSchemaV1";
import { getIncidentActionsRepo } from "@/lib/server/incidents/incidentActionsRepo";

export type IncidentActionsStorageShapeSummary = {
  mode: "memory" | "kv";
  counts: {
    v1: number;
    legacy: number;
    empty: number;
    invalid: number;
  };
  total: number;
};

export type IncidentActionsMigrationResult = {
  mode: "memory" | "kv";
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

  // Default safe response if we cannot inspect stored values.
  const base: IncidentActionsStorageShapeSummary = {
    mode: info.mode,
    total: args.incidentIds.length,
    counts: { v1: 0, legacy: 0, empty: 0, invalid: 0 },
  };

  if (info.mode !== "kv") {
    return base;
  }

  if (!isKvConfigured()) {
    return base;
  }

  const kv = createClient() as unknown as RedisMget;
  const keys = args.incidentIds.map((incidentId) =>
    keyFor({ workspaceId: args.workspaceId, incidentId }),
  );

  let values: unknown[] = [];
  try {
    values = await kv.mget(keys);
  } catch {
    return base;
  }

  for (let i = 0; i < args.incidentIds.length; i++) {
    const incidentId = args.incidentIds[i];
    const stored = values?.[i];

    const parsed = readPersistedIncidentAction({
      stored,
      workspaceId: args.workspaceId,
      incidentId,
    });

    if (parsed.storedKind === "v1") base.counts.v1 += 1;
    else if (parsed.storedKind === "legacy") base.counts.legacy += 1;
    else if (parsed.storedKind === "empty") base.counts.empty += 1;
    else base.counts.invalid += 1;
  }

  return base;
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

  // Tooling is internal/flagged; this guard is a final safety check.
  if (!FEATURE_FLAGS.incidentActionsMigrationToolsV01) {
    result.failed = args.incidentIds.length;
    return result;
  }

  // Migration requires schema hardening enabled so repo.set emits v1 envelopes.
  if (!FEATURE_FLAGS.incidentActionsSchemaHardenV01) {
    result.failed = args.incidentIds.length;
    return result;
  }

  // Only supported for KV mode in v0.1 tooling.
  if (info.mode !== "kv") {
    result.skipped = args.incidentIds.length;
    return result;
  }

  if (!isKvConfigured()) {
    result.failed = args.incidentIds.length;
    return result;
  }

  // Read stored values directly so we can detect legacy/v1 without mutating.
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
      // repo.set will write v1 envelope when schema hardening is enabled.
      const state: IncidentActionState = parsed.state;
      await repo.set({ workspaceId: args.workspaceId, incidentId, state });
      result.migrated += 1;
    } catch {
      result.failed += 1;
    }
  }

  return result;
}
