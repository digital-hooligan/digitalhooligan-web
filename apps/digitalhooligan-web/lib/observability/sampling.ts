import type { LogLevel } from "./buildLogEnvelope";

function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  // unsigned
  return hash >>> 0;
}

function defaultInfoRateForEnv(env: string): number {
  if (env === "production") return 0.1;
  if (env === "preview") return 0.5;
  return 1.0; // local / unknown
}

export function shouldSampleIn(args: {
  env: string;
  level: LogLevel;
  eventName: string;
  requestId: string | null;
  sampleRateInfoOverride?: number | null;
}): { sampledIn: boolean; rate: number; seed: string; applied: boolean } {
  const { env, level, eventName, requestId } = args;

  const exempt =
    eventName.startsWith("health.") ||
    eventName.startsWith("boot.") ||
    level === "error" ||
    level === "fatal";

  if (exempt) {
    return { sampledIn: true, rate: 1.0, seed: "exempt", applied: false };
  }

  // Only sample info (and debug if ever enabled). Warn consistently in.
  if (level === "warn") {
    return { sampledIn: true, rate: 1.0, seed: "warn", applied: false };
  }

  if (level === "debug") {
    // v0.1: debug defaults off in production; treat as sampled out unless explicitly enabled by LOG_LEVEL.
    return { sampledIn: true, rate: 1.0, seed: "debug", applied: false };
  }

  // info
  const rate =
    typeof args.sampleRateInfoOverride === "number" &&
    isFinite(args.sampleRateInfoOverride)
      ? Math.max(0, Math.min(1, args.sampleRateInfoOverride))
      : defaultInfoRateForEnv(env);

  const seed = `${env}|${level}|${eventName}|${requestId ?? "no-request-id"}`;
  const h = fnv1a32(seed);
  const bucket = (h % 10_000) / 10_000; // 0.0000 - 0.9999

  return { sampledIn: bucket < rate, rate, seed, applied: true };
}
