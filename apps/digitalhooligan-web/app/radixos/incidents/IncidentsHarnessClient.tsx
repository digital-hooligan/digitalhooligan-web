"use client";

import { useEffect, useMemo, useState, useTransition } from "react";

import { getIncidentsHarnessData, runIncidentAction } from "./actions";

type Incident = {
  id?: string;
  incidentId?: string;
  title?: string;
  status?: string;
  severity?: string;
};

type IncidentActionState = {
  id: string;
  acked?: boolean;
  ackedAt?: number;
  ackedBy?: string;
  resolved?: boolean;
  resolvedAt?: number;
  resolvedBy?: string;
};

type HarnessMeta = {
  workspaceId: string;
  role: string;
  repoMode: "memory" | "kv";
  kvConfigured: boolean;
  reasons: string[];
  trackedCount: number;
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
  const [meta, setMeta] = useState<HarnessMeta | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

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
      const res = await getIncidentsHarnessData();
      if (!res.ok) {
        setError(res.error);
        return;
      }

      setIncidents(res.incidents);
      setStates(res.states as Record<string, IncidentActionState>);
      setMeta(res.meta);
    } catch {
      setError("Refresh failed");
    } finally {
      setLoading(false);
    }
  }

  function runAction(args: { incidentId: string; action: "ack" | "resolve" }) {
    setBusyId(args.incidentId);
    setError(null);

    startTransition(() => {
      void (async () => {
        try {
          const res = await runIncidentAction(args);
          if (!res.ok) {
            setError(res.error);
            return;
          }

          setStates((prev) => ({
            ...prev,
            [res.incidentId]: res.state as IncidentActionState,
          }));

          await refresh();
        } catch {
          setError("Action failed");
        } finally {
          setBusyId(null);
        }
      })();
    });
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
          disabled={loading || isPending}
          type="button"
        >
          {loading ? "Refreshing…" : "Refresh"}
        </button>

        {meta ? (
          <div className="text-xs opacity-80">
            Repo: <span className="font-mono">{meta.repoMode}</span> • KV env:{" "}
            {meta.kvConfigured ? "on" : "off"} • Tracked: {meta.trackedCount}
            {meta.reasons?.length ? (
              <>
                {" "}
                • Reason:{" "}
                <span className="font-mono">{meta.reasons.join(",")}</span>
              </>
            ) : null}
          </div>
        ) : null}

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
                          runAction({ incidentId: id, action: "ack" })
                        }
                        disabled={isBusy || isPending}
                        type="button"
                      >
                        Ack
                      </button>
                      <button
                        className="px-3 py-2 rounded-md border"
                        onClick={() =>
                          runAction({ incidentId: id, action: "resolve" })
                        }
                        disabled={isBusy || isPending}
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
