// apps/digitalhooligan-web/lib/config/featureFlags.ts

export type FeatureFlagKey = "AUTH_WORKSPACE_V02";

function parseBooleanEnv(value: string | undefined): boolean {
  // Strict: only the string "true" enables.
  return value === "true";
}

/**
 * Single source of truth for feature flags.
 * - Do not access process.env.AUTH_WORKSPACE_V02 anywhere else.
 * - Default OFF to guarantee no behavioral change unless explicitly enabled.
 */
export const FEATURE_FLAGS = Object.freeze({
  authWorkspaceV02: parseBooleanEnv(process.env.AUTH_WORKSPACE_V02),
});

export const FEATURE_FLAG_KEYS: Readonly<
  Record<FeatureFlagKey, FeatureFlagKey>
> = Object.freeze({
  AUTH_WORKSPACE_V02: "AUTH_WORKSPACE_V02",
});
