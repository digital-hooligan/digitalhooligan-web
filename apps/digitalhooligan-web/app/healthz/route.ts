import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/lib/observability/logger";
import { addServerTiming, nowMs } from "@/lib/observability/timing";

export const runtime = "nodejs";

function env(name: string): string | undefined {
  return process.env[name];
}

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

export async function GET(req: NextRequest) {
  const start = nowMs();
  const correlationId = req.headers.get("x-correlation-id");

  const meta = buildMeta();
  const payload = {
    status: "ok",
    appId: meta.appId,
    environment: meta.environment,
    version: meta.version,
    gitSha: meta.gitSha,
    buildTimestamp: meta.buildTimestamp,
    time: new Date().toISOString(),
  };

  // Health logs must not under any circumstances be sampled.
  logger.info(
    "health.liveness",
    "liveness check",
    {
      correlationId,
      requestId: correlationId,
      http: { method: "GET", path: "/healthz", status: 200 },
    },
    { force: true },
  );

  const res = NextResponse.json(payload, { status: 200 });
  return addServerTiming(res, nowMs() - start);
}
