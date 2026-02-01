# Incident Actions KV Persistence (v0.1 flag)

This repo can persist incident action state via Upstash Redis (HTTP) when enabled.

## Enable locally

Add to `apps/digitalhooligan-web/.env.local`:

```bash
INCIDENT_ACTIONS_PERSIST_KV_V01=false
UPSTASH_REDIS_REST_URL=...
UPSTASH_REDIS_REST_TOKEN=...
```
