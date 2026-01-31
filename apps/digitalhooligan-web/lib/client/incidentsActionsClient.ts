// apps/digitalhooligan-web/lib/client/incidentsActionsClient.ts

import { getIncidentActionsPath } from "../server/internalApiPath";

export type IncidentActionInput = {
  action: "ack" | "resolve";
  by?: string;
};

export async function postIncidentAction(args: {
  incidentId: string;
  input: IncidentActionInput;
}): Promise<unknown> {
  const { incidentId, input } = args;

  const res = await fetch(getIncidentActionsPath(incidentId), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    // Preserve existing error semantics: return the body shape.
    // Callers can choose how to display/handle this.
    return await res.json();
  }

  return await res.json();
}
