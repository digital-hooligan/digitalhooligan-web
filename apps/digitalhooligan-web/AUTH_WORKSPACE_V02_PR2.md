# Auth + Workspace v0.2 — PR2 (server-lookup)

PR2 adds Authority Boundary resolution and emits an AuthorityContext v0.2 using `server-lookup`.

## Flags

- `AUTH_WORKSPACE_V02` (default OFF)
- `AUTH_WORKSPACE_V02_DEV_BYPASS` (default OFF)

## Behavior summary

When `AUTH_WORKSPACE_V02` is OFF:

- Middleware does not gate internal routes.

When `AUTH_WORKSPACE_V02` is ON:

- Internal namespaces are gated:
  - `/ceo/**`, `/radixos/**`, `/api/internal/**`

Identity:

- Missing identity → 401 (API) or redirect to `/ce-login` (web)

Authority:

- Missing membership/workspace → 403

AuthorityContext transport:

- An internal request header is set:
  - `x-dh-authority-context-v02` = base64url JSON payload

## Dev bootstrap

When `AUTH_WORKSPACE_V02=true`, `AUTH_WORKSPACE_V02_DEV_BYPASS=true`, and `NODE_ENV` is not production:

- Workspace service uses an in-memory store
- If membership is missing for the identity, a workspace + membership is created in memory

## Local enablement

In `apps/digitalhooligan-web/.env.local`:

```bash
AUTH_WORKSPACE_V02=true
AUTH_WORKSPACE_V02_DEV_BYPASS=false
```
