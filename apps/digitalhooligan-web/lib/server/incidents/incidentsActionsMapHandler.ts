// apps/digitalhooligan-web/lib/server/incidents/incidentsActionsMapHandler.ts

import {
  getManyActionStates,
  getManyActionStatesScoped,
} from "@/lib/incidentsActionStore";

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

  const states = args.workspaceId
    ? getManyActionStatesScoped({ workspaceId: args.workspaceId, ids })
    : getManyActionStates(ids);

  return {
    status: 200,
    body: { states },
  };
}
