import {
  buildLogEnvelope,
  type LogLevel,
  type LogEnvelope,
} from "./buildLogEnvelope";
import { redactContext } from "./redaction";
import { normalizePath } from "./normalizePath";
import { shouldSampleIn } from "./sampling";

function writeJsonLine(obj: unknown): void {
  // Edge-safe sink: console.log is supported in Node and Edge runtimes.
  // Policy is mandated by: "no ad-hoc logging" + "all logs flow through this module".
  // No request bodies/cookies/querystrings are logged because redaction + normalization gates run before emit.
  //* eslint-disable-next-line no-console
  console.log(JSON.stringify(obj));
}

function getEnv(): string {
  return (
    process.env.OBS_ENVIRONMENT ??
    (process.env.VERCEL_ENV === "production"
      ? "production"
      : process.env.VERCEL_ENV === "preview"
        ? "preview"
        : "local")
  );
}

function getSampleRateOverride(): number | null {
  const v = process.env.LOG_SAMPLE_RATE_INFO;
  if (!v) return null;
  const n = Number(v);
  if (!isFinite(n)) return null;
  return n;
}

function getRequestIds(req?: Request): {
  correlationId: string | null;
  requestId: string | null;
} {
  if (!req) return { correlationId: null, requestId: null };
  const correlationId = req.headers.get("x-correlation-id");
  const requestId = req.headers.get("x-request-id");
  return { correlationId, requestId };
}

export type LogInput = {
  level: LogLevel;
  eventName: string;
  message: string;

  req?: Request;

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

export function log(input: LogInput): void {
  const env = getEnv();

  const { correlationId, requestId } = getRequestIds(input.req);

  const redaction = redactContext(input.context);

  const http = input.http ? { ...input.http } : undefined;

  if (http && typeof http.path === "string") {
    const norm = normalizePath(http.path);
    http.path = norm.path;
    if (norm.notes.length) {
      redaction.notes.push(...norm.notes.map((n) => `path:${n}`));
    }
  }

  if (http?.userAgent && http.userAgent.length > 200) {
    http.userAgent = http.userAgent.slice(0, 200);
    redaction.notes.push("truncated_user_agent_200");
  }

  const samplingDecision = shouldSampleIn({
    env,
    level: input.level,
    eventName: input.eventName,
    requestId,
    sampleRateInfoOverride: getSampleRateOverride(),
  });

  const envelope = buildLogEnvelope({
    level: input.level,
    eventName: input.eventName,
    message: input.message,

    correlationId,
    requestId,

    http,
    metrics: input.metrics,
    error: input.error,

    context: redaction.redacted,

    redaction: {
      applied: redaction.applied,
      notes: redaction.notes,
    },

    sampling: {
      applied: samplingDecision.applied,
      sampledIn: samplingDecision.sampledIn,
      rate: samplingDecision.rate,
      seed: samplingDecision.seed,
    },
  });

  if (!samplingDecision.sampledIn) return;
  writeJsonLine(envelope);
}

export function logInfo(args: Omit<LogInput, "level">): void {
  log({ ...args, level: "info" });
}
export function logWarn(args: Omit<LogInput, "level">): void {
  log({ ...args, level: "warn" });
}
export function logError(args: Omit<LogInput, "level">): void {
  log({ ...args, level: "error" });
}
export function logFatal(args: Omit<LogInput, "level">): void {
  log({ ...args, level: "fatal" });
}

export function safeServerError(err: unknown): LogEnvelope["error"] {
  if (err instanceof Error) {
    return {
      name: err.name,
      message: err.message?.slice(0, 500),
      stack: (err.stack ?? "").slice(0, 4000),
    };
  }
  return { name: "UnknownError", message: "non-error-thrown" };
}
