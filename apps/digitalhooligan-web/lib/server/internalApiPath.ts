// apps/digitalhooligan-web/lib/server/internalApiPath.ts

import { FEATURE_FLAGS } from "@/lib/config/featureFlags";

/**
 * Central place for API route selection while we transition to internal APIs.
 *
 * When authWorkspaceV02 is enabled, routes live under `/api/internal/**`
 * (and are protected by middleware authority context).
 *
 * When disabled, we fall back to the legacy/public API routes.
 */

function encodeId(id: string): string {
  return encodeURIComponent(id);
}

export function getIncidentsPath(): string {
  if (FEATURE_FLAGS.authWorkspaceV02) {
    return "/api/internal/incidents";
  }
  return "/api/incidents";
}

export function getIncidentActionsPath(incidentId: string): string {
  const encodedId = encodeId(incidentId);

  if (FEATURE_FLAGS.authWorkspaceV02) {
    return `/api/internal/incidents/${encodedId}/actions`;
  }

  return `/api/incidents/${encodedId}/actions`;
}

/**
 * Optional helpers (useful for any callers that need these endpoints).
 * Keep/remove based on actual usage in your app.
 */
export function getIncidentsActionsMapPath(): string {
  if (FEATURE_FLAGS.authWorkspaceV02) {
    return "/api/internal/incidents/actions";
  }
  return "/api/incidents/actions";
}

export function getWhoamiPath(): string {
  if (FEATURE_FLAGS.authWorkspaceV02) {
    return "/api/internal/whoami";
  }
  return "/api/whoami";
}
