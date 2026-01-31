# Auth + Workspace v0.2 — Dev Bypass (PR1)

This is a developer-only bypass for the Auth Boundary adapter during early v0.2 rollout work.

## Flags

- `AUTH_WORKSPACE_V02` (default OFF)
- `AUTH_WORKSPACE_V02_DEV_BYPASS` (default OFF)

## Behavior

When `AUTH_WORKSPACE_V02` is OFF:

- No middleware gating occurs (existing behavior remains).

When `AUTH_WORKSPACE_V02` is ON:

- Internal namespaces are gated:
  - `/ceo/**`, `/radixos/**`, `/api/internal/**`

When both flags are ON AND NODE_ENV is not production:

- The Auth Boundary identity step returns a dev identity (`userId="dev-user"`).
- AuthorityContext is still not available in PR1, so internal routes remain blocked at 403 until PR2.

## Local enablement

In `apps/digitalhooligan-web/.env.local`:

```bash
AUTH_WORKSPACE_V02=true
AUTH_WORKSPACE_V02_DEV_BYPASS=false
```
