# Internal API Namespace — v0.2

This repo now includes a dedicated internal API namespace:

- `/api/internal/**`

## Purpose

Internal APIs:

- Require AuthorityContext v0.2
- Are not accessible from public/marketing surfaces
- Are intended for OpsOS, CEO, and RadixOS surfaces

## Enforcement

Requests to `/api/internal/**`:

- Are gated by middleware when `AUTH_WORKSPACE_V02=true`
- Require a valid AuthorityContext header:
  - `x-dh-authority-context-v02`

## Reference endpoint

- `GET /api/internal/whoami`

This endpoint exists to validate:

- Identity resolution
- Workspace + role binding
- AuthorityContext propagation

It may be removed or replaced in future iterations.
