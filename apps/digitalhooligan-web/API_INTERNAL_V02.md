# Internal API Namespace — v0.2

This repo includes an internal API namespace:

- `/api/internal/**`

## Purpose

Internal APIs:

- rely on AuthorityContext v0.2
- are intended for operator, CEO, and RadixOS surfaces

## Enforcement

Requests to `/api/internal/**`:

- are gated by middleware when `AUTH_WORKSPACE_V02=true`
- include an AuthorityContext header:
  - `x-dh-authority-context-v02` (base64url JSON)

## Endpoints

### GET /api/internal/whoami

Returns AuthorityContext bindings for the current request.

---

### GET /api/internal/incidents

Returns the current incidents list.

Notes:

- This endpoint proxies to the legacy `/api/incidents` route during migration.
- AuthorityContext is validated before proxying.

---

### GET /api/internal/incidents/actions

Returns the incident action state map.

Notes:

- This endpoint proxies to the legacy `/api/incidents/actions` route during migration.
- AuthorityContext is validated before proxying.

---

### GET /api/internal/incidents/[id]/actions

Reads the action state for a single incident.

---

### POST /api/internal/incidents/[id]/actions

Updates the action state for a single incident.

Notes:

- AuthorityContext is validated.
- A role allowlist is applied at the internal boundary.

## UI routing policy

Incident action calls can select an endpoint path using:

- `lib/server/internalApiPath.ts`

Behavior:

- When `AUTH_WORKSPACE_V02` is enabled, the internal endpoint path is selected.
- When the flag is disabled, the legacy endpoint path is selected.

This routing policy supports migration while keeping the legacy route available.

## Local enablement

In `apps/digitalhooligan-web/.env.local`:

```bash
AUTH_WORKSPACE_V02=false
AUTH_WORKSPACE_V02_DEV_BYPASS=true
```
