// apps/digitalhooligan-web/middleware.ts
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { FEATURE_FLAGS } from "./lib/config/featureFlags";
import type { InternalApiErrorEnvelope } from "./lib/domain/auth-workspace-v02/types";
import { getAuthProviderAdapterV02 } from "./lib/domain/auth-workspace-v02/authProvider";
import { getWorkspaceServiceV02 } from "./lib/domain/auth-workspace-v02/workspaceServiceImpl";
import {
  buildAuthorityContextV02,
  encodeAuthorityContextHeaderV02,
} from "./lib/domain/auth-workspace-v02/authorityContext";

/**
 * Task 0.2 — PR2: Authority Boundary (server-lookup)
 *
 * Internal surface scope (v0.2):
 * - Web: /ceo/**, /radixos/**
 * - API: /api/internal/**
 *
 * Flag OFF path keeps current runtime behavior.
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
  if (!FEATURE_FLAGS.authWorkspaceV02) {
    return NextResponse.next();
  }

  const kind = classifyPath(request.nextUrl.pathname);
  if (kind === "other") {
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

  const workspaceService = getWorkspaceServiceV02();
  let membership = await workspaceService.getActiveMembershipForUser(
    identity.userId,
  );

  /**
   * First-run bootstrap:
   * - If this is the first authenticated user, create a default workspace + CEO membership.
   * - Idempotent and fail-closed if bootstrap already happened for someone else.
   */
  if (!membership) {
    try {
      const bootstrapped =
        await workspaceService.bootstrapDefaultWorkspaceForFirstUser(
          identity.userId,
        );
      membership = bootstrapped.membership;
    } catch {
      membership = null;
    }
  }

  if (!membership) {
    if (kind === "internal-api") {
      return jsonError(403, "Forbidden: membership not available (v0.2)");
    }
    return new NextResponse("Forbidden: membership not available (v0.2)", {
      status: 403,
    });
  }

  const ctx = buildAuthorityContextV02({ request, identity, membership });
  const encoded = encodeAuthorityContextHeaderV02(ctx);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-dh-authority-context-v02", encoded);

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

/**
 * Middleware is limited to internal namespaces only.
 * Public/marketing routes are outside the matcher.
 */
export const config = {
  matcher: ["/ceo/:path*", "/radixos/:path*", "/api/internal/:path*"],
};
