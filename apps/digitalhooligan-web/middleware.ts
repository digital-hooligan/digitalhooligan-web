// apps/digitalhooligan-web/middleware.ts
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { FEATURE_FLAGS } from "./lib/config/featureFlags";
import type { InternalApiErrorEnvelope } from "./lib/domain/auth-workspace-v02/types";
import { getAuthProviderAdapterV02 } from "./lib/domain/auth-workspace-v02/authProvider";

/**
 * Task 0.2 — PR1: Auth Boundary adapter wiring
 *
 * Constraints:
 * - Public/marketing routes remain open.
 * - No runtime changes unless AUTH_WORKSPACE_V02 is enabled.
 *
 * Internal surface scope (v0.2):
 * - Web: /ceo/**, /radixos/**
 * - API: /api/internal/**
 *
 * PR1 note:
 * - AuthorityContext emission is not implemented yet.
 * - With dev bypass enabled, internal routes can pass the identity step, but
 *   still stop at missing AuthorityContext (403) until PR2.
 */

function classifyPath(
  pathname: string,
): "internal-api" | "internal-web" | "other" {
  if (pathname.startsWith("/api/internal/") || pathname === "/api/internal")
    return "internal-api";
  if (pathname.startsWith("/ceo/") || pathname === "/ceo")
    return "internal-web";
  if (pathname.startsWith("/radixos/") || pathname === "/radixos")
    return "internal-web";
  return "other";
}

function jsonError(
  status: number,
  error: string,
  meta?: Record<string, unknown>,
): NextResponse {
  const body: InternalApiErrorEnvelope = {
    data: null,
    error,
    meta: meta ?? {},
  };
  return NextResponse.json(body, { status });
}

function redirectToCeLogin(request: NextRequest): NextResponse {
  const url = request.nextUrl.clone();
  url.pathname = "/ce-login";
  url.searchParams.set(
    "next",
    request.nextUrl.pathname + request.nextUrl.search,
  );
  return NextResponse.redirect(url);
}

export async function middleware(request: NextRequest) {
  // Flag OFF => preserve current behavior.
  if (!FEATURE_FLAGS.authWorkspaceV02) {
    return NextResponse.next();
  }

  const kind = classifyPath(request.nextUrl.pathname);
  if (kind === "other") {
    // Public/marketing routes are not gated.
    return NextResponse.next();
  }

  const adapter = getAuthProviderAdapterV02();
  const identity = await adapter.getSessionIdentity(request);

  if (!identity) {
    if (kind === "internal-api") {
      const requestId = request.headers.get("x-request-id") ?? undefined;
      return jsonError(401, "Unauthorized", requestId ? { requestId } : {});
    }
    return redirectToCeLogin(request);
  }

  // PR2 will attach/emit AuthorityContext. Until then, deny internal surfaces.
  if (kind === "internal-api") {
    return jsonError(403, "Forbidden: AuthorityContext not available (v0.2)");
  }

  return new NextResponse("Forbidden: AuthorityContext not available (v0.2)", {
    status: 403,
  });
}

/**
 * Middleware is limited to internal namespaces only.
 * This keeps public/marketing routes outside the gate.
 */
export const config = {
  matcher: ["/ceo/:path*", "/radixos/:path*", "/api/internal/:path*"],
};
