// apps/digitalhooligan-web/lib/domain/auth-workspace-v02/types.ts

/**
 * Auth + Workspace Canon v0.2 — domain types
 *
 * Source: Contract Specs (v0.2)
 */

export type RoleV02 = "ceo" | "operator" | "founder" | "observer" | "member";

export interface UserV02 {
  userId: string;
  primaryEmail?: string;
  displayName?: string;
  authProvider: string;
  authSubject: string;
  createdAt: string; // ISO

  // conventions (optional in v0.2; stored when available)
  updatedAt?: string; // ISO
  deletedAt?: string; // ISO

  lastLoginAt?: string; // ISO
}

export interface WorkspaceV02 {
  workspaceId: string;
  name: string;
  createdAt: string; // ISO

  // conventions (optional in v0.2; stored when available)
  updatedAt?: string; // ISO
  deletedAt?: string; // ISO

  createdByUserId: string;
}

export interface MembershipV02 {
  membershipId: string;
  userId: string;
  workspaceId: string;
  role: RoleV02;
  status: "active" | "disabled";
  createdAt: string; // ISO

  // conventions (optional in v0.2; stored when available)
  updatedAt?: string; // ISO
  deletedAt?: string; // ISO
}

export interface AuthorityContextV02 {
  // provenance
  appId: string;
  environment: "local" | "preview" | "production";
  version: string; // semver
  buildTimestamp: string; // ISO
  requestId: string;
  assertedAt: string; // ISO

  // bindings
  userId: string;
  workspaceId: string;
  membershipId: string;
  role: RoleV02;

  // proof
  identityProofType: "session-cookie" | "jwt" | "opaque-session";
  authorityProofType: "signed-context" | "server-lookup";
  issuer: string;
  signature?: string; // used when authorityProofType === "signed-context"
}

/**
 * Internal API error envelope (v0.2).
 */
export interface InternalApiErrorEnvelope {
  data: null;
  error: string;
  meta: Record<string, unknown>;
}
