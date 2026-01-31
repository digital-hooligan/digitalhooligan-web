// apps/digitalhooligan-web/lib/domain/auth-workspace-v02/types.ts

/**
 * Auth + Workspace Canon v0.2 — shared stable domain types
 *
 * Source: Contract Specs (v0.2)
 * - Domain types are stable and should not drift without a version bump.
 * - No persistence is implemented in PR0.
 */

export type RoleV02 = "ceo" | "operator" | "founder" | "observer" | "member";

export interface UserV02 {
  userId: string;
  primaryEmail?: string;
  displayName?: string;
  authProvider: string;
  authSubject: string;
  createdAt: string; // ISO
  lastLoginAt?: string; // ISO
}

export interface WorkspaceV02 {
  workspaceId: string;
  name: string;
  createdAt: string; // ISO
  createdByUserId: string;
}

export interface MembershipV02 {
  membershipId: string;
  userId: string;
  workspaceId: string;
  role: RoleV02;
  status: "active" | "disabled";
  createdAt: string; // ISO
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
  signature?: string; // required when authorityProofType === "signed-context"
}

/**
 * Standardized internal API error contract (v0.2).
 * Source: Task 0.2 Model (MVP)
 */
export interface InternalApiErrorEnvelope {
  data: null;
  error: string;
  meta: Record<string, unknown>;
}
