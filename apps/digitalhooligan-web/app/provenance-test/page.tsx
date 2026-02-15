"use client";

import { useState } from "react";
import { ProvenanceDrawer } from "@/components/provenance/ProvenanceDrawer";
import type { ProvenanceStub } from "@/lib/provenance/provenanceStubTypes";

const stub: ProvenanceStub = {
  provenance_stub_version: "0.1",
  stub_id: "provstub_0000001",
  claim_id: "claim_00000001",
  claim_text: "Example evidence-backed claim.",
  claim_kind: "fact",
  as_of: "2026-02-15T13:05:00Z",
  entity: { type: "company", label: "Invariant" },
  source_refs: [
    {
      source_id: "source_0000001",
      title: "Example Source",
      publisher: "Example Publisher",
      published_at: "unknown",
      url: "https://example.com",
      excerpt: "Quoted evidence excerpt.",
      open_mode: "direct_url",
    },
  ],
  why_we_believe: [
    {
      id: "why_00000001",
      text: "This conclusion derives from the cited source.",
      source_ids: ["source_0000001"],
    },
  ],
  conflicts: [
    {
      id: "conf_00000001",
      summary: "Two sources provide conflicting details.",
      source_ids: ["source_0000001"],
      resolved: false,
    },
  ],
  uncertainties: [
    {
      id: "unc_00000001",
      text: "Some details remain uncertain given current evidence.",
      source_ids: ["source_0000001"],
    },
  ],
};

export default function ProvenanceTestPage() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-10 space-y-4">
      <div className="text-xl font-semibold">Provenance Test Surface</div>
      <div className="text-sm opacity-80">
        Temporary route for screenshot capture.
      </div>

      <button
        className="rounded-md border px-3 py-2 text-sm"
        onClick={() => setOpen(true)}
      >
        Open Provenance
      </button>

      <ProvenanceDrawer
        open={open}
        onClose={() => setOpen(false)}
        stub={stub}
      />
    </div>
  );
}
