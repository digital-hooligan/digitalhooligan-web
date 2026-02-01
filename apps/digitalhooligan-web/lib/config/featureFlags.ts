// apps/digitalhooligan-web/lib/config/featureFlags.ts

export type FeatureFlagKey =
  | "AUTH_WORKSPACE_V02"
  | "AUTH_WORKSPACE_V02_DEV_BYPASS"
  | "INCIDENT_ACTIONS_PERSIST_FS_V01"
  | "INCIDENT_ACTIONS_PERSIST_KV_V01"
  | "INCIDENT_ACTIONS_SCHEMA_HARDEN_V01"
  | "INCIDENT_ACTIONS_MIGRATION_TOOLS_V01";

function parseBooleanEnv(value: string | undefined): boolean {
  return value === "true";
}

/**
 * Central feature flag registry.
 *
 * Defaults are OFF to preserve existing behavior until explicitly enabled.
 */
export const FEATURE_FLAGS = Object.freeze({
  authWorkspaceV02: parseBooleanEnv(process.env.AUTH_WORKSPACE_V02),

  authWorkspaceV02DevBypass: parseBooleanEnv(
    process.env.AUTH_WORKSPACE_V02_DEV_BYPASS,
  ),

  incidentActionsPersistFsV01: parseBooleanEnv(
    process.env.INCIDENT_ACTIONS_PERSIST_FS_V01,
  ),

  /**
   * KV-backed persistence for incident action state.
   * Active only when this flag is true and the KV env is configured.
   */
  incidentActionsPersistKvV01: parseBooleanEnv(
    process.env.INCIDENT_ACTIONS_PERSIST_KV_V01,
  ),

  /**
   * When enabled, incident action persistence writes a v1 envelope
   * and tolerates legacy shapes via a migration shim on read.
   *
   * Default OFF.
   */
  incidentActionsSchemaHardenV01: parseBooleanEnv(
    process.env.INCIDENT_ACTIONS_SCHEMA_HARDEN_V01,
  ),

  /**
   * Internal-only migration tooling for incident action persistence.
   * Default OFF.
   */
  incidentActionsMigrationToolsV01: parseBooleanEnv(
    process.env.INCIDENT_ACTIONS_MIGRATION_TOOLS_V01,
  ),
});

export const FEATURE_FLAG_KEYS: Readonly<
  Record<FeatureFlagKey, FeatureFlagKey>
> = Object.freeze({
  AUTH_WORKSPACE_V02: "AUTH_WORKSPACE_V02",
  AUTH_WORKSPACE_V02_DEV_BYPASS: "AUTH_WORKSPACE_V02_DEV_BYPASS",
  INCIDENT_ACTIONS_PERSIST_FS_V01: "INCIDENT_ACTIONS_PERSIST_FS_V01",
  INCIDENT_ACTIONS_PERSIST_KV_V01: "INCIDENT_ACTIONS_PERSIST_KV_V01",
  INCIDENT_ACTIONS_SCHEMA_HARDEN_V01: "INCIDENT_ACTIONS_SCHEMA_HARDEN_V01",
  INCIDENT_ACTIONS_MIGRATION_TOOLS_V01: "INCIDENT_ACTIONS_MIGRATION_TOOLS_V01",
});
