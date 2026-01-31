# Internal API Namespace — v0.2

This repo includes a dedicated internal API namespace:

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

## Reference endpoints

### GET /api/internal/whoami

Returns AuthorityContext bindings for the current request.

### GET /api/internal/incidents/[id]/actions

Reads the incident action state.

### POST /api/internal/incidents/[id]/actions

Updates incident action state.

The internal incidents endpoint checks AuthorityContext and enforces a role allowlist.

## Local enablement

In `apps/digitalhooligan-web/.env.local`:

```bash
AUTH_WORKSPACE_V02=false
AUTH_WORKSPACE_V02_DEV_BYPASS=true
```
