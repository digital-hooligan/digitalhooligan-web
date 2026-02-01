import { FEATURE_FLAGS } from "@/lib/config/featureFlags";

/**
 * Single source of truth for checking whether Auth + Workspace v0.2 is enabled.
 *
 * This module exists to prevent feature-flag drift across internal surfaces.
 */
export function isAuthWorkspaceV02Enabled(): boolean {
  return FEATURE_FLAGS.authWorkspaceV02 === true;
}
