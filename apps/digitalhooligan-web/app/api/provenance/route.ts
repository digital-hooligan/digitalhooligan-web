// apps/digitalhooligan-web/app/api/provenance/route.ts

import { NextResponse } from "next/server";
import { assertValidProvenanceStub } from "@/lib/provenance";
import { fail, ok } from "@/lib/api/envelope";

/**
 * Provenance Stub API (v0.1)
 * - POST: validates payload and echoes validated stub (wrapped)
 * - Hard rejects on schema/guardrail failure (400)
 *
 * NOTE: Identity is not to be embedded in stub payload; identity stays in envelope meta.
 */

const APP_ID = "digitalhooligan-web";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const stub = assertValidProvenanceStub(body);
    return NextResponse.json(ok(APP_ID, stub), { status: 200 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Invalid payload";
    // If validator provided issues, they’re encoded in the message lines.
    return NextResponse.json(
      fail(APP_ID, "Invalid ProvenanceStub", "BAD_REQUEST", message),
      {
        status: 400,
      },
    );
  }
}
