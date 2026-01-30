import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/nav/Breadcrumb";

export const metadata: Metadata = {
  title: "OpsToys Sprints — Decision Acceleration, Not Consulting",
  description:
    "Fixed-scope OpsToys sprints to structure decisions, execution, and review. Built for operators who need clarity fast.",
  alternates: { canonical: "https://digitalhooligan.io/services" },
  openGraph: {
    title: "OpsToys Sprints",
    description:
      "Execution kits delivered through a fixed-scope sprint. Ownership, cadence, and review are made explicit.",
    url: "https://digitalhooligan.io/services",
    siteName: "Digital Hooligan",
    type: "website",
  },
};

const panel = "rounded-2xl border border-dh-border bg-dh-panel p-5";
const linkCard =
  "rounded-2xl border border-dh-border bg-dh-panel p-5 transition hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-steel-blue/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dh-carbon";

const neutralCta =
  "inline-flex items-center justify-center rounded-full border border-dh-border bg-transparent px-5 py-2.5 text-sm font-semibold text-dh-text transition hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-steel-blue/40";

const quietLink =
  "text-xs font-medium uppercase tracking-[0.16em] text-dh-muted/80 transition-colors hover:text-dh-steel-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-steel-blue/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dh-carbon";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/80">
      {children}
    </p>
  );
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-dh-carbon px-4 py-12 text-dh-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* 1) Header / Orientation */}
        <header className="space-y-3">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Systems", href: "/apps" },
              { label: "Services" },
            ]}
          />

          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Services
          </h1>
          <p className="max-w-3xl text-pretty text-dh-muted">
            Execution packaged with defined scope and explicit boundaries.
          </p>
        </header>

        {/* 2) Boundary Block (What this is / isn’t) */}
        <section className={panel}>
          <SectionTitle>What this is</SectionTitle>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <ul className="space-y-2 text-sm text-dh-muted">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>Defined-scope deployments and rollouts.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>Work that produces reviewable artifacts.</span>
              </li>
            </ul>

            <ul className="space-y-2 text-sm text-dh-muted">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>Not open-ended consulting.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>Not a promise of outcomes.</span>
              </li>
            </ul>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/apps" className={quietLink}>
              Systems map
            </Link>
            <Link href="/gov" className={quietLink}>
              Governance
            </Link>
            <Link href="/radixos" className={quietLink}>
              RadixOS
            </Link>
          </div>
        </section>

        {/* 3) Service Map (Primary Section) */}
        <section className="space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="text-lg font-semibold text-dh-text">Service map</h2>
            <p className="text-sm text-dh-muted">
              Packaging for execution under constraints.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <article className={panel}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-dh-steel-blue">
                RadixOS Deployments
              </p>
              <p className="mt-3 text-sm text-dh-muted">
                Deployment of RadixOS into defined operating environments.
              </p>

              <p className="mt-4 text-sm text-dh-muted">Common deliverables:</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-dh-muted">
                <li>Decision object definitions</li>
                <li>Ownership mapping</li>
                <li>Review cadence setup</li>
                <li>Explainability standards</li>
              </ul>

              <p className="mt-4 text-sm leading-relaxed text-dh-muted">
                Output stays documented and reviewable.
              </p>
            </article>

            <article className={panel}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-dh-steel-blue">
                Solum Integrations
              </p>
              <p className="mt-3 text-sm text-dh-muted">
                Integration of Solum into research and monitoring workflows
                where evidence clarity matters.
              </p>
              <p className="mt-4 text-sm text-dh-muted">
                Assists remain assistive. Judgment remains human. Boundaries
                stay explicit.
              </p>
            </article>

            <article className={panel}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-dh-steel-blue">
                OpsToys Rollouts
              </p>
              <p className="mt-3 text-sm text-dh-muted">
                Custos is delivered through scoped sprints with declared entry
                and exit boundaries. criteria.
              </p>

              <p className="mt-4 text-sm text-dh-muted">
                Each rollout ends with:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-dh-muted">
                <li>Working artifacts</li>
                <li>Clear usage guidance</li>
                <li>Explicit limitations</li>
              </ul>
            </article>
          </div>
        </section>

        {/* 4) Scope Edges (In / Out) */}
        <section className={panel}>
          <SectionTitle>Scope edges</SectionTitle>

          <div className="mt-3 grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-dh-text">Included</p>
              <ul className="list-disc space-y-2 pl-5 text-sm text-dh-muted">
                <li>Defined deliverables aligned to the selected deployment</li>
                <li>Documentation that preserves context and boundaries</li>
                <li>Review cadence setup where relevant to the work</li>
                <li>Artifacts that remain readable over time</li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-dh-text">Not included</p>
              <ul className="list-disc space-y-2 pl-5 text-sm text-dh-muted">
                <li>Open-ended “do everything” advisory arrangements</li>
                <li>Implied promises or fixed timelines</li>
                <li>Scope expansion without a separate agreement</li>
                <li>Unbounded work where boundaries cannot be written down</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 5) How Engagements Run */}
        <section className={panel}>
          <SectionTitle>How engagements run</SectionTitle>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-dh-muted">
            Work stays small enough to remain reviewable and durable.
          </p>

          <div className="mt-4 rounded-2xl border border-dh-border bg-white/5 p-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-dh-muted/80">
              <span className="rounded-full border border-dh-border px-3 py-1">
                Decision
              </span>
              <span className="text-dh-muted/70">→</span>
              <span className="rounded-full border border-dh-border px-3 py-1">
                Execution
              </span>
              <span className="text-dh-muted/70">→</span>
              <span className="rounded-full border border-dh-border px-3 py-1">
                Review
              </span>
              <span className="text-dh-muted/70">→</span>
              <span className="rounded-full border border-dh-border px-3 py-1">
                Learning
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/gov" className={quietLink}>
              Governance surfaces
            </Link>
            <Link href="/radixos/decisions" className={quietLink}>
              Decision log
            </Link>
          </div>
        </section>

        {/* 6) Where the Work Lives */}
        <section className={panel}>
          <SectionTitle>Where the work lives</SectionTitle>

          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            <div className="space-y-1">
              <Link href="/apps" className={quietLink}>
                Systems map
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                The operating surfaces and boundaries.
              </p>
            </div>

            <div className="space-y-1">
              <Link href="/operator-notes" className={quietLink}>
                Operator Notes
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                Published learning, read-only.
              </p>
            </div>

            <div className="space-y-1">
              <Link href="/radixos/decisions" className={quietLink}>
                Decision records
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                Traceability surfaces and exports.
              </p>
            </div>
          </div>
        </section>

        {/* 7) Context Footer */}
        <section className="flex flex-col gap-4 border-t border-dh-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-3">
            <Link href="/company" className={quietLink}>
              Company
            </Link>
            <Link href="/apps" className={quietLink}>
              Systems
            </Link>
            <Link href="/gov" className={quietLink}>
              Governance
            </Link>
            <Link href="/radixos" className={quietLink}>
              RadixOS
            </Link>
          </div>

          <Link href="/contact" className={neutralCta}>
            Contact →
          </Link>
        </section>
      </div>
    </main>
  );
}
