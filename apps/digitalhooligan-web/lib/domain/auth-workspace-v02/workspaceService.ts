// apps/digitalhooligan-web/lib/domain/auth-workspace-v02/workspaceService.ts

import type { MembershipV02, WorkspaceV02 } from "./types";

/**
 * Authority Boundary service interface (v0.2).
 * - Membership lookup is the only source of workspaceId + role binding.
 * - PR0: no persistence, so functions either return null or throw NotImplemented.
 */
export interface WorkspaceServiceV02 {
  /**
   * Lookup the user's active membership.
   * MVP operationally assumes 0..1 membership, but the model supports N.
   * Return null if none is found.
   */
  getActiveMembershipForUser(userId: string): Promise<MembershipV02 | null>;

  /**
   * Future: bootstrap first workspace + first CEO membership.
   * Explicitly not implemented in PR0 (no persistence yet).
   */
  bootstrapDefaultWorkspaceForFirstUser(userId: string): Promise<{
    workspace: WorkspaceV02;
    membership: MembershipV02;
  }>;
}

/**
 * PR0 stub service:
 * - Always returns null membership
 * - bootstrap throws
 */
export const StubWorkspaceServiceV02: WorkspaceServiceV02 = {
  async getActiveMembershipForUser(_userId) {
    return null;
  },
  async bootstrapDefaultWorkspaceForFirstUser(_userId) {
    throw new Error(
      "NotImplemented: bootstrapDefaultWorkspaceForFirstUser (PR0 stub)",
    );
  },
};
