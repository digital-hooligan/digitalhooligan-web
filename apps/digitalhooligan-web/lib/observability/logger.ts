import {
  redactContext,
  redactErrorMessage,
  redactMessage,
  safeSerializeForLogs,
  type RedactionResult,
} from "./redaction";

export type LogLevel = "debug" | "info" | "warn" | "error" | "fatal";

type DeployMeta = {
  gitSha: string | null;
  deployId: string | null;
};

type LogEnvelope = {
  appId: string;
  environment: string;
  version: string | null;
  buildTimestamp: string | null;

  timestamp: string;
  level: LogLevel;
  eventName: string;
  message: string;

  correlationId: string | null;
  requestId: string | null;

  deploy: DeployMeta;

  redaction: {
    applied: boolean;
    notes?: string[];
  };

  // Optional, but oughtto  remain policy-safe (no headers/cookies/bodies/query)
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
    stack?: string; // server-only
  };

  extra?: Record<string, unknown>;
};

function nowIso(): string {
  return new Date().toISOString();
}

function env(name: string): string | undefined {
  try {
    return process.env[name];
  } catch {
    return undefined;
  }
}

function getEnvironment(): string {
  return (
    env("OBS_ENVIRONMENT") || env("VERCEL_ENV") || env("NODE_ENV") || "unknown"
  );
}

function getAppId(): string {
  return env("APP_ID") || "digitalhooligan-web";
}

function getVersion(): string | null {
  return env("RELEASE_VERSION") || null;
}

function getGitSha(): string | null {
  return env("GIT_SHA") || null;
}

function getBuildTimestamp(): string | null {
  return env("BUILD_TIMESTAMP") || null;
}

function getDeployId(): string | null {
  return env("VERCEL_DEPLOYMENT_ID") || null;
}

function getLogLevel(): LogLevel {
  const raw = (env("LOG_LEVEL") || "").toLowerCase();
  if (
    raw === "debug" ||
    raw === "info" ||
    raw === "warn" ||
    raw === "error" ||
    raw === "fatal"
  ) {
    return raw;
  }
  return "info";
}

function parseSampleRate(): number {
  const raw = env("LOG_SAMPLE_RATE_INFO");
  if (!raw) return NaN;
  const n = Number(raw);
  if (!Number.isFinite(n)) return NaN;
  return Math.max(0, Math.min(1, n));
}

function defaultInfoSampleRateForEnv(environment: string): number {
  const e = environment.toLowerCase();
  if (e.includes("production")) return 0.1;
  if (e.includes("preview")) return 0.5;
  if (e.includes("development") || e.includes("local")) return 1.0;
  return 0.5;
}

function shouldSampleInfo(environment: string): boolean {
  const configured = parseSampleRate();
  const rate = Number.isFinite(configured)
    ? configured
    : defaultInfoSampleRateForEnv(environment);
  return Math.random() < rate;
}

function levelPriority(l: LogLevel): number {
  switch (l) {
    case "debug":
      return 10;
    case "info":
      return 20;
    case "warn":
      return 30;
    case "error":
      return 40;
    case "fatal":
      return 50;
  }
}

function normalizeEventName(eventName: string): string {
  return eventName.trim();
}

export type LogContext = {
  correlationId?: string | null;
  requestId?: string | null;

  http?: {
    method?: string;
    path?: string;
    status?: number;
    userAgent?: string;
  };

  metrics?: {
    durationMs?: number;
  };

  // server-only error info allowed (stack server-only)
  error?: unknown;

  // Any additional policy-safe context
  extra?: Record<string, unknown>;
};

function isServerRuntime(): boolean {
  return typeof window === "undefined";
}

function extractError(err: unknown): {
  name?: string;
  message?: string;
  stack?: string;
} {
  if (!err) return {};
  if (err instanceof Error) {
    const rm = redactErrorMessage(err.message || "Error");
    return {
      name: err.name || "Error",
      message: rm.value,
      stack: isServerRuntime() ? err.stack : undefined,
    };
  }
  return {
    name: "NonErrorThrow",
    message: safeSerializeForLogs(err),
    stack: undefined,
  };
}

function buildEnvelope(
  level: LogLevel,
  eventName: string,
  message: string,
  ctx?: LogContext,
  opts?: { force?: boolean },
): LogEnvelope | null {
  const environment = getEnvironment();
  const appId = getAppId();

  // Enforce minimum level gate
  const minLevel = getLogLevel();
  if (levelPriority(level) < levelPriority(minLevel)) return null;

  const ev = normalizeEventName(eventName);

  // Sampling:
  // - under no circumstances sample health.* events
  // - under no circumstances sample fatal/error/warn
  const force = Boolean(opts?.force);
  if (!force && level === "info" && !ev.startsWith("health.")) {
    if (!shouldSampleInfo(environment)) return null;
  }

  const rm = redactMessage(message);

  const safeCtx: RedactionResult<Record<string, unknown> | undefined> =
    ctx?.extra
      ? redactContext(ctx.extra)
      : { value: undefined, applied: false, notes: undefined };

  const http = ctx?.http
    ? redactContext(ctx.http as unknown as Record<string, unknown>)
    : null;

  const redactionApplied =
    rm.applied || safeCtx.applied || Boolean(http?.applied);

  const redactionNotes = [
    ...(rm.notes || []),
    ...(safeCtx.notes || []),
    ...((http?.notes as string[] | undefined) || []),
  ];

  const redaction = {
    applied: redactionApplied,
    notes: redactionNotes.length ? redactionNotes : undefined,
  };

  const errorObj = ctx?.error ? extractError(ctx.error) : undefined;

  // Important: do NOT log headers/cookies/body/query; only safe http fields
  const safeHttp =
    ctx?.http && http
      ? (http.value as unknown as LogEnvelope["http"])
      : undefined;

  return {
    appId,
    environment,
    version: getVersion(),
    buildTimestamp: getBuildTimestamp(),

    timestamp: nowIso(),
    level,
    eventName: ev,
    message: rm.value,

    correlationId: ctx?.correlationId ?? null,
    requestId: ctx?.requestId ?? null,

    deploy: {
      gitSha: getGitSha(),
      deployId: getDeployId(),
    },

    redaction,

    http: safeHttp,
    metrics: ctx?.metrics,
    error: errorObj,
    extra: safeCtx.value,
  };
}

function emit(envelope: LogEnvelope): void {
  // One JSON object per line
  //* eslint-disable-next-line no-console
  console.log(JSON.stringify(envelope));
}

export const logger = {
  debug(eventName: string, message: string, ctx?: LogContext) {
    const env = buildEnvelope("debug", eventName, message, ctx);
    if (env) emit(env);
  },
  info(
    eventName: string,
    message: string,
    ctx?: LogContext,
    opts?: { force?: boolean },
  ) {
    const env = buildEnvelope("info", eventName, message, ctx, opts);
    if (env) emit(env);
  },
  warn(eventName: string, message: string, ctx?: LogContext) {
    const env = buildEnvelope("warn", eventName, message, ctx);
    if (env) emit(env);
  },
  error(eventName: string, message: string, ctx?: LogContext) {
    const env = buildEnvelope("error", eventName, message, ctx);
    if (env) emit(env);
  },
  fatal(eventName: string, message: string, ctx?: LogContext) {
    const env = buildEnvelope("fatal", eventName, message, ctx);
    if (env) emit(env);
  },
};
