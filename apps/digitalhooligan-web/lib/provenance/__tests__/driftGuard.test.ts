// apps/digitalhooligan-web/lib/provenance/__tests__/driftGuard.test.ts

import { describe, expect, test } from "vitest";
import { validateProvenanceStub } from "../validateProvenanceStub";
import type { ProvenanceStub } from "../provenanceStubTypes";

function stubWithText(text: string): ProvenanceStub {
  return {
    provenance_stub_version: "0.1",
    stub_id: "provstub_0000001",
    claim_id: "claim_00000001",
    claim_text: text,
    claim_kind: "unknown",
    as_of: "2026-02-15T13:05:00Z",
    entity: { type: "company" },
    source_refs: [
      {
        source_id: "source_0000001",
        title: "Example Source",
        open_mode: "direct_url",
        url: "https://example.com",
      },
    ],
    why_we_believe: [
      { id: "why_00000001", text: "Reason.", source_ids: ["source_0000001"] },
    ],
  };
}

test("prohibited term fails with field path", () => {
  const res = validateProvenanceStub(stubWithText("We recommend doing X."));
  expect(res.ok).toBe(false);
  expect(
    res.issues.some(
      (i) => i.path === "$.claim_text" && i.message.includes("recommend"),
    ),
  ).toBe(true);
});

test("percent patterns fail with field path", () => {
  const res = validateProvenanceStub(
    stubWithText("Accuracy improved by 12.5%."),
  );
  expect(res.ok).toBe(false);
  expect(
    res.issues.some(
      (i) => i.path === "$.claim_text" && i.message.includes("percent"),
    ),
  ).toBe(true);
});

test("score/rating token fails", () => {
  const res = validateProvenanceStub(stubWithText("We computed a score of 7."));
  expect(res.ok).toBe(false);
  expect(
    res.issues.some(
      (i) => i.path === "$.claim_text" && i.message.includes("score"),
    ),
  ).toBe(true);
});
