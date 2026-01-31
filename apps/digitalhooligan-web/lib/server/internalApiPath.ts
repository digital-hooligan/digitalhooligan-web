// apps/digitalhooligan-web/lib/server/internalApiPath.ts

import { FEATURE_FLAGS } from "../config/featureFlags";

/**
 * Internal API path selection helpers.
 *
 * These helpers provide a single place to route between:
 * - legacy endpoints under /api/*
 * - internal endpoints under /api/internal/*
 *
 * When AUTH_WORKSPACE_V02 is enabled, internal endpoints are preferred for
 * internal surfaces and server-to-server calls.
 */
export function getIncidentActionsPath(incidentId: string): string {
  const encodedId = encodeURIComponent(incidentId);

  if (FEATURE_FLAGS.authWorkspaceV02) {
    return `/api/internal/incidents/${encodedId}/actions`;
  }

  return `/api/incidents/${encodedId}/actions`;
}
