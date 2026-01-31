// apps/digitalhooligan-web/lib/domain/auth-workspace-v02/authorityContext.ts

import type { NextRequest } from "next/server";
import type { AuthorityContextV02, MembershipV02 } from "./types";
import type { AuthSessionIdentityV02 } from "./authProviderAdapter";

type RuntimeEnv = "local" | "preview" | "production";

function getRuntimeEnv(): RuntimeEnv {
  const vercelEnv = process.env.VERCEL_ENV;
  if (vercelEnv === "production") return "production";
  if (vercelEnv === "preview") return "preview";
  return "local";
}

function getVersion(): string {
  // Avoid importing package.json in middleware/edge runtime.
  return process.env.APP_VERSION ?? "0.0.0";
}

function getBuildTimestamp(): string {
  return process.env.BUILD_TIMESTAMP ?? new Date().toISOString();
}

function getRequestId(request: NextRequest): string {
  const header = request.headers.get("x-request-id");
  if (header && header.trim().length > 0) return header;

  // Web Crypto is available in Next runtime.
  return crypto.randomUUID();
}

function base64UrlEncodeUtf8(input: string): string {
  // btoa expects latin1; encode via percent-encoding.
  const utf8 = encodeURIComponent(input).replace(/%([0-9A-F]{2})/g, (_, hex) =>
    String.fromCharCode(parseInt(hex, 16)),
  );
  const b64 = btoa(utf8);
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

export function encodeAuthorityContextHeaderV02(
  ctx: AuthorityContextV02,
): string {
  return base64UrlEncodeUtf8(JSON.stringify(ctx));
}

export function buildAuthorityContextV02(args: {
  request: NextRequest;
  identity: AuthSessionIdentityV02;
  membership: MembershipV02;
}): AuthorityContextV02 {
  const { request, identity, membership } = args;

  return {
    appId: "digitalhooligan-web",
    environment: getRuntimeEnv(),
    version: getVersion(),
    buildTimestamp: getBuildTimestamp(),
    requestId: getRequestId(request),
    assertedAt: new Date().toISOString(),

    userId: identity.userId,
    workspaceId: membership.workspaceId,
    membershipId: membership.membershipId,
    role: membership.role,

    identityProofType: identity.identityProofType,
    authorityProofType: "server-lookup",
    issuer: "digitalhooligan-web",
  };
}
