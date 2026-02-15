// apps/digitalhooligan-web/lib/provenance/__tests__/ProvenanceDrawer.ssr.test.ts

import { describe, expect, test } from "vitest";
import React from "react";
import { renderToString } from "react-dom/server";
import type { ProvenanceStub } from "../provenanceStubTypes";
import { ProvenanceDrawer } from "@/components/provenance/ProvenanceDrawer";

function stub(): ProvenanceStub {
  return {
    provenance_stub_version: "0.1",
    stub_id: "provstub_0000001",
    claim_id: "claim_00000001",
    claim_text: "A claim.",
    claim_kind: "fact",
    as_of: "2026-02-15T13:05:00Z",
    entity: { type: "company", label: "Invariant" },
    source_refs: [
      {
        source_id: "source_0000001",
        title: "Source A",
        publisher: "Publisher",
        published_at: "unknown",
        url: "https://example.com/a",
        excerpt: "Excerpt A",
        open_mode: "direct_url",
      },
    ],
    why_we_believe: [
      {
        id: "why_00000001",
        text: "Because source A says so.",
        source_ids: ["source_0000001"],
      },
    ],
    uncertainties: [
      {
        id: "unc_00000001",
        text: "Some uncertainty.",
        source_ids: ["source_0000001"],
      },
    ],
    conflicts: [
      {
        id: "conf_00000001",
        summary: "A conflict.",
        source_ids: ["source_0000001"],
        resolved: false,
      },
    ],
  };
}

function renderDrawerHtml() {
  // No JSX: keeps this file valid .ts under Vite/esbuild transform settings.
  return renderToString(
    React.createElement(ProvenanceDrawer, {
      open: true,
      onClose: () => {},
      stub: stub(),
    }),
  );
}

describe("ProvenanceDrawer SSR", () => {
  test("renders sources with traceability metadata and why-we-believe source links", () => {
    const html = renderDrawerHtml();

    // Headings
    expect(html).toContain("Provenance");
    expect(html).toContain("Sources");
    expect(html).toContain("Why we believe this");

    // Traceability metadata
    expect(html).toContain("ID: source_0000001");
    expect(html).toContain("Publisher: Publisher");
    expect(html).toContain("Published: unknown");
    expect(html).toContain("Open mode: direct_url");
    expect(html).toContain("URL: https://example.com/a");
    expect(html).toContain("Excerpt A");

    // Bullet renders + shows source id token
    expect(html).toContain("Because source A says so.");
    expect(html).toContain("[source_0000001]");
  });

  test("does not render workflow authority language", () => {
    const html = renderDrawerHtml();

    expect(html).not.toMatch(/Approve/i);
    expect(html).not.toMatch(/Decision/i);
    expect(html).not.toMatch(/Next step/i);
  });
});
