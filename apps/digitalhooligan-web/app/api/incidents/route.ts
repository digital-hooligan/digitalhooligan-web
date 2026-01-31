// app/api/incidents/route.ts
import { NextResponse } from "next/server";
import { handleIncidentsListGet } from "@/lib/server/incidents/incidentsListHandler";

export const dynamic = "force-dynamic";

export async function GET() {
  const result = await handleIncidentsListGet();

  return NextResponse.json(result.body, {
    status: result.status,
    headers: result.headers,
  });
}
