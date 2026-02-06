// apps/digitalhooligan-web/lib/domain/auth-workspace-v02/authProviderAdapter.ts

import type { NextRequest } from "next/server";

/**
 * Auth Boundary adapter interface (v0.2).
 *
 * PR0 scope:
 * - Interface + stub only (no provider integration).
 * - No identity inference in the stub.
 */
export interface AuthSessionIdentityV02 {
  userId: string;
  identityProofType: "session-cookie" | "jwt" | "opaque-session";
}

export interface AuthProviderAdapterV02 {
  /**
   * Validate an authenticated session and return a stable userId.
   * Return null when session is missing or invalid.
   */
  getSessionIdentity(
    request: NextRequest,
  ): Promise<AuthSessionIdentityV02 | null>;
}

/**
 * PR0 stub adapter: returns null for all requests.
 * This keeps the internal gate fail-closed when the feature flag is enabled,
 * until a real provider adapter is implemented in a follow-up PR.
 */
export const StubAuthProviderAdapterV02: AuthProviderAdapterV02 = {
  async getSessionIdentity(_request) {
    void _request;
    return null;
  },
};
