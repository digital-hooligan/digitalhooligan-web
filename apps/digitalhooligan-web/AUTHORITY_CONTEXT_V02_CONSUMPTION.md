# AuthorityContext v0.2 — Consumption

AuthorityContext is transported on internal requests via:

- `x-dh-authority-context-v02` (base64url JSON)

## Reading the context

Use:

- `lib/domain/auth-workspace-v02/authorityContextReader.ts` for decoding + validation
- `lib/server/requireAuthorityContextV02.ts` inside server route handlers

If the header is missing or malformed, the reader throws and the handler can return a 403.

## Local verification

This repo does not currently include an `/api/internal` route namespace.

To validate end-to-end header propagation during development:

- Enable flags per PR2 docs
- Temporarily log the header inside an existing internal surface handler (for example, a CEO/radixos page server component or an API route you already treat as internal)
- Remove the log before merging
