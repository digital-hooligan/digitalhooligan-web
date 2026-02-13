import { logWarn } from "@/lib/observability/logger";
import { normalizePath } from "@/lib/observability/normalizePath";

export const runtime = "nodejs";

type ClientErrorPayload = {
  message?: unknown;
  digest?: unknown;
  path?: unknown;
};

function asShortString(v: unknown, max: number): string | undefined {
  if (typeof v !== "string") return undefined;
  const s = v.trim();
  if (!s) return undefined;
  return s.slice(0, max);
}

export async function POST(req: Request) {
  let payload: ClientErrorPayload = {};
  try {
    payload = (await req.json()) as ClientErrorPayload;
  } catch {
    // ignore parse errors; still respond 204
  }

  const message =
    asShortString(payload.message, 500) ?? "client error reported";
  const digest = asShortString(payload.digest, 200);
  const rawPath = asShortString(payload.path, 512);

  const pathNorm = rawPath ? normalizePath(rawPath) : { path: "/", notes: [] };

  logWarn({
    req,
    eventName: "observability.clientError",
    message: "client error reported",
    http: {
      method: req.method,
      path: pathNorm.path,
      status: 204,
      userAgent: req.headers.get("user-agent") ?? undefined,
    },
    context: {
      // context will be redacted (emails, sensitive keys, long strings)
      client: {
        message,
        digest,
        pathNotes: pathNorm.notes,
      },
    },
  });

  return new Response(null, { status: 204 });
}
