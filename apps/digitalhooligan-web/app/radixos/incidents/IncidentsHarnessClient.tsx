// apps/digitalhooligan-web/app/radixos/incidents/IncidentsHarnessClient.tsx

"use client";

import { useEffect, useMemo, useState } from "react";

import { postIncidentAction } from "@/lib/client/incidentsActionsClient";

type Incident = {
  id?: string;
  incidentId?: string;
  title?: string;
  status?: string;
  severity?: string;
};

type IncidentActionState = {
  id?: string;
  acked?: boolean;
  ackedAt?: number;
  ackedBy?: string;
  resolved?: boolean;
  resolvedAt?: number;
  resolvedBy?: string;
};

function getId(incident: Incident): string {
  return incident.id ?? incident.incidentId ?? "";
}

function formatMs(ms?: number): string {
  if (!ms) return "";
  try {
    return new Date(ms).toLocaleString();
  } catch {
    return String(ms);
  }
}

export default function IncidentsHarnessClient() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [states, setStates] = useState<Record<string, IncidentActionState>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const rows = useMemo(() => {
    return incidents
      .map((incident) => {
        const id = getId(incident);
        return { incident, id, state: states[id] };
      })
      .filter((r) => r.id.length > 0);
  }, [incidents, states]);

  async function refresh() {
    setLoading(true);
    setError(null);
    try {
      const [incRes, actRes] = await Promise.all([
        fetch("/api/internal/incidents", { cache: "no-store" }),
        fetch("/api/internal/incidents/actions", { cache: "no-store" }),
      ]);

      const incJson = await incRes.json().catch(() => null);
      const actJson = await actRes.json().catch(() => null);

      const nextIncidents: Incident[] = Array.isArray(incJson?.incidents)
        ? incJson.incidents
        : Array.isArray(incJson)
          ? incJson
          : Array.isArray(incJson?.data)
            ? incJson.data
            : [];

      const nextStates: Record<string, IncidentActionState> =
        actJson && typeof actJson === "object"
          ? (actJson as Record<string, IncidentActionState>)
          : {};

      setIncidents(nextIncidents);
      setStates(nextStates);
    } catch {
      setError("Refresh failed");
    } finally {
      setLoading(false);
    }
  }

  async function runAction(args: {
    incidentId: string;
    action: "ack" | "resolve";
  }) {
    const { incidentId, action } = args;
    setBusyId(incidentId);
    setError(null);
    try {
      const result = await postIncidentAction({
        incidentId,
        input: { action, by: "RadixOS" },
      });

      // Attempt to keep state in sync even if caller returns legacy shape.
      // Then refresh to rehydrate everything from source endpoints.
      void result;
      await refresh();
    } catch {
      setError("Action failed");
    } finally {
      setBusyId(null);
    }
  }

  useEffect(() => {
    void refresh();
    //* eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="space-y-3">
      <div className="flex items-center gap-3">
        <button
          className="px-3 py-2 rounded-md border"
          onClick={() => void refresh()}
          disabled={loading}
          type="button"
        >
          {loading ? "Refreshing…" : "Refresh"}
        </button>

        {error ? <div className="text-sm">{error}</div> : null}
      </div>

      <div className="overflow-auto rounded-md border">
        <table className="min-w-[900px] w-full text-sm">
          <thead className="border-b">
            <tr>
              <th className="text-left p-2">Incident</th>
              <th className="text-left p-2">Status</th>
              <th className="text-left p-2">Severity</th>
              <th className="text-left p-2">Ack</th>
              <th className="text-left p-2">Resolve</th>
              <th className="text-left p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ incident, id, state }) => {
              const isBusy = busyId === id;
              return (
                <tr key={id} className="border-b last:border-b-0">
                  <td className="p-2">
                    <div className="font-medium">{incident.title ?? id}</div>
                    <div className="opacity-70">{id}</div>
                  </td>
                  <td className="p-2">{incident.status ?? ""}</td>
                  <td className="p-2">{incident.severity ?? ""}</td>

                  <td className="p-2">
                    <div>{state?.acked ? "Yes" : "No"}</div>
                    <div className="opacity-70">{formatMs(state?.ackedAt)}</div>
                    <div className="opacity-70">{state?.ackedBy ?? ""}</div>
                  </td>

                  <td className="p-2">
                    <div>{state?.resolved ? "Yes" : "No"}</div>
                    <div className="opacity-70">
                      {formatMs(state?.resolvedAt)}
                    </div>
                    <div className="opacity-70">{state?.resolvedBy ?? ""}</div>
                  </td>

                  <td className="p-2">
                    <div className="flex items-center gap-2">
                      <button
                        className="px-3 py-2 rounded-md border"
                        onClick={() =>
                          void runAction({ incidentId: id, action: "ack" })
                        }
                        disabled={isBusy}
                        type="button"
                      >
                        Ack
                      </button>
                      <button
                        className="px-3 py-2 rounded-md border"
                        onClick={() =>
                          void runAction({ incidentId: id, action: "resolve" })
                        }
                        disabled={isBusy}
                        type="button"
                      >
                        Resolve
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {rows.length === 0 ? (
              <tr>
                <td className="p-4 opacity-70" colSpan={6}>
                  No incidents found.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}
