// app/api/incidents/route.ts
import { NextResponse } from "next/server";
import { getStubIncidentsApiResponse } from "@/lib/incidents";
import { isAuthWorkspaceV02Enabled } from "@/lib/config/isAuthWorkspaceV02Enabled";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = getStubIncidentsApiResponse();

  const headers: Record<string, string> = {
    "Cache-Control": "no-store",
  };

  // Observability only: when v0.2 is enabled, annotate this response
  // to indicate that the legacy incidents route is being used.
  if (isAuthWorkspaceV02Enabled()) {
    headers["x-dh-route-status"] = "legacy";
  }

  return NextResponse.json(data, {
    status: 200,
    headers,
  });
}
