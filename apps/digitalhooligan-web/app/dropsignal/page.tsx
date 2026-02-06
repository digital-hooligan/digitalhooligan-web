import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/nav/Breadcrumb";
import LayerBadge from "@/components/LayerBadge";

export const metadata: Metadata = {
  title: "DropSignal — Solum Lens",
  description:
    "DropSignal is a Solum lens for surfacing product drops with evidence and primary links. Evidence-first and non-advisory.",
  alternates: { canonical: "https://digitalhooligan.io/dropsignal" },
  openGraph: {
    title: "DropSignal (Solum Lens)",
    description:
      "An inputs lens built on Solum. Evidence-first, non-advisory, and explicitly bounded.",
    url: "https://digitalhooligan.io/dropsignal",
    siteName: "Invariant",
    type: "website",
  },
};

const neutralCta =
  "inline-flex items-center justify-center rounded-full border border-dh-border bg-transparent px-5 py-2.5 text-sm font-semibold text-dh-text transition hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-steel-blue/40";

const panel = "rounded-2xl border border-dh-border bg-dh-panel p-5";

function LensDisclaimer() {
  return (
    <div className="rounded-2xl border border-dh-border bg-dh-panel p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/80">
        Lens boundary
      </p>
      <p className="mt-3 text-sm leading-relaxed text-dh-muted">
        DropSignal is{" "}
        <span className="font-semibold text-dh-text">non-advisory</span>. It
        surfaces inputs and evidence with primary links.
      </p>
      <p className="mt-2 text-sm leading-relaxed text-dh-muted">
        It does <span className="font-semibold text-dh-text">not</span> make
        decisions, recommendations, or outcome claims. Judgment remains
        human-owned.
      </p>
    </div>
  );
}

export default function DropSignalPage() {
  return (
    <main className="min-h-screen bg-dh-carbon px-4 py-12 text-dh-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="space-y-3">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Systems", href: "/apps" },
              { label: "DropSignal" },
            ]}
          />

          <LayerBadge value="Lens" />

          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            DropSignal
          </h1>
          <p className="max-w-3xl text-pretty text-dh-muted">
            A lens for surfacing product drops with evidence and primary links.
          </p>
        </header>

        <LensDisclaimer />

        <section className={panel}>
          <h2 className="text-lg font-semibold text-dh-text">
            What This Lens Surfaces
          </h2>
          <p className="mt-3 text-sm text-dh-muted">DropSignal surfaces:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-dh-muted">
            <li>Release inputs</li>
            <li>Timing context</li>
            <li>Verified source links</li>
          </ul>
          <p className="mt-3 text-sm text-dh-muted">
            <span className="font-semibold text-dh-text">
              It is designed to filter noise without creating urgency theater.
            </span>
          </p>
        </section>

        <section className={panel}>
          <h2 className="text-lg font-semibold text-dh-text">
            Powered by Solum
          </h2>
          <p className="mt-3 text-sm text-dh-muted">
            DropSignal is powered by Solum’s inputs and evidence spine.
          </p>
          <p className="mt-3 text-sm text-dh-muted">
            <span className="font-semibold text-dh-text">
              This lens surfaces inputs and evidence. It does not tell you what
              to do.
            </span>
          </p>
        </section>

        <section className="flex flex-wrap items-center gap-3 border-t border-dh-border pt-6">
          <Link href="/apps" className={neutralCta}>
            Back to Systems Map →
          </Link>
        </section>
      </div>
    </main>
  );
}
