// apps/digitalhooligan-web/lib/domain/auth-workspace-v02/workspaceService.ts

import type { MembershipV02, WorkspaceV02 } from "./types";

/**
 * Authority Boundary service interface (v0.2).
 *
 * PR0 scope:
 * - Interface + stub only (no persistence).
 * - Membership lookup is the source of workspaceId + role binding.
 */
export interface WorkspaceServiceV02 {
  /**
   * Lookup the user's active membership.
   * Return null when none is found.
   */
  getActiveMembershipForUser(userId: string): Promise<MembershipV02 | null>;

  /**
   * Future: create the first workspace + first membership for a user.
   * PR0 does not implement this since persistence is out of scope.
   */
  bootstrapDefaultWorkspaceForFirstUser(userId: string): Promise<{
    workspace: WorkspaceV02;
    membership: MembershipV02;
  }>;
}

/**
 * PR0 stub service:
 * - Membership lookup returns null
 * - Bootstrap throws (not implemented in PR0)
 */
export const StubWorkspaceServiceV02: WorkspaceServiceV02 = {
  async getActiveMembershipForUser(_userId) {
    void _userId;
    return null;
  },
  async bootstrapDefaultWorkspaceForFirstUser(_userId) {
    void _userId;
    throw new Error(
      "NotImplemented: bootstrapDefaultWorkspaceForFirstUser (PR0 stub)",
    );
  },
};
