import { describe, it, expect } from "vitest";
import { buildLogEnvelope } from "./buildLogEnvelope";

describe("buildLogEnvelope()", () => {
  it("includes all required keys and enforces redaction types", () => {
    const env = buildLogEnvelope({
      level: "info",
      eventName: "test.event",
      message: "test message",
      correlationId: "c1",
      requestId: "r1",
      redaction: { applied: false, notes: [] },
    });

    expect(env).toHaveProperty("appId");
    expect(env).toHaveProperty("environment");
    expect(env).toHaveProperty("version");
    expect(env).toHaveProperty("buildTimestamp");

    expect(env).toHaveProperty("timestamp");
    expect(env).toHaveProperty("level");
    expect(env).toHaveProperty("message");
    expect(env).toHaveProperty("eventName");

    expect(env).toHaveProperty("correlationId");
    expect(env).toHaveProperty("requestId");

    expect(env).toHaveProperty("deploy.gitSha");
    expect(env).toHaveProperty("deploy.deployId");

    expect(typeof env.redaction.applied).toBe("boolean");
    expect(Array.isArray(env.redaction.notes)).toBe(true);
    expect(env.redaction.notes).toEqual([]);
  });

  it("defaults redaction.notes to empty array if invalid input provided (runtime)", () => {
    const badRedaction = { applied: true, notes: "nope" } as unknown as {
      applied: boolean;
      notes: string[];
    };

    const env = buildLogEnvelope({
      level: "info",
      eventName: "test.event",
      message: "test message",
      redaction: badRedaction,
    });

    expect(Array.isArray(env.redaction.notes)).toBe(true);
    expect(env.redaction.notes).toEqual([]);
  });
});
