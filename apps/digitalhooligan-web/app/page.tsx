import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/nav/Breadcrumb";

export const metadata: Metadata = {
  title: "Invariant (Studio) — Scoped Execution With Clear Boundaries",
  description:
    "Invariant is a studio delivering scoped execution: templates, SOP packs, and workflow patterns. Clear boundaries. Human-owned judgment.",
  alternates: { canonical: "https://digitalhooligan.io/" },
  openGraph: {
    title: "Invariant (Studio) — Scoped Execution With Clear Boundaries",
    description:
      "Scoped execution with clear boundaries: templates, SOP packs, and workflow patterns. Human-owned judgment. No outcome claims.",
    url: "https://digitalhooligan.io/",
    siteName: "Invariant",
    type: "website",
  },
};

const primaryCta =
  "inline-flex items-center justify-center rounded-full bg-dh-rebel-red px-5 py-2.5 text-sm font-semibold text-white shadow shadow-dh-rebel-red/30 transition hover:bg-dh-rebel-red/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-rebel-red/60";

const neutralCta =
  "inline-flex items-center justify-center rounded-full border border-dh-border bg-transparent px-5 py-2.5 text-sm font-semibold text-dh-text transition hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-steel-blue/40";

const tile =
  "rounded-2xl border border-dh-border bg-dh-panel p-5 transition hover:bg-white/5";

const panel = "rounded-2xl border border-dh-border bg-dh-panel p-5";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-dh-carbon text-dh-text">
      {/* Hero */}
      <section className="border-b border-dh-border px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-4">
          <Breadcrumb items={[{ label: "Home" }]} />

          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dh-muted/80">
            [ Layer: Studio ]
          </p>

          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Invariant is a studio for scoped execution.
          </h1>

          <p className="max-w-3xl text-sm text-dh-muted sm:text-base">
            We ship templates, SOP packs, and workflow patterns with clear
            boundaries—so judgment stays human, auditable, and explainable.
          </p>
        </div>
      </section>

      {/* Journey Tiles (explicit entry points) */}
      <section className="border-b border-dh-border bg-dh-carbon px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-5">
          <header className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dh-muted/80">
              Start Here
            </p>
            <h2 className="text-xl font-semibold text-dh-text">
              Three clear entry points
            </h2>
          </header>

          <div className="grid gap-6 md:grid-cols-3">
            <Link href="/apps" className={tile}>
              <p className="text-sm font-semibold text-dh-text">
                Understand the Boundaries
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                A map of layers, structures, and what is (and is not) being
                offered.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Go to Systems →</p>
            </Link>

            <Link href="/services" className={tile}>
              <p className="text-sm font-semibold text-dh-text">
                Use Execution Kits
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                Studio-delivered kits that slot into existing workflows.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">
                Go to Services →
              </p>
            </Link>

            <Link href="/operator-notes" className={tile}>
              <p className="text-sm font-semibold text-dh-text">
                Read How We Operate
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                Operator notes, discipline, and decision hygiene.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">
                Go to Operator Notes →
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Invariant Execution Kits (Option A) */}
      <section className="border-b border-dh-border bg-dh-carbon px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-5">
          <header className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dh-steel-blue">
              Invariant Execution Kits
            </p>
            <h2 className="text-xl font-semibold text-dh-text">
              Execution Kits
            </h2>
          </header>

          <div className="max-w-4xl space-y-3 text-sm text-dh-muted sm:text-base">
            <p>
              Invariant Execution Kits are structured studio deliverables:
              templates, SOP packs, and workflow patterns designed for
              repeatable execution.
            </p>
            <p>
              Kits don’t make decisions; they provide structure for consistent
              work.
            </p>
            <p className="text-xs leading-relaxed text-dh-muted/80">
              Architecture note: Kits are{" "}
              <span className="font-semibold text-dh-text">Custos-powered</span>{" "}
              internally—Custos is the execution &amp; workflow layer within
              Scientia; it has no authority.
            </p>
          </div>

          <div className="pt-2">
            <Link href="/services" className={primaryCta}>
              See how kits are packaged →
            </Link>
          </div>
        </div>
      </section>

      {/* Systems / Boundaries (public documentation) */}
      <section className="border-b border-dh-border bg-dh-carbon px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-5">
          <header className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dh-steel-blue">
              Systems (Documentation)
            </p>
            <h2 className="text-xl font-semibold text-dh-text">
              Clear labeling, minimal confusion
            </h2>
          </header>

          <div className="max-w-4xl space-y-3 text-sm text-dh-muted sm:text-base">
            <p>
              This site separates the legal entity, the studio brand, and the
              internal system architecture. That boundary is the point.
            </p>
            <p>
              Public pages explain the vocabulary and constraints so work
              remains reviewable and the claims stay auditable.
            </p>
          </div>

          <div className="pt-2">
            <Link href="/apps" className={neutralCta}>
              Explore systems and boundaries →
            </Link>
          </div>
        </div>
      </section>

      {/* What This Site Is Not */}
      <section className="bg-dh-carbon px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <header className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dh-muted">
              What This Site Is Not
            </p>
            <p className="max-w-4xl text-sm text-dh-muted sm:text-base">
              This site is not a unified platform. It is not a prediction
              engine. It is not an advisory service. It does not promise
              outcomes or outsource responsibility.
            </p>
          </header>

          <div className="grid gap-6 md:grid-cols-2">
            <div className={panel}>
              <p className="text-sm font-semibold text-dh-text">Is</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-dh-muted">
                <li>Scoped studio execution</li>
                <li>Templates, SOP packs, and workflow patterns</li>
                <li>Human-owned judgment with auditable constraints</li>
              </ul>
            </div>

            <div className={panel}>
              <p className="text-sm font-semibold text-dh-text">Is Not</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-dh-muted">
                <li>A unified platform</li>
                <li>A prediction engine</li>
                <li>An advisory service</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
