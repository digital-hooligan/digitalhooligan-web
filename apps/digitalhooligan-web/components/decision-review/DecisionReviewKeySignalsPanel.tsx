"use client";

import { useEffect, useState } from "react";

interface Props {
  status: string;
  createdAt: string;
  auditEventCount: number;
  exportCount: number;
  isStale: boolean;
}

export default function DecisionReviewKeySignalsPanel({
  status,
  createdAt,
  auditEventCount,
  exportCount,
  isStale,
}: Props) {
  const [ageHours, setAgeHours] = useState<number | null>(null);

  useEffect(() => {
    const id = setTimeout(() => {
      const hours = Math.floor(
        (Date.now() - new Date(createdAt).getTime()) / (1000 * 60 * 60)
      );
      setAgeHours(hours);
    }, 0);

    return () => clearTimeout(id);
  }, [createdAt]);

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950 px-4 py-4">
      <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
        Key metrics
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Indicators label="Status" value={status} />

        <Indicators
          label="Review age"
          value={ageHours === null ? "—" : `${ageHours}h`}
          highlight={ageHours !== null && ageHours > 24 ? "warning" : undefined}
        />

        <Indicators label="Audit events" value={auditEventCount.toString()} />

        <Indicators label="Exports sent" value={exportCount.toString()} />

        <Indicators
          label="State"
          value={isStale ? "Stale" : "Active"}
          highlight={isStale ? "warning" : "ok"}
        />
      </div>
    </div>
  );
}

function Indicators({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: "ok" | "warning";
}) {
  const color =
    highlight === "warning"
      ? "text-amber-400"
      : highlight === "ok"
      ? "text-emerald-400"
      : "text-slate-200";

  return (
    <div className="space-y-0.5">
      <div className="text-xs text-slate-400">{label}</div>
      <div className={`text-sm font-medium ${color}`}>{value}</div>
    </div>
  );
}
