// apps/digitalhooligan-web/components/provenance/__tests__/ProvenanceDrawer.test.tsx

import React from "react";
import { describe, expect, test } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import type { ProvenanceStub } from "@/lib/provenance";
import { ProvenanceDrawer } from "../ProvenanceDrawer";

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

test("drawer is read-only and renders sources + metadata", () => {
  const onClose = vi.fn();
  render(<ProvenanceDrawer open={true} onClose={onClose} stub={stub()} />);
  expect(screen.getByText("Provenance")).toBeInTheDocument();
  expect(screen.getByText("Sources")).toBeInTheDocument();
  expect(screen.getByText("ID: source_0000001")).toBeInTheDocument();
  expect(screen.getByText("Publisher: Publisher")).toBeInTheDocument();
  expect(screen.getByText("Published: unknown")).toBeInTheDocument();
  expect(screen.getByText("Open mode: direct_url")).toBeInTheDocument();
});

test("renders why-we-believe bullets linked to sources", () => {
  const onClose = vi.fn();
  render(<ProvenanceDrawer open={true} onClose={onClose} stub={stub()} />);
  expect(screen.getByText("Why we believe this")).toBeInTheDocument();
  // source id link label
  expect(screen.getByText("[source_0000001]")).toBeInTheDocument();
});

test("no workflow UI elements are present", () => {
  const onClose = vi.fn();
  render(<ProvenanceDrawer open={true} onClose={onClose} stub={stub()} />);
  // Explicit guard: none of these strings appear
  expect(screen.queryByText(/Approve/i)).toBeNull();
  expect(screen.queryByText(/Decision/i)).toBeNull();
  expect(screen.queryByText(/Next step/i)).toBeNull();
});

test("close works", () => {
  const onClose = vi.fn();
  render(<ProvenanceDrawer open={true} onClose={onClose} stub={stub()} />);
  fireEvent.click(
    screen.getByRole("button", { name: /close provenance drawer/i }),
  );
  expect(onClose).toHaveBeenCalledTimes(1);
});
