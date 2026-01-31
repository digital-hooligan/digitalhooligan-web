// apps/digitalhooligan-web/app/api/incidents/[id]/actions/route.ts

import { NextResponse } from "next/server";
import {
  handleIncidentActionGet,
  handleIncidentActionPost,
} from "@/lib/server/incidents/incidentActionsHandler";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const result = await handleIncidentActionGet({ incidentId: id });
  return NextResponse.json(result.body, { status: result.status });
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const result = await handleIncidentActionPost({
    req,
    incidentId: id,
    actorLabel: "CEO",
  });
  return NextResponse.json(result.body, { status: result.status });
}
