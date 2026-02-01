import { NextResponse } from "next/server";
import { getManyActionStates } from "@/lib/incidentsActionStore";
import { isAuthWorkspaceV02Enabled } from "@/lib/config/isAuthWorkspaceV02Enabled";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const idsParam = url.searchParams.get("ids") ?? "";
  const ids = idsParam
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const headers: Record<string, string> = {};

  // Observability only: annotate responses that flow through
  // the legacy incidents actions route when v0.2 is enabled.
  if (isAuthWorkspaceV02Enabled()) {
    headers["x-dh-route-status"] = "legacy";
  }

  return NextResponse.json(
    { states: getManyActionStates(ids) },
    { status: 200, headers },
  );
}
