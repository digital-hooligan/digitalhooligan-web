import { describe, it, expect } from "vitest";
import { normalizePath } from "./normalizePath";

describe("normalizePath()", () => {
  it("strips querystrings", () => {
    const r = normalizePath("/api/test?email=abc@test.com");
    expect(r.path).toBe("/api/test");
  });

  it("strips hash fragments", () => {
    const r = normalizePath("/api/test#frag");
    expect(r.path).toBe("/api/test");
  });

  it("rejects full urls", () => {
    const r = normalizePath("https://domain.com/api/test?x=1");
    expect(r.path).toBe("/");
    expect(r.notes).toContain("rejected_full_url");
  });

  it("caps path length to 256", () => {
    const long = "/" + "a".repeat(300);
    const r = normalizePath(long);
    expect(r.path.length).toBe(256);
  });

  it("enforces leading slash", () => {
    const r = normalizePath("api/test");
    expect(r.path).toBe("/api/test");
  });
});
