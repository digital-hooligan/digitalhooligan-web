// apps/digitalhooligan-web/lib/provenance/__tests__/validateProvenanceStub.test.ts

import { describe, expect, test } from "vitest";
import { validateProvenanceStub } from "../validateProvenanceStub";
import type { ProvenanceStub } from "../provenanceStubTypes";

function baseStub(): ProvenanceStub {
  return {
    provenance_stub_version: "0.1",
    stub_id: "provstub_0000001",
    claim_id: "claim_00000001",
    claim_text: "Example claim text.",
    claim_kind: "fact",
    as_of: "2026-02-15T13:05:00Z",
    entity: { type: "company", label: "Invariant" },
    source_refs: [
      {
        source_id: "source_0000001",
        title: "Example Source",
        publisher: "Example Publisher",
        published_at: "unknown",
        url: "https://example.com/source",
        excerpt: "Quoted excerpt.",
        open_mode: "direct_url",
      },
    ],
    why_we_believe: [
      {
        id: "why_00000001",
        text: "Bullet linked to source.",
        source_ids: ["source_0000001"],
      },
    ],
  };
}

test("valid stub passes", () => {
  const res = validateProvenanceStub(baseStub());
  expect(res.ok).toBe(true);
  expect(res.issues).toHaveLength(0);
});

test("rejects invalid EntityType", () => {
  const s = structuredClone(baseStub());
  s.entity.type = "not_a_type" as unknown as typeof s.entity.type;
  const res = validateProvenanceStub(s);
  expect(res.ok).toBe(false);
  expect(res.issues.some((i) => i.path === "$.entity.type")).toBe(true);
});

test("rejects missing source fields (title)", () => {
  const s = structuredClone(baseStub());
  const sr = s.source_refs[0] as { title?: string };
  delete sr.title;
  const res = validateProvenanceStub(s);
  expect(res.ok).toBe(false);
  expect(
    res.issues.some((i) => i.path.includes("$.source_refs[0].title")),
  ).toBe(true);
});

test("rejects invalid EntityType", () => {
  const s = structuredClone(baseStub());
  s.entity.type = "not_a_type" as unknown as typeof s.entity.type;
  const res = validateProvenanceStub(s);
  expect(res.ok).toBe(false);
  expect(res.issues.some((i) => i.path === "$.entity.type")).toBe(true);
});

test("rejects invalid EntityType", () => {
  const s = structuredClone(baseStub());
  s.entity.type = "not_a_type" as unknown as typeof s.entity.type;
  const res = validateProvenanceStub(s);
  expect(res.ok).toBe(false);
  expect(res.issues.some((i) => i.path === "$.as_of")).toBe(true);
});

test("conflicts reference valid source_ids", () => {
  const s = structuredClone(baseStub());
  s.conflicts = [
    {
      id: "conf_0000001",
      summary: "Two sources disagree.",
      source_ids: ["source_DOES_NOT_EXIST"],
      resolved: false,
    },
  ];
  const res = validateProvenanceStub(s);
  expect(res.ok).toBe(false);
  expect(
    res.issues.some((i) => i.path.includes("$.conflicts[0].source_ids[0]")),
  ).toBe(true);
});

test("conditional validation: fact + unresolved conflict => uncertainties required", () => {
  const s = structuredClone(baseStub());
  s.conflicts = [
    {
      id: "conf_0000001",
      summary: "Disagreement.",
      source_ids: ["source_0000001"],
      resolved: false,
    },
  ];
  delete s.uncertainties;
  const res = validateProvenanceStub(s);
  expect(res.ok).toBe(false);
  expect(res.issues.some((i) => i.path === "$.uncertainties")).toBe(true);
});

test("why_we_believe bullets ß link to >=1 valid source", () => {
  const s = structuredClone(baseStub());
  s.why_we_believe[0].source_ids = [];
  const res = validateProvenanceStub(s);
  expect(res.ok).toBe(false);
  expect(
    res.issues.some((i) => i.path.includes("$.why_we_believe[0].source_ids")),
  ).toBe(true);
});

test("context_pack open_mode requires context_pack_id", () => {
  const s = structuredClone(baseStub());
  s.source_refs[0].open_mode = "context_pack";
  delete s.source_refs[0].context_pack_id;
  const res = validateProvenanceStub(s);
  expect(res.ok).toBe(false);
  expect(
    res.issues.some((i) => i.path.includes("$.source_refs[0].context_pack_id")),
  ).toBe(true);
});
