import { describe, it, expect } from "vitest";
import { withTiming } from "./timing";

describe("withTiming()", () => {
  it("sets Server-Timing header", async () => {
    const req = new Request("http://localhost/api/test", {
      method: "GET",
      headers: { "x-correlation-id": "c1" },
    });

    const res = await withTiming({
      req,
      eventName: "test.timing",
      message: "timing test",
      http: { path: "/api/test" },
      handler: async () => new Response("ok", { status: 200 }),
    });

    const st = res.headers.get("Server-Timing");
    expect(st).toBeTruthy();
    expect(st).toMatch(/^app;dur=\d+$/);
  });
});
