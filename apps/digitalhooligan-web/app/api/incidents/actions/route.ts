// apps/digitalhooligan-web/app/api/incidents/actions/route.ts
import { NextResponse } from "next/server";
import { handleIncidentsActionsMapGet } from "@/lib/server/incidents/incidentsActionsMapHandler";

export async function GET(req: Request) {
  const result = await handleIncidentsActionsMapGet({ requestUrl: req.url });
  return NextResponse.json(result.body, { status: result.status });
}
