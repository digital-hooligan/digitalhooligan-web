// apps/digitalhooligan-web/app/api/ceo/logout/route.ts

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { FEATURE_FLAGS } from "@/lib/config/featureFlags";
import {
  AUTH_WORKSPACE_V02_SESSION_COOKIE_NAME,
  deleteSessionV02,
} from "@/lib/server/authWorkspaceV02Store";

type Envelope<T> = {
  data: T | null;
  error: string | null;
  meta: Record<string, unknown>;
};

function json<T>(status: number, body: Envelope<T>) {
  return NextResponse.json(body, { status });
}

async function handleLogout(request: NextRequest) {
  if (!FEATURE_FLAGS.authWorkspaceV02) {
    return json(404, { data: null, error: "Not Found", meta: {} });
  }

  const sessionId = request.cookies.get(
    AUTH_WORKSPACE_V02_SESSION_COOKIE_NAME,
  )?.value;

  if (sessionId) {
    await deleteSessionV02(sessionId);
  }

  const response = json(200, { data: { ok: true }, error: null, meta: {} });

  // Clear cookie
  response.cookies.set({
    name: AUTH_WORKSPACE_V02_SESSION_COOKIE_NAME,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return response;
}

export async function POST(request: NextRequest) {
  return handleLogout(request);
}

// Optional convenience
export async function GET(request: NextRequest) {
  return handleLogout(request);
}
