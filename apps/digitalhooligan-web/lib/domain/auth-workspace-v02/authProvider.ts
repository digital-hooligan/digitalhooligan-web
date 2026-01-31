// apps/digitalhooligan-web/lib/domain/auth-workspace-v02/authProvider.ts

import type {
  AuthProviderAdapterV02,
  AuthSessionIdentityV02,
} from "./authProviderAdapter";
import { StubAuthProviderAdapterV02 } from "./authProviderAdapter";
import { FEATURE_FLAGS } from "../../config/featureFlags";

/**
 * PR1: Adapter selection in a single place.
 *
 * - Production: still stubbed (provider TBD).
 * - Dev: optional bypass for internal testing when explicitly enabled.
 */

function isProductionEnv(): boolean {
  return process.env.NODE_ENV === "production";
}

const DevBypassAuthProviderAdapterV02: AuthProviderAdapterV02 = {
  async getSessionIdentity(_request): Promise<AuthSessionIdentityV02 | null> {
    // This adapter is only selected when the bypass flag is enabled.
    return {
      userId: "dev-user",
      identityProofType: "opaque-session",
    };
  },
};

export function getAuthProviderAdapterV02(): AuthProviderAdapterV02 {
  if (!isProductionEnv() && FEATURE_FLAGS.authWorkspaceV02DevBypass) {
    return DevBypassAuthProviderAdapterV02;
  }

  // Default: stub (provider integration lands in a later PR once decided).
  return StubAuthProviderAdapterV02;
}
