// apps/digitalhooligan-web/lib/server/authWorkspaceV02Store.ts

import type {
  MembershipV02,
  UserV02,
  WorkspaceV02,
} from "../domain/auth-workspace-v02/types";
import {
  isUpstashRedisRestConfigured,
  redisDel,
  redisGet,
  redisSet,
  redisSetEx,
  redisSetNx,
  redisSetNxEx,
} from "./upstashRedisRest";

export const AUTH_WORKSPACE_V02_SESSION_COOKIE_NAME = "dh_session_v02";

// 30 days
export const AUTH_WORKSPACE_V02_SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;

export interface SessionRecordV02 {
  userId: string;
  createdAt: string; // ISO
  expiresAt: string; // ISO
}

const PREFIX = "dh:auth-workspace-v02";
const SCHEMA_VERSION = "1";

function k(...parts: string[]): string {
  return [PREFIX, ...parts].join(":");
}

function nowIso(): string {
  return new Date().toISOString();
}

function createId(prefix: string): string {
  return `${prefix}_${crypto.randomUUID()}`;
}

function schemaVersionKey(): string {
  return k("schemaVersion");
}

function ceoUserIdKey(): string {
  return k("bootstrap", "ceoUserId");
}

function rootWorkspaceIdKey(): string {
  return k("bootstrap", "workspaceId");
}

function bootstrapLockKey(): string {
  return k("bootstrap", "lock");
}

function userKey(userId: string): string {
  return k("user", userId);
}

function workspaceKey(workspaceId: string): string {
  return k("workspace", workspaceId);
}

function membershipKey(membershipId: string): string {
  return k("membership", membershipId);
}

function activeMembershipIdKey(userId: string): string {
  return k("user", userId, "activeMembershipId");
}

function sessionKey(sessionId: string): string {
  return k("session", sessionId);
}

function safeJsonParse<T>(raw: string): T | null {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

async function ensureSchemaInitialized(): Promise<void> {
  // Best-effort, idempotent. If it fails we fail closed at higher layers.
  try {
    await redisSetNx(schemaVersionKey(), SCHEMA_VERSION);
  } catch {
    // swallow
  }
}

export function isAuthWorkspaceV02KvConfigured(): boolean {
  return isUpstashRedisRestConfigured();
}

export async function getSessionV02(
  sessionId: string,
): Promise<SessionRecordV02 | null> {
  if (!isAuthWorkspaceV02KvConfigured()) return null;

  try {
    const raw = await redisGet(sessionKey(sessionId));
    if (!raw) return null;

    const parsed = safeJsonParse<SessionRecordV02>(raw);
    if (!parsed) return null;

    if (!parsed.userId || typeof parsed.userId !== "string") return null;

    // TTL should expire sessions, but we also honor expiresAt if present.
    if (parsed.expiresAt && typeof parsed.expiresAt === "string") {
      const exp = Date.parse(parsed.expiresAt);
      if (!Number.isNaN(exp) && exp <= Date.now()) return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export async function createSessionV02(args: {
  userId: string;
}): Promise<{ sessionId: string; expiresAt: string; maxAgeSeconds: number }> {
  if (!isAuthWorkspaceV02KvConfigured()) {
    throw new Error("KV not configured");
  }

  await ensureSchemaInitialized();

  const sessionId = createId("sess");
  const createdAt = nowIso();
  const maxAgeSeconds = AUTH_WORKSPACE_V02_SESSION_TTL_SECONDS;
  const expiresAt = new Date(Date.now() + maxAgeSeconds * 1000).toISOString();

  const record: SessionRecordV02 = {
    userId: args.userId,
    createdAt,
    expiresAt,
  };

  await redisSetEx(
    sessionKey(sessionId),
    JSON.stringify(record),
    maxAgeSeconds,
  );

  return { sessionId, expiresAt, maxAgeSeconds };
}

export async function deleteSessionV02(sessionId: string): Promise<void> {
  if (!isAuthWorkspaceV02KvConfigured()) return;
  try {
    await redisDel(sessionKey(sessionId));
  } catch {
    // swallow
  }
}

async function getUserV02ById(userId: string): Promise<UserV02 | null> {
  if (!isAuthWorkspaceV02KvConfigured()) return null;

  try {
    const raw = await redisGet(userKey(userId));
    if (!raw) return null;

    const parsed = safeJsonParse<UserV02>(raw);
    if (!parsed) return null;

    if (typeof parsed.userId !== "string" || parsed.userId !== userId) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

async function putUserV02(user: UserV02): Promise<void> {
  if (!isAuthWorkspaceV02KvConfigured()) return;
  try {
    await redisSet(userKey(user.userId), JSON.stringify(user));
  } catch {
    // swallow
  }
}

/**
 * CEO-only "first authenticated user" identity.
 * No PII. Stable opaque userId persisted in KV.
 */
export async function getOrCreateCeoUserV02(): Promise<UserV02> {
  if (!isAuthWorkspaceV02KvConfigured()) {
    throw new Error("KV not configured");
  }

  await ensureSchemaInitialized();

  const now = nowIso();

  // Fast path: already exists
  const existingId = await redisGet(ceoUserIdKey());
  if (existingId) {
    const existing = (await getUserV02ById(existingId)) ?? {
      userId: existingId,
      authProvider: "dh-ceo-password",
      authSubject: "ceo",
      createdAt: now,
    };

    const updated: UserV02 = {
      ...existing,
      lastLoginAt: now,
      updatedAt: now,
    };

    await putUserV02(updated);
    return updated;
  }

  // Race-safe: attempt to claim CEO userId under a short lock.
  // This prevents accidental multi-creation during first boot.
  const lockAcquired = await redisSetNxEx(
    bootstrapLockKey(),
    crypto.randomUUID(),
    10,
  );

  // If lock not acquired, read again and use whatever exists.
  if (!lockAcquired) {
    const idAfter = await redisGet(ceoUserIdKey());
    if (idAfter) {
      const userAfter =
        (await getUserV02ById(idAfter)) ??
        ({
          userId: idAfter,
          authProvider: "dh-ceo-password",
          authSubject: "ceo",
          createdAt: now,
          lastLoginAt: now,
          updatedAt: now,
        } satisfies UserV02);

      await putUserV02({
        ...userAfter,
        lastLoginAt: now,
        updatedAt: now,
      });

      return {
        ...userAfter,
        lastLoginAt: now,
        updatedAt: now,
      };
    }
  }

  // Still missing: create & set
  const newUserId = createId("usr");
  await redisSetNx(ceoUserIdKey(), newUserId);

  const created: UserV02 = {
    userId: newUserId,
    authProvider: "dh-ceo-password",
    authSubject: "ceo",
    createdAt: now,
    lastLoginAt: now,
    updatedAt: now,
  };

  await putUserV02(created);
  return created;
}

export async function getWorkspaceV02ById(
  workspaceId: string,
): Promise<WorkspaceV02 | null> {
  if (!isAuthWorkspaceV02KvConfigured()) return null;

  try {
    const raw = await redisGet(workspaceKey(workspaceId));
    if (!raw) return null;

    const parsed = safeJsonParse<WorkspaceV02>(raw);
    if (!parsed) return null;

    if (
      typeof parsed.workspaceId !== "string" ||
      parsed.workspaceId !== workspaceId
    ) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export async function getMembershipV02ById(
  membershipId: string,
): Promise<MembershipV02 | null> {
  if (!isAuthWorkspaceV02KvConfigured()) return null;

  try {
    const raw = await redisGet(membershipKey(membershipId));
    if (!raw) return null;

    const parsed = safeJsonParse<MembershipV02>(raw);
    if (!parsed) return null;

    if (
      typeof parsed.membershipId !== "string" ||
      parsed.membershipId !== membershipId
    ) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export async function getActiveMembershipV02ForUser(
  userId: string,
): Promise<MembershipV02 | null> {
  if (!isAuthWorkspaceV02KvConfigured()) return null;

  try {
    const membershipId = await redisGet(activeMembershipIdKey(userId));
    if (!membershipId) return null;

    const membership = await getMembershipV02ById(membershipId);
    if (!membership) return null;
    if (membership.status !== "active") return null;

    return membership;
  } catch {
    return null;
  }
}

/**
 * First-run bootstrap:
 * - Creates a single default workspace
 * - Creates CEO membership for the first authenticated user
 *
 * Idempotent:
 * - If user already has a membership, returns it
 * - If bootstrap already happened for someone else, throws
 */
export async function bootstrapDefaultWorkspaceForFirstUserV02(
  userId: string,
): Promise<{ workspace: WorkspaceV02; membership: MembershipV02 }> {
  if (!isAuthWorkspaceV02KvConfigured()) {
    throw new Error("KV not configured");
  }

  await ensureSchemaInitialized();

  const existingMembership = await getActiveMembershipV02ForUser(userId);
  if (existingMembership) {
    const existingWorkspace = await getWorkspaceV02ById(
      existingMembership.workspaceId,
    );
    if (existingWorkspace) {
      return { workspace: existingWorkspace, membership: existingMembership };
    }
  }

  const alreadyBootstrappedWorkspaceId = await redisGet(rootWorkspaceIdKey());
  if (alreadyBootstrappedWorkspaceId) {
    // System already bootstrapped; do not create new workspaces for additional users in v0.2
    throw new Error("Bootstrap already completed");
  }

  // Acquire lock to prevent duplicate bootstraps
  const lockAcquired = await redisSetNxEx(
    bootstrapLockKey(),
    crypto.randomUUID(),
    10,
  );

  if (!lockAcquired) {
    // Another request is bootstrapping; re-check quickly
    const membershipAfter = await getActiveMembershipV02ForUser(userId);
    if (membershipAfter) {
      const wsAfter = await getWorkspaceV02ById(membershipAfter.workspaceId);
      if (wsAfter) return { workspace: wsAfter, membership: membershipAfter };
    }
    throw new Error("Bootstrap in progress");
  }

  // Re-check inside lock
  const bootstrappedWorkspaceId2 = await redisGet(rootWorkspaceIdKey());
  if (bootstrappedWorkspaceId2) {
    const membershipAfter = await getActiveMembershipV02ForUser(userId);
    if (membershipAfter) {
      const wsAfter = await getWorkspaceV02ById(membershipAfter.workspaceId);
      if (wsAfter) return { workspace: wsAfter, membership: membershipAfter };
    }
    throw new Error("Bootstrap already completed");
  }

  // Ensure this user is the CEO user (or claim if unset)
  const ceoId = await redisGet(ceoUserIdKey());
  if (ceoId && ceoId !== userId) {
    throw new Error("User is not the bootstrap CEO");
  }
  if (!ceoId) {
    await redisSetNx(ceoUserIdKey(), userId);
  }

  const now = nowIso();

  const workspace: WorkspaceV02 = {
    workspaceId: createId("ws"),
    name: "Default Workspace",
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

  // Persist records first, then set the bootstrap pointer key.
  await redisSet(
    workspaceKey(workspace.workspaceId),
    JSON.stringify(workspace),
  );
  await redisSet(
    membershipKey(membership.membershipId),
    JSON.stringify(membership),
  );
  await redisSet(activeMembershipIdKey(userId), membership.membershipId);

  // "bootstrap complete" marker
  await redisSet(rootWorkspaceIdKey(), workspace.workspaceId);

  return { workspace, membership };
}
