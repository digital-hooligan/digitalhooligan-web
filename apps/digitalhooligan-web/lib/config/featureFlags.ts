// apps/digitalhooligan-web/lib/config/featureFlags.ts

export type FeatureFlagKey = "AUTH_WORKSPACE_V02";

function parseBooleanEnv(value: string | undefined): boolean {
  // Strict parsing: only the string "true" enables.
  return value === "true";
}

/**
 * Central feature flag registry.
 *
 * Usage:
 * - Read env flags here.
 * - Import FEATURE_FLAGS elsewhere.
 *
 * Default is OFF to preserve existing behavior until explicitly enabled.
 */
export const FEATURE_FLAGS = Object.freeze({
  authWorkspaceV02: parseBooleanEnv(process.env.AUTH_WORKSPACE_V02),
});

export const FEATURE_FLAG_KEYS: Readonly<
  Record<FeatureFlagKey, FeatureFlagKey>
> = Object.freeze({
  AUTH_WORKSPACE_V02: "AUTH_WORKSPACE_V02",
});
