import { describe, it, expect } from "vitest";
import { shouldSampleIn } from "./sampling";

describe("shouldSampleIn()", () => {
  it("health.* is exempt from sampling", () => {
    const r = shouldSampleIn({
      env: "production",
      level: "info",
      eventName: "health.liveness",
      requestId: "r1",
    });
    expect(r.sampledIn).toBe(true);
    expect(r.applied).toBe(false);
  });

  it("boot.* events are exempt from sampling", () => {
    const r = shouldSampleIn({
      env: "production",
      level: "info",
      eventName: "boot.start",
      requestId: "r1",
    });
    expect(r.sampledIn).toBe(true);
    expect(r.applied).toBe(false);
  });

  it("error and fatal levels are exempt from sampling)", () => {
    const r1 = shouldSampleIn({
      env: "production",
      level: "error",
      eventName: "x",
      requestId: "r1",
    });
    const r2 = shouldSampleIn({
      env: "production",
      level: "fatal",
      eventName: "x",
      requestId: "r1",
    });
    expect(r1.sampledIn).toBe(true);
    expect(r2.sampledIn).toBe(true);
  });

  it("applies env defaults when override missing", () => {
    const local = shouldSampleIn({
      env: "local",
      level: "info",
      eventName: "x",
      requestId: "r1",
    });
    const preview = shouldSampleIn({
      env: "preview",
      level: "info",
      eventName: "x",
      requestId: "r1",
    });
    const prod = shouldSampleIn({
      env: "production",
      level: "info",
      eventName: "x",
      requestId: "r1",
    });

    expect(local.rate).toBe(1.0);
    expect(preview.rate).toBe(0.5);
    expect(prod.rate).toBe(0.1);
  });

  it("is deterministic for same seed", () => {
    const a = shouldSampleIn({
      env: "production",
      level: "info",
      eventName: "evt",
      requestId: "r1",
    });
    const b = shouldSampleIn({
      env: "production",
      level: "info",
      eventName: "evt",
      requestId: "r1",
    });
    expect(a.sampledIn).toBe(b.sampledIn);
    expect(a.seed).toBe(b.seed);
  });
});
