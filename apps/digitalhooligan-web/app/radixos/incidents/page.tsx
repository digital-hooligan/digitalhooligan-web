// apps/digitalhooligan-web/app/radixos/incidents/page.tsx
import { notFound } from "next/navigation";

import { isAuthWorkspaceV02Enabled } from "@/lib/config/isAuthWorkspaceV02Enabled";
import IncidentsHarnessClient from "./IncidentsHarnessClient";

type IncidentsKpiResponse = {
  data?: {
    counts?: { total: number; open: number; critical: number };
    quality?: { substantiatedOnly: boolean; notes: string[] };
  };
};

async function getIncidentKpis(): Promise<IncidentsKpiResponse | null> {
  try {
    const res = await fetch("/api/kpis/incidents", { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as IncidentsKpiResponse;
  } catch {
    return null;
  }
}

export default async function RadixOsIncidentsHarnessPage() {
  // When the flag is off, this page behaves like it does not exist (404).
  if (!isAuthWorkspaceV02Enabled()) {
    notFound();
  }

  const kpis = await getIncidentKpis();
  const counts = kpis?.data?.counts ?? null;

  return (
    <main className="p-6 space-y-4">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">Incidents Harness</h1>
        <p className="text-sm opacity-80">
          Internal-only page for validating incident actions under the v0.2
          internal API path.
        </p>

        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-80">
            KPI summary
          </p>
          {counts ? (
            <div className="mt-2 flex flex-wrap gap-4 text-sm">
              <span>
                Total: <span className="font-semibold">{counts.total}</span>
              </span>
              <span>
                Open: <span className="font-semibold">{counts.open}</span>
              </span>
              <span>
                Critical:{" "}
                <span className="font-semibold">{counts.critical}</span>
              </span>
            </div>
          ) : (
            <p className="mt-2 text-sm opacity-80">
              KPI counts unavailable (auth or missing data).
            </p>
          )}
          <p className="mt-2 text-xs opacity-70">
            Counts only. No titles/bodies. Deterministic source: internal
            incidents handler.
          </p>
        </div>
      </header>

      <IncidentsHarnessClient />
    </main>
  );
}
