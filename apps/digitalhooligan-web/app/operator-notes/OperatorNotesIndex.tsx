"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import NoteCard, { type OperatorNoteType } from "@/components/NoteCard";
import type { OperatorNoteIndexItem } from "./operatorNotesIndex";

type Filter = "All" | OperatorNoteType;

const panel = "rounded-2xl border border-dh-border bg-dh-panel p-5";

function Pill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "inline-flex items-center rounded-full border px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors",
        active
          ? "border-dh-border bg-white/10 text-dh-text"
          : "border-dh-border bg-white/0 text-dh-muted/80 hover:bg-white/5 hover:text-dh-text",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-steel-blue/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dh-carbon",
      ].join(" ")}
      aria-pressed={active}
    >
      {label}
    </button>
  );
}

export default function OperatorNotesIndex({
  items,
}: {
  items: OperatorNoteIndexItem[];
}) {
  const [filter, setFilter] = useState<Filter>("All");

  const filtered = useMemo(() => {
    if (filter === "All") return items;
    return items.filter((n) => n.type === filter);
  }, [filter, items]);

  return (
    <div className="space-y-10">
      {/* 2) What This Is (Boundary Block) */}
      <section className={panel}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/80">
          What this is
        </p>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <ul className="space-y-2 text-sm text-dh-muted">
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
              <span>
                <span className="font-semibold text-dh-text">Read-only</span>.
                No comments, likes, or subscriptions.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
              <span>
                <span className="font-semibold text-dh-text">
                  Not marketing
                </span>
                . These notes do not exist to sell.
              </span>
            </li>
          </ul>

          <ul className="space-y-2 text-sm text-dh-muted">
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
              <span>
                <span className="font-semibold text-dh-text">Not advice</span>.
                Context is specific; outcomes vary.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
              <span>
                <span className="font-semibold text-dh-text">
                  Not exhaustive
                </span>
                . Only what is safe and useful to publish.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* 3) Latest Notes (Primary Section) */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-tight text-dh-text">
              Latest Notes
            </h2>
            <p className="text-sm text-dh-muted">
              Reverse chronological. Decisions, signals, postmortems.
            </p>
          </div>

          {/* 4) Categories / Filters */}
          <div className="flex flex-wrap gap-2">
            <Pill
              label="All"
              active={filter === "All"}
              onClick={() => setFilter("All")}
            />
            <Pill
              label="Decisions"
              active={filter === "Decision"}
              onClick={() => setFilter("Decision")}
            />
            <Pill
              label="Signals"
              active={filter === "Signal"}
              onClick={() => setFilter("Signal")}
            />
            <Pill
              label="Postmortems"
              active={filter === "Postmortem"}
              onClick={() => setFilter("Postmortem")}
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className={panel}>
            <p className="text-sm text-dh-muted">
              No published notes match this category yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {filtered.map((n) => (
              <NoteCard
                key={n.slug}
                title={n.title}
                date={n.date}
                type={n.type}
                // Index-only for now; no new routes.
                href={undefined}
              />
            ))}
          </div>
        )}
      </section>

      {/* 5) How These Are Used */}
      <section className={panel}>
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/80">
          How these are used
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-dh-muted">
          Operator Notes exist to capture operational reality: what was decided,
          what was observed, and what failed. They inform future work and reduce
          repeated mistakes. They do not become policy by default, and they are
          not a dashboard.
        </p>
      </section>

      {/* 6) System Context Footer */}
      <section className="rounded-2xl border border-dh-border bg-dh-panel p-5">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/80">
          System context
        </h2>
        <div className="mt-3 flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-dh-muted">
            These notes point back to the systems they operate within.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/radixos"
              className="text-xs font-medium uppercase tracking-[0.16em] text-dh-muted/80 transition-colors hover:text-dh-steel-blue"
            >
              RadixOS
            </Link>
            <Link
              href="/systems"
              className="text-xs font-medium uppercase tracking-[0.16em] text-dh-muted/80 transition-colors hover:text-dh-steel-blue"
            >
              Systems
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
