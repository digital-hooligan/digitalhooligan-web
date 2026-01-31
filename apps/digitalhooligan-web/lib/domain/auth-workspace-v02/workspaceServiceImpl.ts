// apps/digitalhooligan-web/lib/domain/auth-workspace-v02/workspaceServiceImpl.ts

import { FEATURE_FLAGS } from "../../config/featureFlags";
import type { WorkspaceServiceV02 } from "./workspaceService";
import type { MembershipV02, WorkspaceV02 } from "./types";
import { StubWorkspaceServiceV02 } from "./workspaceService";

type InMemoryState = {
  workspacesById: Map<string, WorkspaceV02>;
  membershipsByUserId: Map<string, MembershipV02>;
};

function isProductionEnv(): boolean {
  return process.env.NODE_ENV === "production";
}

function getGlobalState(): InMemoryState {
  const g = globalThis as unknown as { __dhAuthWorkspaceV02?: InMemoryState };

  if (!g.__dhAuthWorkspaceV02) {
    g.__dhAuthWorkspaceV02 = {
      workspacesById: new Map<string, WorkspaceV02>(),
      membershipsByUserId: new Map<string, MembershipV02>(),
    };
  }

  return g.__dhAuthWorkspaceV02;
}

function createId(prefix: string): string {
  return `${prefix}_${crypto.randomUUID()}`;
}

const InMemoryWorkspaceServiceV02: WorkspaceServiceV02 = {
  async getActiveMembershipForUser(
    userId: string,
  ): Promise<MembershipV02 | null> {
    const state = getGlobalState();
    const membership = state.membershipsByUserId.get(userId) ?? null;
    if (!membership) return null;
    if (membership.status !== "active") return null;
    return membership;
  },

  async bootstrapDefaultWorkspaceForFirstUser(
    userId: string,
  ): Promise<{ workspace: WorkspaceV02; membership: MembershipV02 }> {
    const state = getGlobalState();

    const existing = state.membershipsByUserId.get(userId);
    if (existing) {
      const ws = state.workspacesById.get(existing.workspaceId);
      if (ws) {
        return { workspace: ws, membership: existing };
      }
    }

    const workspace: WorkspaceV02 = {
      workspaceId: createId("ws"),
      name: "Dev Workspace",
      createdAt: new Date().toISOString(),
      createdByUserId: userId,
    };

    const membership: MembershipV02 = {
      membershipId: createId("m"),
      userId,
      workspaceId: workspace.workspaceId,
      role: "ceo",
      status: "active",
      createdAt: new Date().toISOString(),
    };

    state.workspacesById.set(workspace.workspaceId, workspace);
    state.membershipsByUserId.set(userId, membership);

    return { workspace, membership };
  },
};

export function getWorkspaceServiceV02(): WorkspaceServiceV02 {
  const devBypassEnabled =
    FEATURE_FLAGS.authWorkspaceV02 &&
    FEATURE_FLAGS.authWorkspaceV02DevBypass &&
    !isProductionEnv();

  if (devBypassEnabled) {
    return InMemoryWorkspaceServiceV02;
  }

  return StubWorkspaceServiceV02;
}
