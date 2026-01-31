// apps/digitalhooligan-web/lib/server/incidents/incidentsActionsMapHandler.ts

import { getManyActionStates } from "@/lib/incidentsActionStore";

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
}): Promise<IncidentsActionsMapResult> {
  const ids = parseIdsFromUrl(args.requestUrl);

  return {
    status: 200,
    body: { states: getManyActionStates(ids) },
  };
}
