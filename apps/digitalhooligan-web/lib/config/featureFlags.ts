// apps/digitalhooligan-web/lib/config/featureFlags.ts

export type FeatureFlagKey =
  | "AUTH_WORKSPACE_V02"
  | "AUTH_WORKSPACE_V02_DEV_BYPASS"
  | "INCIDENT_ACTIONS_PERSIST_FS_V01";

function parseBooleanEnv(value: string | undefined): boolean {
  return value === "true";
}

/**
 * Central feature flag registry.
 *
 * - Read env flags here.
 * - Import FEATURE_FLAGS elsewhere.
 *
 * Defaults are OFF to preserve existing behavior until explicitly enabled.
 */
export const FEATURE_FLAGS = Object.freeze({
  authWorkspaceV02: parseBooleanEnv(process.env.AUTH_WORKSPACE_V02),

  /**
   * Dev-only bypass for PR1/PR2 scaffolding.
   * Only used when authWorkspaceV02 is enabled AND NODE_ENV is not production.
   */
  authWorkspaceV02DevBypass: parseBooleanEnv(
    process.env.AUTH_WORKSPACE_V02_DEV_BYPASS,
  ),

  /**
   * Dev-only persistence for incident action state.
   * When enabled in non-production node runtime, action states can persist
   * across dev server restarts using a local JSON file under `.data/`.
   */
  incidentActionsPersistFsV01: parseBooleanEnv(
    process.env.INCIDENT_ACTIONS_PERSIST_FS_V01,
  ),
});

export const FEATURE_FLAG_KEYS: Readonly<
  Record<FeatureFlagKey, FeatureFlagKey>
> = Object.freeze({
  AUTH_WORKSPACE_V02: "AUTH_WORKSPACE_V02",
  AUTH_WORKSPACE_V02_DEV_BYPASS: "AUTH_WORKSPACE_V02_DEV_BYPASS",
  INCIDENT_ACTIONS_PERSIST_FS_V01: "INCIDENT_ACTIONS_PERSIST_FS_V01",
});
