import { withTiming } from "@/lib/observability/timing";

export const runtime = "nodejs";

function requiredEnvNames(): string[] {
  // Names only. Values under no circumstances are to be echoed.
  return [
    "APP_ID",
    "OBS_ENVIRONMENT",
    "RELEASE_VERSION",
    "GIT_SHA",
    "BUILD_TIMESTAMP",
  ];
}

export async function GET(req: Request) {
  return withTiming({
    req,
    eventName: "health.readiness",
    message: "readyz check",
    http: { path: "/readyz" },
    handler: async () => {
      const required = requiredEnvNames();
      const missing = required.filter((k) => !process.env[k]);

      const buildMetaOk = Boolean(
        process.env.RELEASE_VERSION && process.env.BUILD_TIMESTAMP,
      );

      const ok = missing.length === 0 && buildMetaOk;

      const body = {
        ok,
        status: ok ? "ready" : "not_ready",
        timestamp: new Date().toISOString(),
        checks: {
          env: {
            required,
            missing,
          },
          buildMeta: {
            ok: buildMetaOk,
          },
        },
      };

      return Response.json(body, { status: ok ? 200 : 503 });
    },
  });
}
