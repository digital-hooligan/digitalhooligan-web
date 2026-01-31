# Internal API Namespace — v0.2

This repo includes an internal API namespace:

- `/api/internal/**`

## Purpose

Internal APIs:

- rely on AuthorityContext v0.2
- are intended for operator/CEO/RadixOS surfaces

## Enforcement

Requests to `/api/internal/**`:

- are gated by middleware when `AUTH_WORKSPACE_V02=true`
- include an AuthorityContext header:
  - `x-dh-authority-context-v02` (base64url JSON)

## Endpoints

### GET /api/internal/whoami

Returns AuthorityContext bindings for the current request.

### GET /api/internal/incidents/[id]/actions

Reads the incident action state.

### POST /api/internal/incidents/[id]/actions

Updates incident action state.

The internal incidents endpoint checks AuthorityContext and applies a role allowlist.

## UI routing policy

For incident action calls, code can select the endpoint using:

- `lib/server/internalApiPath.ts`

When `AUTH_WORKSPACE_V02` is enabled, the internal endpoint path is selected.
When the flag is disabled, the legacy endpoint path is selected.

## Local enablement

In `apps/digitalhooligan-web/.env.local`:

```bash
AUTH_WORKSPACE_V02=true
AUTH_WORKSPACE_V02_DEV_BYPASS=true
```
