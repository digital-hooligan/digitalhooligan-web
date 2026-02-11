import { NextRequest, NextResponse } from "next/server";
import {
  CORRELATION_HEADER,
  FeatureFlagService,
  createAuditWriter,
  createLogger,
  assertAuthority,
  type AuthorityContext,
} from "@digitalhooligan/shared-platform-primitives";
import { createFileAuditStore } from "@digitalhooligan/shared-platform-primitives/node";

function appIdentity() {
  return {
    appId: "digitalhooligan-web",
    environment: process.env.NODE_ENV ?? "unknown",
    version: process.env.NEXT_PUBLIC_APP_VERSION ?? "0.0.0",
    buildTimestamp:
      process.env.NEXT_PUBLIC_BUILD_TIMESTAMP ?? new Date(0).toISOString(),
  };
}

const flags = new FeatureFlagService({
  overridesByEnv: {
    prod: {
      "audit.viewer.enabled": false,
      "notifications.enabled": false,
      "permissions.enforce": false,
    },
    production: {
      "audit.viewer.enabled": false,
      "notifications.enabled": false,
      "permissions.enforce": false,
    },
    local: { "audit.viewer.enabled": true },
    dev: { "audit.viewer.enabled": true },
  },
});

export async function GET(req: NextRequest) {
  const correlationId = req.headers.get(CORRELATION_HEADER) ?? "missing";

  // Guardrails: every shared-primitives consumer asserts a minimal AuthorityContext (no auth/identity implied).
  const authority: AuthorityContext = assertAuthority({
    environment: (process.env.NODE_ENV ??
      "unknown") as AuthorityContext["environment"],
    actorType: "system",
    dataClass: "internal",
    correlationId,
  });

  const logger = createLogger({ identity: appIdentity() });

  const flag = flags.evaluate(
    {
      environment: (process.env.NODE_ENV ?? "unknown").toLowerCase(),
      requestCache: new Map(),
    },
    "audit.viewer.enabled",
  );

  if (!flag.value) {
    logger.warn({
      class: "system",
      event: "audit.viewer_disabled",
      correlationId: authority.correlationId ?? correlationId,
      origin: {
        module: "digitalhooligan-web/api/audit/events",
        function: "GET",
      },
      meta: { reason: flag.reason },
      message: "Audit viewer disabled by feature flag",
    });

    return NextResponse.json({ ok: false, error: "disabled" }, { status: 404 });
  }

  const limitParam = req.nextUrl.searchParams.get("limit");
  const limit = Math.max(1, Math.min(200, Number(limitParam ?? "50") || 50));

  const store = createFileAuditStore();
  const writer = createAuditWriter({
    store,
    onChainReset: async (cid: string) => {
      await store.append({
        id: "chain-reset-marker",
        timestamp: new Date().toISOString(),
        action: "audit.chain_reset",
        correlationId: cid,
        severity: "WARN",
        meta: { note: "Audit chain reset detected (best-effort)" },
        integrity: { hash: "chain-reset-marker" },
      });
    },
  });

  await writer.append({
    action: "audit.read_tail",
    correlationId: authority.correlationId ?? correlationId,
    meta: { limit },
    severity: "INFO",
  });

  const events = await store.readTail(limit);

  logger.info({
    class: "audit",
    event: "audit.tail_served",
    correlationId: authority.correlationId ?? correlationId,
    origin: { module: "digitalhooligan-web/api/audit/events", function: "GET" },
    meta: { limit, count: events.length },
    message: "Served audit tail",
  });

  return NextResponse.json({ ok: true, events, limit, flag }, { status: 200 });
}
