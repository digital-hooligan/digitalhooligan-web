// apps/digitalhooligan-web/app/api/ceo/login/route.ts

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { FEATURE_FLAGS } from "@/lib/config/featureFlags";
import { getWorkspaceServiceV02 } from "@/lib/domain/auth-workspace-v02/workspaceServiceImpl";
import {
  AUTH_WORKSPACE_V02_SESSION_COOKIE_NAME,
  createSessionV02,
  getOrCreateCeoUserV02,
  isAuthWorkspaceV02KvConfigured,
} from "@/lib/server/authWorkspaceV02Store";

type Envelope<T> = {
  data: T | null;
  error: string | null;
  meta: Record<string, unknown>;
};

function json<T>(status: number, body: Envelope<T>) {
  return NextResponse.json(body, { status });
}

function getCeoLoginPassword(): string | null {
  // Canonical name first, but allow fallback for local compatibility.
  return (
    process.env.DH_CEO_LOGIN_PASSWORD ?? process.env.CEO_LOGIN_PASSWORD ?? null
  );
}

/**
 * v0.2 CEO login (minimal, CEO-only).
 *
 * - Issues a persisted opaque session id (cookie)
 * - Session is stored in KV (Upstash Redis REST)
 *
 * Request:
 *   POST JSON { "password": "..." }
 *
 * Env (names only; do not commit):
 * - AUTH_WORKSPACE_V02=true
 * - UPSTASH_REDIS_REST_URL
 * - UPSTASH_REDIS_REST_TOKEN
 * - DH_CEO_LOGIN_PASSWORD
 */
export async function POST(request: NextRequest) {
  // If the v0.2 gate is off, do not advertise this surface.
  if (!FEATURE_FLAGS.authWorkspaceV02) {
    return json(404, { data: null, error: "Not Found", meta: {} });
  }

  if (!isAuthWorkspaceV02KvConfigured()) {
    return json(503, {
      data: null,
      error: "Auth workspace KV not configured",
      meta: {},
    });
  }

  const expected = getCeoLoginPassword();
  if (!expected) {
    return json(500, {
      data: null,
      error: "Login not configured",
      meta: {},
    });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { data: null, error: "Invalid JSON body", meta: {} });
  }

  const password =
    typeof (body as { password?: unknown })?.password === "string"
      ? (body as { password: string }).password
      : null;

  if (!password) {
    return json(400, { data: null, error: "Missing password", meta: {} });
  }

  if (password !== expected) {
    return json(401, { data: null, error: "Unauthorized", meta: {} });
  }

  // Create (or load) the CEO-only user record
  const user = await getOrCreateCeoUserV02();

  // Ensure first-run bootstrap is done (idempotent)
  const workspaceService = getWorkspaceServiceV02();
  try {
    await workspaceService.bootstrapDefaultWorkspaceForFirstUser(user.userId);
  } catch {
    // If bootstrap already happened, we still allow login; internal routes will fail closed
    // if membership isn't available.
  }

  // Create session + set cookie
  const { sessionId, expiresAt, maxAgeSeconds } = await createSessionV02({
    userId: user.userId,
  });

  const response = json(200, {
    data: { ok: true, expiresAt },
    error: null,
    meta: {},
  });

  response.cookies.set({
    name: AUTH_WORKSPACE_V02_SESSION_COOKIE_NAME,
    value: sessionId,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: maxAgeSeconds,
  });

  return response;
}
