// apps/digitalhooligan-web/lib/server/getAuthorityContextV02.ts

import { headers } from "next/headers";

import type { AuthorityContextV02 } from "../domain/auth-workspace-v02/types";
import { readAuthorityContextV02FromHeaders } from "../domain/auth-workspace-v02/authorityContextReader";

export async function getAuthorityContextV02(): Promise<AuthorityContextV02 | null> {
  try {
    const h = await headers();
    return readAuthorityContextV02FromHeaders(h);
  } catch {
    return null;
  }
}

export async function requireAuthorityContextV02Server(): Promise<AuthorityContextV02> {
  const ctx = await getAuthorityContextV02();
  if (!ctx) {
    throw new Error("AuthorityContext unavailable");
  }
  return ctx;
}
