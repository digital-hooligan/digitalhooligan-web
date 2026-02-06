// apps/digitalhooligan-web/lib/domain/auth-workspace-v02/authProvider.ts

import type {
  AuthProviderAdapterV02,
  AuthSessionIdentityV02,
} from "./authProviderAdapter";
import { FEATURE_FLAGS } from "../../config/featureFlags";
import {
  AUTH_WORKSPACE_V02_SESSION_COOKIE_NAME,
  getSessionV02,
} from "../../server/authWorkspaceV02Store";

/**
 * Auth boundary (v0.2) — adapter selection.
 *
 * Default (including production):
 * - Session cookie carrying an opaque sessionId
 * - Persisted session lookup (KV / Upstash Redis REST) resolves stable userId
 *
 * Dev bypass:
 * - Explicit opt-in via AUTH_WORKSPACE_V02_DEV_BYPASS
 * - Hard-disabled in preview/production by featureFlags guardrails
 */

const DevBypassAuthProviderAdapterV02: AuthProviderAdapterV02 = {
  async getSessionIdentity(_request): Promise<AuthSessionIdentityV02 | null> {
    // Selected only when bypass flag is enabled and allowed.
    void _request;
    return {
      userId: "dev-user",
      identityProofType: "opaque-session",
    };
  },
};

const SessionCookieAuthProviderAdapterV02: AuthProviderAdapterV02 = {
  async getSessionIdentity(request): Promise<AuthSessionIdentityV02 | null> {
    const sessionId = request.cookies.get(
      AUTH_WORKSPACE_V02_SESSION_COOKIE_NAME,
    )?.value;

    if (!sessionId) return null;

    const session = await getSessionV02(sessionId);
    if (!session) return null;

    return {
      userId: session.userId,
      identityProofType: "session-cookie",
    };
  },
};

export function getAuthProviderAdapterV02(): AuthProviderAdapterV02 {
  if (FEATURE_FLAGS.authWorkspaceV02DevBypass) {
    return DevBypassAuthProviderAdapterV02;
  }

  return SessionCookieAuthProviderAdapterV02;
}
