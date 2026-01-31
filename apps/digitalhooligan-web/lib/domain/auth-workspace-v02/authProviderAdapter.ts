// apps/digitalhooligan-web/lib/domain/auth-workspace-v02/authProviderAdapter.ts

import type { NextRequest } from "next/server";

/**
 * Auth Boundary adapter interface (v0.2).
 * - PR0 is interface-only: no provider, no cookies, no OAuth.
 * - Must not infer identity; must return null when not authenticated.
 */
export interface AuthSessionIdentityV02 {
  userId: string;
  identityProofType: "session-cookie" | "jwt" | "opaque-session";
}

export interface AuthProviderAdapterV02 {
  /**
   * Validate an authenticated session and return the stable userId.
   * Return null when session is missing/invalid.
   */
  getSessionIdentity(
    request: NextRequest,
  ): Promise<AuthSessionIdentityV02 | null>;
}

/**
 * PR0 stub adapter: always unauthenticated.
 * This is intentional (fail-closed) until a real provider is implemented.
 */
export const StubAuthProviderAdapterV02: AuthProviderAdapterV02 = {
  async getSessionIdentity(_request) {
    return null;
  },
};
