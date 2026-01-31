// apps/digitalhooligan-web/middleware.ts
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { FEATURE_FLAGS } from "./lib/config/featureFlags";
import { type InternalApiErrorEnvelope } from "./lib/domain/auth-workspace-v02/types";
import { StubAuthProviderAdapterV02 } from "./lib/domain/auth-workspace-v02/authProviderAdapter";

/**
 * PR0 (Task 0.2): Auth + Workspace MVP scaffolding
 *
 * Constraints:
 * - No marketing gating: public routes must remain open.
 * - No behavioral change unless feature flag is enabled.
 *
 * Internal surface gate (v0.2 target scope):
 * - Web: /ceo/**, /radixos/**
 * - API: /api/internal/**
 *
 * Source: Task 0.2 model + AuthorityContext v0.2 requirements.
 * - 401 if not authenticated (or redirect for internal web)
 * - 403 if authenticated but missing/invalid authority (future PRs)
 *
 * PR0 NOTE:
 * - Auth provider adapter is a stub (always unauthenticated), so enabling the flag
 *   will intentionally deny internal surfaces (fail-closed) until PR1/PR2 land.
 */

/** Strict internal namespace check — prevents accidental marketing gating. */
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

function jsonUnauthorized(message: string, requestId?: string): NextResponse {
  const body: InternalApiErrorEnvelope = {
    data: null,
    error: message,
    meta: requestId ? { requestId } : {},
  };
  return NextResponse.json(body, { status: 401 });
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
  // Flag OFF => preserve current behavior (legacy CEO gate, no middleware gating).
  if (!FEATURE_FLAGS.authWorkspaceV02) {
    return NextResponse.next();
  }

  const kind = classifyPath(request.nextUrl.pathname);
  if (kind === "other") {
    // Explicitly do nothing for public/marketing routes.
    return NextResponse.next();
  }

  // PR0: Auth Boundary stub (always null). Future: swap to real adapter.
  const identity = await StubAuthProviderAdapterV02.getSessionIdentity(request);

  if (!identity) {
    if (kind === "internal-api") {
      return jsonUnauthorized(
        "Unauthorized",
        request.headers.get("x-request-id") ?? undefined,
      );
    }
    // internal-web
    return redirectToCeLogin(request);
  }

  /**
   * PR0: No AuthorityContext is attached yet (Authority Boundary not implemented).
   * Future PR will:
   * - lookup membership in authoritative store
   * - assert workspaceId + membershipId + role
   * - emit AuthorityContext v0.2 and attach server-side
   *
   * Until then, fail-closed for internal surfaces:
   * - authenticated but no authority => 403
   */
  if (kind === "internal-api") {
    const body: InternalApiErrorEnvelope = {
      data: null,
      error: "Forbidden: missing AuthorityContext (v0.2)",
      meta: {},
    };
    return NextResponse.json(body, { status: 403 });
  }

  // internal-web forbidden
  return new NextResponse("Forbidden: missing AuthorityContext (v0.2)", {
    status: 403,
  });
}

/**
 * Limit middleware to internal namespaces only.
 * This is the primary guardrail that prevents marketing gating regressions.
 */
export const config = {
  matcher: ["/ceo/:path*", "/radixos/:path*", "/api/internal/:path*"],
};
