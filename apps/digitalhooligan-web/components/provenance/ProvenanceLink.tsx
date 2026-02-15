// apps/digitalhooligan-web/components/provenance/ProvenanceLink.tsx

"use client";

import React from "react";
import type { ProvenanceStub } from "@/lib/provenance";
import { ProvenanceDrawer } from "./ProvenanceDrawer";

/**
 * Primary UI placement:
 * Under a Solum-generated claim: a "View Source" button that opens read-only drawer.
 */
export function ProvenanceLink({
  stub,
  resolveContextPackHref,
}: {
  stub: ProvenanceStub;
  resolveContextPackHref?: (contextPackId: string) => string;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <button
        type="button"
        className="rounded-md border px-3 py-1 text-sm"
        onClick={() => setOpen(true)}
      >
        View Source
      </button>

      <ProvenanceDrawer
        open={open}
        onClose={() => setOpen(false)}
        stub={stub}
        resolveContextPackHref={resolveContextPackHref}
      />
    </>
  );
}
