import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/lib/observability/logger";
import { addServerTiming, nowMs } from "@/lib/observability/timing";

export const runtime = "nodejs";

function env(name: string): string | undefined {
  return process.env[name];
}

const REQUIRED_ENV_VARS = [
  "APP_ID",
  "OBS_ENVIRONMENT",
  "RELEASE_VERSION",
  "GIT_SHA",
  "BUILD_TIMESTAMP",
] as const;

function buildMeta() {
  return {
    appId: env("APP_ID") || "digitalhooligan-web",
    environment:
      env("OBS_ENVIRONMENT") ||
      env("VERCEL_ENV") ||
      env("NODE_ENV") ||
      "unknown",
    version: env("RELEASE_VERSION") || null,
    gitSha: env("GIT_SHA") || null,
    buildTimestamp: env("BUILD_TIMESTAMP") || null,
  };
}

function checkEnv(): { ok: boolean; missing: string[] } {
  const missing: string[] = [];
  for (const name of REQUIRED_ENV_VARS) {
    const v = env(name);
    if (!v || String(v).trim().length === 0) missing.push(name);
  }
  return { ok: missing.length === 0, missing };
}

function checkBuildMeta(meta: ReturnType<typeof buildMeta>): boolean {
  // readiness requires build metadata to be present (not null)
  return Boolean(meta.version && meta.gitSha && meta.buildTimestamp);
}

export async function GET(req: NextRequest) {
  const start = nowMs();
  const correlationId = req.headers.get("x-correlation-id");
  const meta = buildMeta();

  const envCheck = checkEnv();
  const buildMetaOk = checkBuildMeta(meta);

  const isReady = envCheck.ok && buildMetaOk;
  const statusCode = isReady ? 200 : 503;

  const payload = {
    status: isReady ? "ready" : "not_ready",
    appId: meta.appId,
    environment: meta.environment,
    version: meta.version,
    gitSha: meta.gitSha,
    buildTimestamp: meta.buildTimestamp,
    checks: {
      env: envCheck.ok ? "ok" : "missing",
      buildMeta: buildMetaOk ? "ok" : "missing",
      // Spec: under no circumstances expose values; names only if needed.
      missingEnv: envCheck.ok ? undefined : envCheck.missing,
    },
    time: new Date().toISOString(),
  };

  // Health logs under no circumstances be sampled.
  logger.info(
    "health.readiness",
    "readiness check",
    {
      correlationId,
      requestId: correlationId,
      http: { method: "GET", path: "/readyz", status: statusCode },
      extra: envCheck.ok
        ? undefined
        : {
            // names only
            missingEnv: envCheck.missing,
          },
    },
    { force: true },
  );

  const res = NextResponse.json(payload, { status: statusCode });
  return addServerTiming(res, nowMs() - start);
}
