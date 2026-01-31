// apps/digitalhooligan-web/lib/server/authorizeInternalRoleV02.ts

import type { AuthorityContextV02 } from "../domain/auth-workspace-v02/types";

export class InternalAuthorizationErrorV02 extends Error {
  public readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "InternalAuthorizationErrorV02";
    this.status = status;
  }
}

export function authorizeInternalRoleV02(args: {
  ctx: AuthorityContextV02;
  allowedRoles: ReadonlyArray<AuthorityContextV02["role"]>;
}): void {
  const { ctx, allowedRoles } = args;

  if (!allowedRoles.includes(ctx.role)) {
    throw new InternalAuthorizationErrorV02(
      "Forbidden: role not permitted (v0.2)",
      403,
    );
  }
}
