// apps/digitalhooligan-web/lib/server/incidents/incidentsActionsMapHandler.ts

import { getIncidentActionsRepo } from "@/lib/server/incidents/incidentActionsRepo";

export type IncidentsActionsMapResult = {
  status: number;
  body: unknown;
};

function parseIdsFromUrl(url: string): string[] {
  const u = new URL(url);
  const idsParam = u.searchParams.get("ids") ?? "";

  return idsParam
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function handleIncidentsActionsMapGet(args: {
  requestUrl: string;
  workspaceId?: string;
}): Promise<IncidentsActionsMapResult> {
  const ids = parseIdsFromUrl(args.requestUrl);

  const repo = getIncidentActionsRepo();
  const states = await repo.getMany({
    incidentIds: ids,
    workspaceId: args.workspaceId,
  });

  return {
    status: 200,
    body: { states },
  };
}
