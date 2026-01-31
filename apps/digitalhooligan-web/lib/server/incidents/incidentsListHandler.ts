// apps/digitalhooligan-web/lib/server/incidents/incidentsListHandler.ts

import { getStubIncidentsApiResponse } from "@/lib/incidents";

export type IncidentsListResult = {
  status: number;
  body: unknown;
  headers?: Record<string, string>;
};

export async function handleIncidentsListGet(): Promise<IncidentsListResult> {
  const data = getStubIncidentsApiResponse();

  return {
    status: 200,
    body: data,
    headers: {
      "Cache-Control": "no-store",
    },
  };
}
