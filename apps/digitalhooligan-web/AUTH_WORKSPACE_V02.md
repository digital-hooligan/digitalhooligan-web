# Auth + Workspace v0.2 — PR0 Feature Flag

This repo contains scaffolding for **Auth + Workspace MVP (Canon v0.2)**.

## Feature flag

- `AUTH_WORKSPACE_V02=true|false`
- Default: **OFF** (false)

This flag is read in exactly one place:

- `apps/digitalhooligan-web/lib/config/featureFlags.ts`

## What the flag changes

When **OFF**:

- No middleware gating occurs.
- Current behavior is preserved (including any existing CEO gate behavior outside middleware).

When **ON**:

- Middleware enforces the **internal surface gate** on:
  - Web: `/ceo/**`, `/radixos/**`
  - API: `/api/internal/**`

Rules (v0.2):

- Unauthenticated:
  - API internal routes → **401**
  - Web internal routes → redirect to `/ce-login`
- Authenticated but missing/invalid AuthorityContext → **403** (fail-closed)

> PR0 note: the auth adapter + workspace service are stubs, so turning the flag ON will deny internal surfaces until PR1/PR2 implement a real Auth Boundary + Authority Boundary.

## Local enablement

In `apps/digitalhooligan-web/.env.local` add:

```bash
AUTH_WORKSPACE_V02=false
```
