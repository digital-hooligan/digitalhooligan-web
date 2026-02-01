// apps/digitalhooligan-web/lib/server/requireInternalAuthorityV02.ts

import { notFound } from "next/navigation";

import type { AuthorityContextV02 } from "../domain/auth-workspace-v02/types";
import { getAuthorityContextV02 } from "./getAuthorityContextV02";

export async function requireInternalAuthorityV02(args: {
  allowedRoles: ReadonlyArray<AuthorityContextV02["role"]>;
}): Promise<AuthorityContextV02> {
  const ctx = await getAuthorityContextV02();
  if (!ctx) {
    notFound();
  }

  if (!args.allowedRoles.includes(ctx.role)) {
    notFound();
  }

  return ctx;
}
