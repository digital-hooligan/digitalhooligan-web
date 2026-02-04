// apps/digitalhooligan-web/lib/domain/auth-workspace-v02/workspaceServiceImpl.ts

import { FEATURE_FLAGS } from "../../config/featureFlags";
import type { WorkspaceServiceV02 } from "./workspaceService";
import type { MembershipV02, WorkspaceV02 } from "./types";
import { StubWorkspaceServiceV02 } from "./workspaceService";
import {
  bootstrapDefaultWorkspaceForFirstUserV02,
  getActiveMembershipV02ForUser,
  isAuthWorkspaceV02KvConfigured,
} from "../../server/authWorkspaceV02Store";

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

/**
 * Local-only in-memory fallback (kept for DEV_BYPASS when KV is not configured).
 * Not used when Upstash KV is available.
 */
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

    const now = new Date().toISOString();

    const workspace: WorkspaceV02 = {
      workspaceId: createId("ws"),
      name: "Dev Workspace",
      createdAt: now,
      updatedAt: now,
      createdByUserId: userId,
    };

    const membership: MembershipV02 = {
      membershipId: createId("m"),
      userId,
      workspaceId: workspace.workspaceId,
      role: "ceo",
      status: "active",
      createdAt: now,
      updatedAt: now,
    };

    state.workspacesById.set(workspace.workspaceId, workspace);
    state.membershipsByUserId.set(userId, membership);

    return { workspace, membership };
  },
};

const KvWorkspaceServiceV02: WorkspaceServiceV02 = {
  async getActiveMembershipForUser(
    userId: string,
  ): Promise<MembershipV02 | null> {
    return await getActiveMembershipV02ForUser(userId);
  },

  async bootstrapDefaultWorkspaceForFirstUser(
    userId: string,
  ): Promise<{ workspace: WorkspaceV02; membership: MembershipV02 }> {
    return await bootstrapDefaultWorkspaceForFirstUserV02(userId);
  },
};

export function getWorkspaceServiceV02(): WorkspaceServiceV02 {
  const kvConfigured = isAuthWorkspaceV02KvConfigured();
  if (kvConfigured) {
    // Real persisted path (default when available)
    return KvWorkspaceServiceV02;
  }

  // If KV is not configured, allow local-only bypass fallback
  const devBypassEnabled =
    FEATURE_FLAGS.authWorkspaceV02 &&
    FEATURE_FLAGS.authWorkspaceV02DevBypass &&
    !isProductionEnv();

  if (devBypassEnabled) {
    return InMemoryWorkspaceServiceV02;
  }

  // Fail-closed otherwise
  return StubWorkspaceServiceV02;
}
