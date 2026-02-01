import { FEATURE_FLAGS } from "@/lib/config/featureFlags";

/**
 * Centralized helper for evaluating whether Auth + Workspace v0.2
 * is currently enabled.
 *
 * This function exists to standardize flag checks across internal
 * surfaces and avoid divergent conditional logic.
 */
export function isAuthWorkspaceV02Enabled(): boolean {
  return FEATURE_FLAGS.authWorkspaceV02 === true;
}
