import { withTiming } from "@/lib/observability/timing";

export const runtime = "nodejs";

export async function GET(req: Request) {
  return withTiming({
    req,
    eventName: "health.liveness",
    message: "healthz ok",
    http: { path: "/healthz" },
    handler: async () => {
      const body = {
        ok: true,
        status: "ok",
        timestamp: new Date().toISOString(),
      };
      return Response.json(body, { status: 200 });
    },
  });
}
