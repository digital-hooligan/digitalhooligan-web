// apps/digitalhooligan-web/lib/server/requireAuthorityContextV02.ts

import type { NextRequest } from "next/server";
import type {
  AuthorityContextV02,
  InternalApiErrorEnvelope,
} from "../domain/auth-workspace-v02/types";
import {
  AuthorityContextErrorV02,
  readAuthorityContextV02FromHeaders,
} from "../domain/auth-workspace-v02/authorityContextReader";

export function requireAuthorityContextV02(
  request: NextRequest,
): AuthorityContextV02 {
  return readAuthorityContextV02FromHeaders(request.headers);
}

export function toInternalApiErrorEnvelope(err: unknown): {
  body: InternalApiErrorEnvelope;
  status: number;
} {
  if (err instanceof AuthorityContextErrorV02) {
    return {
      status: err.status,
      body: { data: null, error: err.message, meta: {} },
    };
  }

  return {
    status: 500,
    body: { data: null, error: "Internal error", meta: {} },
  };
}
