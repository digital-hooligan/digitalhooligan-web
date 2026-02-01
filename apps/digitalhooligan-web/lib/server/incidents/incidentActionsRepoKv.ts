// apps/digitalhooligan-web/lib/server/incidents/incidentActionsRepoKv.ts

import type { Redis } from "@upstash/redis";
import { Redis as UpstashRedis } from "@upstash/redis";

import { FEATURE_FLAGS } from "@/lib/config/featureFlags";
import type { IncidentActionState } from "@/lib/incidentsActionStore";
import type {
  IncidentActionsRepo,
  IncidentActionsRepoDebugInfo,
} from "@/lib/server/incidents/incidentActionsRepo";
import {
  readPersistedIncidentAction,
  toEnvelopeV1,
} from "@/lib/server/incidents/incidentActionsPersistSchemaV1";

type KvRepoArgs = {
  fallback: IncidentActionsRepo;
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

export function createIncidentActionsRepoKv(
  args: KvRepoArgs,
): IncidentActionsRepo {
  const { fallback } = args;

  // Construct lazily so importing the module stays cheap.
  let client: Redis | null = null;

  function getClient(): Redis {
    if (client) return client;
    client = createClient();
    return client;
  }

  async function tryWriteBackMigration(args: {
    kv: Redis;
    key: string;
    envelope: unknown;
  }): Promise<void> {
    if (!FEATURE_FLAGS.incidentActionsSchemaHardenV01) return;
    try {
      await args.kv.set(args.key, args.envelope);
    } catch {
      // best-effort
    }
  }

  return {
    async get(args: {
      incidentId: string;
      workspaceId?: string;
    }): Promise<IncidentActionState> {
      if (!args.workspaceId) return fallback.get(args);
      if (!isKvConfigured()) return fallback.get(args);

      try {
        const kv = getClient();
        const k = keyFor({
          workspaceId: args.workspaceId,
          incidentId: args.incidentId,
        });

        const stored = await kv.get(k);

        const parsed = readPersistedIncidentAction({
          stored,
          workspaceId: args.workspaceId,
          incidentId: args.incidentId,
        });

        // Lazy migrate legacy → v1 (flag-gated)
        if (
          FEATURE_FLAGS.incidentActionsSchemaHardenV01 &&
          parsed.storedKind === "legacy" &&
          parsed.envelope
        ) {
          await tryWriteBackMigration({ kv, key: k, envelope: parsed.envelope });
        }

        return parsed.state;
      } catch {
        return fallback.get(args);
      }
    },

    async set(args: {
      incidentId: string;
      workspaceId?: string;
      state: IncidentActionState;
    }): Promise<void> {
      if (!args.workspaceId) {
        await fallback.set(args);
        return;
      }
      if (!isKvConfigured()) {
        await fallback.set(args);
        return;
      }

      try {
        const kv = getClient();
        const k = keyFor({
          workspaceId: args.workspaceId,
          incidentId: args.incidentId,
        });

        if (FEATURE_FLAGS.incidentActionsSchemaHardenV01) {
          const env = toEnvelopeV1({
            workspaceId: args.workspaceId,
            incidentId: args.incidentId,
            state: args.state,
          });
          await kv.set(k, env);
        } else {
          // Legacy write format (preserve behavior when hardening is off)
          await kv.set(k, { ...args.state, id: args.incidentId });
        }
      } catch {
        await fallback.set(args);
      }
    },

    async getMany(args: {
      incidentIds: string[];
      workspaceId?: string;
    }): Promise<Record<string, IncidentActionState>> {
      if (!args.workspaceId) return fallback.getMany(args);
      if (!isKvConfigured()) return fallback.getMany(args);

      try {
        const kv = getClient() as unknown as RedisMget;

        const keys = args.incidentIds.map((incidentId) =>
          keyFor({
            workspaceId: args.workspaceId as string,
            incidentId,
          }),
        );

        const values = await kv.mget(keys);

        const out: Record<string, IncidentActionState> = {};

        // best-effort migration write-backs
        const doMigrate = FEATURE_FLAGS.incidentActionsSchemaHardenV01;
        const kvForWrite = doMigrate ? (getClient() as Redis) : null;

        for (let i = 0; i < args.incidentIds.length; i++) {
          const incidentId = args.incidentIds[i];
          const stored = values?.[i];

          const parsed = readPersistedIncidentAction({
            stored,
            workspaceId: args.workspaceId,
            incidentId,
          });

          out[incidentId] = parsed.state;

          if (
            doMigrate &&
            kvForWrite &&
            parsed.storedKind === "legacy" &&
            parsed.envelope
          ) {
            const k = keys[i];
            await tryWriteBackMigration({
              kv: kvForWrite,
              key: k,
              envelope: parsed.envelope,
            });
          }
        }

        return out;
      } catch {
        return fallback.getMany(args);
      }
    },

    async debugInfo(): Promise<IncidentActionsRepoDebugInfo> {
      return {
        mode: "kv",
        details: {
          backend: "kv",
          configured: isKvConfigured(),
          schemaHardenEnabled: FEATURE_FLAGS.incidentActionsSchemaHardenV01,
        },
      };
    },
  };
}
