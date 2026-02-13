export type LogLevel = "debug" | "info" | "warn" | "error" | "fatal";

export type LogEnvelope = {
  appId: string;
  environment: "local" | "preview" | "production" | string;
  version: string | null;
  buildTimestamp: string | null;

  timestamp: string;
  level: LogLevel;
  message: string;
  eventName: string;

  correlationId: string | null;
  requestId: string | null;

  deploy: {
    gitSha: string | null;
    deployId: string | null;
  };

  redaction: {
    applied: boolean;
    notes: string[];
  };

  sampling?: {
    applied: boolean;
    sampledIn: boolean;
    rate: number;
    seed: string;
  };

  http?: {
    method?: string;
    path?: string;
    status?: number;
    userAgent?: string;
  };

  metrics?: {
    durationMs?: number;
  };

  error?: {
    name?: string;
    message?: string;
    stack?: string;
  };

  context?: Record<string, unknown>;
};

const REQUIRED_TOP_LEVEL_KEYS = [
  "appId",
  "environment",
  "version",
  "buildTimestamp",
  "timestamp",
  "level",
  "message",
  "eventName",
  "correlationId",
  "requestId",
  "deploy",
  "redaction",
] as const;

function isNonProd(): boolean {
  return process.env.NODE_ENV !== "production";
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

function getRedaction(rec: Record<string, unknown>): unknown {
  return rec["redaction"];
}

/**
 * Mechanical schema gate: throws in non-prod if necessary keys are missing or types are invalid.
 */
export function assertEnvelopeInvariant(
  envelope: unknown,
): asserts envelope is LogEnvelope {
  if (!isNonProd()) return;

  if (!isRecord(envelope)) {
    throw new Error(
      "Log envelope invariant violated: envelope is not an object",
    );
  }

  for (const k of REQUIRED_TOP_LEVEL_KEYS) {
    if (!(k in envelope)) {
      throw new Error(`Log envelope invariant violated: missing key "${k}"`);
    }
  }

  const redactionUnknown = getRedaction(envelope);
  if (!isRecord(redactionUnknown)) {
    throw new Error(
      "Log envelope invariant violated: redaction missing/invalid",
    );
  }

  const applied = redactionUnknown["applied"];
  const notes = redactionUnknown["notes"];

  if (typeof applied !== "boolean") {
    throw new Error(
      "Log envelope invariant violated: redaction.applied is to be a boolean",
    );
  }
  if (!Array.isArray(notes)) {
    throw new Error(
      "Log envelope invariant violated: redaction.notes is to be a to be array",
    );
  }
}

/**
 * Canonical envelope builder. Every log is to go through this builder.
 */
export function buildLogEnvelope(input: {
  level: LogLevel;
  eventName: string;
  message: string;

  correlationId?: string | null;
  requestId?: string | null;

  http?: LogEnvelope["http"];
  metrics?: LogEnvelope["metrics"];
  error?: LogEnvelope["error"];
  context?: Record<string, unknown>;

  redaction: {
    applied: boolean;
    notes: string[];
  };

  sampling?: LogEnvelope["sampling"];
}): LogEnvelope {
  const appId = process.env.APP_ID ?? "digitalhooligan-web";
  const environment = (process.env.OBS_ENVIRONMENT ??
    (process.env.VERCEL_ENV === "production"
      ? "production"
      : process.env.VERCEL_ENV === "preview"
        ? "preview"
        : "local")) as LogEnvelope["environment"];

  const version = process.env.RELEASE_VERSION ?? null;
  const buildTimestamp = process.env.BUILD_TIMESTAMP ?? null;

  const deploy = {
    gitSha: process.env.GIT_SHA ?? null,
    deployId: process.env.VERCEL_DEPLOYMENT_ID ?? null,
  };

  const envelope: LogEnvelope = {
    appId,
    environment,
    version,
    buildTimestamp,

    timestamp: new Date().toISOString(),
    level: input.level,
    message: input.message,
    eventName: input.eventName,

    correlationId: input.correlationId ?? null,
    requestId: input.requestId ?? null,

    deploy,

    redaction: {
      applied: input.redaction.applied,
      notes: Array.isArray(input.redaction.notes) ? input.redaction.notes : [],
    },

    sampling: input.sampling,

    http: input.http,
    metrics: input.metrics,
    error: input.error,
    context: input.context,
  };

  assertEnvelopeInvariant(envelope);
  return envelope;
}
