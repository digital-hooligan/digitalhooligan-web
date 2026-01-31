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
 * - Proves AuthorityContext v0.2 propagation end-to-end
 * - Serves as reference for future internal APIs
 *
 * This endpoint is intentionally minimal.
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
