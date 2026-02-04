// apps/digitalhooligan-web/lib/server/upstashRedisRest.ts

type UpstashRedisRestResponse<T> = {
  result: T;
  error?: string;
};

function getUpstashConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) return null;
  return { url, token };
}

export function isUpstashRedisRestConfigured(): boolean {
  return getUpstashConfig() !== null;
}

async function upstashCommand<T>(
  command: ReadonlyArray<string | number>,
): Promise<T> {
  const cfg = getUpstashConfig();
  if (!cfg) {
    throw new Error("Upstash Redis REST is not configured");
  }

  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Upstash Redis REST request failed");
  }

  const data = (await res.json()) as UpstashRedisRestResponse<T>;
  if (data && typeof data === "object" && "error" in data && data.error) {
    throw new Error("Upstash Redis REST returned an error");
  }

  return data.result;
}

export async function redisGet(key: string): Promise<string | null> {
  return await upstashCommand<string | null>(["GET", key]);
}

export async function redisSet(key: string, value: string): Promise<boolean> {
  const result = await upstashCommand<string | null>(["SET", key, value]);
  return result === "OK";
}

export async function redisSetEx(
  key: string,
  value: string,
  ttlSeconds: number,
): Promise<boolean> {
  const result = await upstashCommand<string | null>([
    "SET",
    key,
    value,
    "EX",
    ttlSeconds,
  ]);
  return result === "OK";
}

export async function redisSetNx(key: string, value: string): Promise<boolean> {
  const result = await upstashCommand<string | null>(["SET", key, value, "NX"]);
  return result === "OK";
}

export async function redisSetNxEx(
  key: string,
  value: string,
  ttlSeconds: number,
): Promise<boolean> {
  const result = await upstashCommand<string | null>([
    "SET",
    key,
    value,
    "NX",
    "EX",
    ttlSeconds,
  ]);
  return result === "OK";
}

export async function redisDel(key: string): Promise<number> {
  return await upstashCommand<number>(["DEL", key]);
}
