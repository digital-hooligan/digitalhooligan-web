// apps/digitalhooligan-web/app/api/internal/whoami/route.ts

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import {
  requireAuthorityContextV02,
  toInternalApiErrorEnvelope,
} from "../../../../lib/server/requireAuthorityContextV02";

/**
 * Internal harness endpoint.
 *
 * Purpose:
 * - Validates end-to-end AuthorityContext v0.2 propagation during development
 * - Acts as a reference shape for future internal APIs
 *
 * Scope:
 * - This endpoint is intentionally minimal
 * - It is not intended for public or long-term external use
 */
export async function GET(request: NextRequest) {
  try {
    const ctx = requireAuthorityContextV02(request);

    return NextResponse.json({
      data: {
        userId: ctx.userId,
        workspaceId: ctx.workspaceId,
        membershipId: ctx.membershipId,
        role: ctx.role,
        authorityProofType: ctx.authorityProofType,
      },
      error: null,
      meta: {},
    });
  } catch (err) {
    const { body, status } = toInternalApiErrorEnvelope(err);
    return NextResponse.json(body, { status });
  }
}
