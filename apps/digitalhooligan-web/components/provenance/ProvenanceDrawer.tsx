// apps/digitalhooligan-web/components/provenance/ProvenanceDrawer.tsx

"use client";

import React from "react";
import type { ProvenanceStub } from "@/lib/provenance";

type Props = {
  open: boolean;
  onClose: () => void;
  stub: ProvenanceStub;
  /**
   * Provide a resolver for context_pack routing if you already have a canonical route.
   * If not provided, we render a non-clickable label for context_pack sources.
   */
  resolveContextPackHref?: (contextPackId: string) => string;
};

function SourceLink({
  title,
  href,
  onClick,
}: {
  title: string;
  href?: string;
  onClick?: () => void;
}) {
  if (!href && !onClick) return <span className="underline">{title}</span>;
  if (onClick) {
    return (
      <button type="button" className="underline text-left" onClick={onClick}>
        {title}
      </button>
    );
  }
  return (
    <a className="underline" href={href} target="_blank" rel="noreferrer">
      {title}
    </a>
  );
}

/**
 * Read-only drawer.
 * No workflow actions. No "approve/decision/next step". No traffic-light semantics.
 */
export function ProvenanceDrawer({
  open,
  onClose,
  stub,
  resolveContextPackHref,
}: Props) {
  if (!open) return null;

  const sourceById = new Map(stub.source_refs.map((s) => [s.source_id, s]));
  const asOf = stub.as_of;

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label="Provenance"
    >
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-xl bg-white text-neutral-900 shadow-xl overflow-y-auto">
        <div className="p-4 border-b flex items-start justify-between gap-3">
          <div>
            <div className="text-sm uppercase tracking-wide opacity-70">
              Provenance
            </div>
            <div className="text-lg font-semibold leading-snug">
              {stub.claim_text}
            </div>
            <div className="mt-1 text-sm opacity-80">
              <span className="mr-3">
                <span className="font-medium">Kind:</span> {stub.claim_kind}
              </span>
              <span className="mr-3">
                <span className="font-medium">As-of:</span> {asOf}
              </span>
              <span className="mr-3">
                <span className="font-medium">Entity:</span> {stub.entity.type}
                {stub.entity.label ? ` — ${stub.entity.label}` : ""}
              </span>
            </div>
            {stub.confidence_label ? (
              <div className="mt-1 text-sm opacity-80">
                <span className="font-medium">Confidence:</span>{" "}
                {stub.confidence_label}
              </div>
            ) : null}
            {stub.freshness ? (
              <div className="mt-1 text-sm opacity-80">
                <span className="font-medium">Freshness:</span> {stub.freshness}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md border px-3 py-1 text-sm"
            aria-label="Close provenance drawer"
          >
            Close
          </button>
        </div>

        <div className="p-4 space-y-6">
          {/* Sources */}
          <section>
            <h3 className="text-base font-semibold">Sources</h3>
            <div className="mt-2 space-y-3">
              {stub.source_refs.map((s) => {
                const contextHref =
                  s.open_mode === "context_pack" &&
                  s.context_pack_id &&
                  resolveContextPackHref
                    ? resolveContextPackHref(s.context_pack_id)
                    : undefined;

                const directHref =
                  s.open_mode === "direct_url" ? s.url : undefined;

                return (
                  <div key={s.source_id} className="rounded-lg border p-3">
                    <div className="text-sm opacity-70">ID: {s.source_id}</div>
                    <div className="mt-1 font-medium">
                      <SourceLink
                        title={s.title}
                        href={directHref ?? contextHref}
                        onClick={
                          s.open_mode === "context_pack" &&
                          s.context_pack_id &&
                          !resolveContextPackHref
                            ? undefined
                            : undefined
                        }
                      />
                    </div>
                    <div className="mt-1 text-sm opacity-80 space-y-1">
                      {s.publisher ? <div>Publisher: {s.publisher}</div> : null}
                      {s.published_at ? (
                        <div>Published: {s.published_at}</div>
                      ) : null}
                      <div>Open mode: {s.open_mode}</div>
                      {s.open_mode === "context_pack" ? (
                        <div>
                          Context pack: {s.context_pack_id ?? "(missing)"}
                        </div>
                      ) : null}
                      {s.url ? (
                        <div className="break-all">URL: {s.url}</div>
                      ) : null}
                    </div>
                    {s.excerpt ? (
                      <div className="mt-2 text-sm whitespace-pre-wrap">
                        {s.excerpt}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Why we believe this */}
          <section>
            <h3 className="text-base font-semibold">Why we believe this</h3>
            <ul className="mt-2 list-disc pl-5 space-y-2">
              {stub.why_we_believe.map((b) => (
                <li key={b.id} className="text-sm">
                  <div>{b.text}</div>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {b.source_ids.map((sid) => {
                      const s = sourceById.get(sid);
                      if (!s)
                        return (
                          <span key={sid} className="text-xs opacity-70">
                            [{sid}]
                          </span>
                        );
                      const href =
                        s.open_mode === "direct_url"
                          ? s.url
                          : s.context_pack_id && resolveContextPackHref
                            ? resolveContextPackHref(s.context_pack_id)
                            : undefined;

                      return href ? (
                        <a
                          key={sid}
                          className="text-xs underline"
                          href={href}
                          target={
                            s.open_mode === "direct_url" ? "_blank" : undefined
                          }
                          rel={
                            s.open_mode === "direct_url"
                              ? "noreferrer"
                              : undefined
                          }
                        >
                          [{sid}]
                        </a>
                      ) : (
                        <span key={sid} className="text-xs underline">
                          [{sid}]
                        </span>
                      );
                    })}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Assumptions */}
          {stub.assumptions && stub.assumptions.length > 0 ? (
            <section>
              <h3 className="text-base font-semibold">Assumptions</h3>
              <ul className="mt-2 list-disc pl-5 space-y-2">
                {stub.assumptions.map((a) => (
                  <li key={a.id} className="text-sm">
                    <div>{a.text}</div>
                    <div className="mt-1 text-xs opacity-70">
                      Sources: {a.source_ids.join(", ")}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* Uncertainties */}
          {stub.uncertainties && stub.uncertainties.length > 0 ? (
            <section>
              <h3 className="text-base font-semibold">Uncertainties</h3>
              <ul className="mt-2 list-disc pl-5 space-y-2">
                {stub.uncertainties.map((u) => (
                  <li key={u.id} className="text-sm">
                    <div>{u.text}</div>
                    <div className="mt-1 text-xs opacity-70">
                      Sources: {u.source_ids.join(", ")}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* Conflicts */}
          {stub.conflicts && stub.conflicts.length > 0 ? (
            <section>
              <h3 className="text-base font-semibold">Conflicts</h3>
              <div className="mt-2 space-y-3">
                {stub.conflicts.map((c) => (
                  <div key={c.id} className="rounded-lg border p-3">
                    <div className="text-sm font-medium">{c.summary}</div>
                    <div className="mt-1 text-xs opacity-70">
                      Resolved: {String(c.resolved)} — Source IDs in tension:{" "}
                      {c.source_ids.join(", ")}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
