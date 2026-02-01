// apps/digitalhooligan-web/lib/server/incidents/incidentActionsRepoFs.ts
//
// Legacy dev-only FS implementation retained for backward compatibility.
// Repo selector currently prefers memory/KV.
//
// When INCIDENT_ACTIONS_SCHEMA_HARDEN_V01 is enabled, this repo writes a v1
// envelope per incident and tolerates legacy shapes on read.

import { FEATURE_FLAGS } from "@/lib/config/featureFlags";
import type { IncidentActionState } from "@/lib/incidentsActionStore";
import type {
  IncidentActionsRepo,
  IncidentActionsRepoDebugInfo,
} from "@/lib/server/incidents/incidentActionsRepo";
import {
  readPersistedIncidentAction,
  toEnvelopeV1,
  type IncidentActionsPersistEnvelopeV1,
} from "@/lib/server/incidents/incidentActionsPersistSchemaV1";

type FsRepoArgs = {
  fallback: IncidentActionsRepo;
};

type WorkspaceFileShape = Record<
  string,
  IncidentActionState | IncidentActionsPersistEnvelopeV1
>;

function isRecord(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

function sanitize(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9._-]/g, "_");
}

async function nodeFs() {
  const fs = await import("node:fs/promises");
  const path = await import("node:path");
  return { fs, path };
}

async function getBaseDir(): Promise<string> {
  const { path } = await nodeFs();
  return path.join(process.cwd(), ".data", "incidents-actions-v01");
}

async function workspaceFilePath(workspaceId: string): Promise<string> {
  const { path } = await nodeFs();
  const base = await getBaseDir();
  return path.join(base, `${sanitize(workspaceId)}.json`);
}

async function ensureDir(dir: string): Promise<void> {
  const { fs } = await nodeFs();
  await fs.mkdir(dir, { recursive: true });
}

async function readWorkspaceFile(filePath: string): Promise<WorkspaceFileShape> {
  const { fs } = await nodeFs();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return {};
    return parsed as WorkspaceFileShape;
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    if (code === "ENOENT") return {};
    return {};
  }
}

async function writeWorkspaceFileAtomic(
  filePath: string,
  data: WorkspaceFileShape,
): Promise<void> {
  const { fs, path } = await nodeFs();
  const dir = path.dirname(filePath);

  await ensureDir(dir);

  const tmp = `${filePath}.tmp`;
  const json = JSON.stringify(data, null, 2);

  await fs.writeFile(tmp, json, "utf8");
  await fs.rename(tmp, filePath);
}

export function createIncidentActionsRepoFs(
  args: FsRepoArgs,
): IncidentActionsRepo {
  const { fallback } = args;

  return {
    async get(args: {
      incidentId: string;
      workspaceId?: string;
    }): Promise<IncidentActionState> {
      if (!args.workspaceId) {
        return fallback.get(args);
      }

      try {
        const fp = await workspaceFilePath(args.workspaceId);
        const data = await readWorkspaceFile(fp);
        const key = sanitize(args.incidentId);

        const stored = data[key];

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
          data[key] = parsed.envelope;
          await writeWorkspaceFileAtomic(fp, data);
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

      try {
        const fp = await workspaceFilePath(args.workspaceId);
        const data = await readWorkspaceFile(fp);
        const key = sanitize(args.incidentId);

        if (FEATURE_FLAGS.incidentActionsSchemaHardenV01) {
          data[key] = toEnvelopeV1({
            workspaceId: args.workspaceId,
            incidentId: args.incidentId,
            state: args.state,
          });
        } else {
          // Legacy write format
          data[key] = { ...args.state, id: args.incidentId };
        }

        await writeWorkspaceFileAtomic(fp, data);
      } catch {
        await fallback.set(args);
      }
    },

    async getMany(args: {
      incidentIds: string[];
      workspaceId?: string;
    }): Promise<Record<string, IncidentActionState>> {
      if (!args.workspaceId) {
        return fallback.getMany(args);
      }

      try {
        const fp = await workspaceFilePath(args.workspaceId);
        const data = await readWorkspaceFile(fp);

        const out: Record<string, IncidentActionState> = {};

        let mutated = false;

        for (const incidentId of args.incidentIds) {
          const key = sanitize(incidentId);
          const stored = data[key];

          const parsed = readPersistedIncidentAction({
            stored,
            workspaceId: args.workspaceId,
            incidentId,
          });

          out[incidentId] = parsed.state;

          if (
            FEATURE_FLAGS.incidentActionsSchemaHardenV01 &&
            parsed.storedKind === "legacy" &&
            parsed.envelope
          ) {
            data[key] = parsed.envelope;
            mutated = true;
          }
        }

        if (mutated) {
          await writeWorkspaceFileAtomic(fp, data);
        }

        return out;
      } catch {
        return fallback.getMany(args);
      }
    },

    async debugInfo(): Promise<IncidentActionsRepoDebugInfo> {
      try {
        const baseDir = await getBaseDir();
        return {
          mode: "memory",
          details: {
            backend: "fs-legacy",
            baseDir,
            schemaHardenEnabled: FEATURE_FLAGS.incidentActionsSchemaHardenV01,
          },
        };
      } catch {
        return fallback.debugInfo();
      }
    },
  };
}
