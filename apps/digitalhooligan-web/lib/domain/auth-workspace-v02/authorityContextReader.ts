// apps/digitalhooligan-web/lib/domain/auth-workspace-v02/authorityContextReader.ts

import type { AuthorityContextV02 } from "./types";

export class AuthorityContextErrorV02 extends Error {
  public readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "AuthorityContextErrorV02";
    this.status = status;
  }
}

function base64UrlDecodeToUtf8(input: string): string {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "===".slice((normalized.length + 3) % 4);

  const binary = atob(padded);
  const percentEncoded = Array.from(binary)
    .map((c) => `%${c.charCodeAt(0).toString(16).padStart(2, "0")}`)
    .join("");
  return decodeURIComponent(percentEncoded);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isRoleV02(value: unknown): value is AuthorityContextV02["role"] {
  return (
    value === "ceo" ||
    value === "operator" ||
    value === "founder" ||
    value === "observer" ||
    value === "member"
  );
}

function validateAuthorityContextV02(value: unknown): AuthorityContextV02 {
  if (!value || typeof value !== "object") {
    throw new AuthorityContextErrorV02("Invalid AuthorityContext payload", 403);
  }

  const v = value as Partial<AuthorityContextV02>;

  const requiredStrings: Array<keyof AuthorityContextV02> = [
    "appId",
    "environment",
    "version",
    "buildTimestamp",
    "requestId",
    "assertedAt",
    "userId",
    "workspaceId",
    "membershipId",
    "issuer",
    "identityProofType",
    "authorityProofType",
  ];

  for (const key of requiredStrings) {
    if (!isNonEmptyString(v[key])) {
      throw new AuthorityContextErrorV02(
        `AuthorityContext missing field: ${String(key)}`,
        403,
      );
    }
  }

  if (!isRoleV02(v.role)) {
    throw new AuthorityContextErrorV02("AuthorityContext invalid role", 403);
  }

  if (
    v.authorityProofType !== "server-lookup" &&
    v.authorityProofType !== "signed-context"
  ) {
    throw new AuthorityContextErrorV02(
      "AuthorityContext invalid authorityProofType",
      403,
    );
  }

  if (
    v.identityProofType !== "session-cookie" &&
    v.identityProofType !== "jwt" &&
    v.identityProofType !== "opaque-session"
  ) {
    throw new AuthorityContextErrorV02(
      "AuthorityContext invalid identityProofType",
      403,
    );
  }

  if (v.authorityProofType === "signed-context") {
    if (!isNonEmptyString(v.signature)) {
      throw new AuthorityContextErrorV02(
        "AuthorityContext missing signature",
        403,
      );
    }
  }

  return v as AuthorityContextV02;
}

export function readAuthorityContextV02FromHeaders(
  headers: Headers,
): AuthorityContextV02 {
  const raw = headers.get("x-dh-authority-context-v02");
  if (!raw) {
    throw new AuthorityContextErrorV02("AuthorityContext header missing", 403);
  }

  let decoded: unknown;
  try {
    const json = base64UrlDecodeToUtf8(raw);
    decoded = JSON.parse(json);
  } catch {
    throw new AuthorityContextErrorV02("AuthorityContext decode failed", 403);
  }

  return validateAuthorityContextV02(decoded);
}
