// apps/digitalhooligan-web/lib/server/incidents/incidentActionsRepoKv.ts

import type { Redis } from "@upstash/redis";
import { Redis as UpstashRedis } from "@upstash/redis";

import type { IncidentActionState } from "@/lib/incidentsActionStore";
import type {
  IncidentActionsRepo,
  IncidentActionsRepoDebugInfo,
} from "@/lib/server/incidents/incidentActionsRepo";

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

function isRecord(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

function coerceState(v: unknown, incidentId: string): IncidentActionState {
  if (!isRecord(v)) return { id: incidentId };

  const st = v as Partial<IncidentActionState>;
  return {
    id: incidentId,
    acked: Boolean(st.acked),
    ackedAt: typeof st.ackedAt === "number" ? st.ackedAt : undefined,
    ackedBy: typeof st.ackedBy === "string" ? st.ackedBy : undefined,
    resolved: Boolean(st.resolved),
    resolvedAt: typeof st.resolvedAt === "number" ? st.resolvedAt : undefined,
    resolvedBy: typeof st.resolvedBy === "string" ? st.resolvedBy : undefined,
  };
}

type RedisMget = {
  mget: (keys: string[]) => Promise<unknown[]>;
};

type KvStats = {
  getOk: number;
  getFallback: number;
  setOk: number;
  setFallback: number;
  mgetOk: number;
  mgetFallback: number;
};

function makeStats(): KvStats {
  return {
    getOk: 0,
    getFallback: 0,
    setOk: 0,
    setFallback: 0,
    mgetOk: 0,
    mgetFallback: 0,
  };
}

export function createIncidentActionsRepoKv(
  args: KvRepoArgs,
): IncidentActionsRepo {
  const { fallback } = args;

  // Construct lazily so importing the module stays cheap.
  let client: Redis | null = null;

  // Counters exist for operator debugging and do not affect behavior.
  const stats: KvStats = makeStats();

  function getClient(): Redis {
    if (client) return client;
    client = createClient();
    return client;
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
        const v = await kv.get(k);
        stats.getOk += 1;
        return coerceState(v, args.incidentId);
      } catch {
        stats.getFallback += 1;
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
        await kv.set(k, { ...args.state, id: args.incidentId });
        stats.setOk += 1;
      } catch {
        stats.setFallback += 1;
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
        stats.mgetOk += 1;

        const out: Record<string, IncidentActionState> = {};
        for (let i = 0; i < args.incidentIds.length; i++) {
          const id = args.incidentIds[i];
          out[id] = coerceState(values?.[i], id);
        }
        return out;
      } catch {
        stats.mgetFallback += 1;
        return fallback.getMany(args);
      }
    },

    async debugInfo(): Promise<IncidentActionsRepoDebugInfo> {
      return {
        mode: "kv",
        details: {
          backend: "kv",
          configured: isKvConfigured(),
          stats: { ...stats },
        },
      };
    },
  };
}
