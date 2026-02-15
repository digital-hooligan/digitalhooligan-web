// apps/digitalhooligan-web/lib/api/envelope.ts

export type ApiMeta = {
  appId: string;
  environment: string;
  version: string;
  buildTimestamp: string;
};

export type ApiEnvelope<T> = {
  data: T | null;
  error: { message: string; code?: string; issues?: unknown } | null;
  meta: ApiMeta;
};

function env(name: string, fallback: string): string {
  const v = process.env[name];
  return typeof v === "string" && v.length > 0 ? v : fallback;
}

export function buildMeta(appId: string): ApiMeta {
  return {
    appId,
    environment: env("NODE_ENV", "unknown"),
    version: env("NEXT_PUBLIC_APP_VERSION", "0.0.0"),
    buildTimestamp: env(
      "NEXT_PUBLIC_BUILD_TIMESTAMP",
      new Date().toISOString(),
    ),
  };
}

export function ok<T>(appId: string, data: T): ApiEnvelope<T> {
  return { data, error: null, meta: buildMeta(appId) };
}

export function fail(
  appId: string,
  message: string,
  code?: string,
  issues?: unknown,
): ApiEnvelope<null> {
  return {
    data: null,
    error: { message, code, issues },
    meta: buildMeta(appId),
  };
}
