import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/nav/Breadcrumb";

export const metadata: Metadata = {
  title: "Systems Map — Scientia, Scientia.io, RadixOS, Solum, Custos",
  description:
    "A reference map of internal systems and boundaries: what each surface governs, and how Scientia and Scientia.io relate to engines and lenses.",
  alternates: {
    canonical: "https://digitalhooligan.io/apps",
  },
  openGraph: {
    title: "Systems Map",
    description:
      "A read-first map of systems and boundaries: Scientia doctrine → Scientia.io runtime → engines and lenses. No product catalog.",
    url: "https://digitalhooligan.io/apps",
    type: "website",
  },
};

const panel = "rounded-2xl border border-dh-border bg-dh-panel p-5";
const linkCard =
  "rounded-2xl border border-dh-border bg-dh-panel p-5 transition hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-steel-blue/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dh-carbon";

const quietLink =
  "text-xs font-medium uppercase tracking-[0.16em] text-dh-muted/80 transition-colors hover:text-dh-steel-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-steel-blue/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dh-carbon";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/80">
      {children}
    </p>
  );
}

function TierHeading({ label, detail }: { label: string; detail?: string }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
      <h2 className="text-lg font-semibold text-dh-text">{label}</h2>
      {detail ? <p className="text-sm text-dh-muted">{detail}</p> : null}
    </div>
  );
}

export default function AppsPage() {
  return (
    <main className="min-h-screen bg-dh-carbon px-4 py-12 text-dh-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* 1) Header / Orientation */}
        <header className="space-y-3">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Systems" }]}
          />

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Systems Map
            </h1>

            <span className="w-fit rounded-full border border-dh-border bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-dh-muted/80">
              Layer: System (Documentation)
            </span>
          </div>

          <p className="max-w-3xl text-sm text-dh-muted sm:text-base">
            A reference hub: what exists, what each surface governs, and the
            boundaries between them. This page is orientation, not a funnel.
          </p>
        </header>

        {/* 2) Parent Framing Block */}
        <section className={panel}>
          <SectionTitle>Parent framing</SectionTitle>

          <div className="mt-3 space-y-3 text-sm text-dh-muted">
            <p>
              <span className="font-semibold text-dh-text">Scientia</span> is
              the internal system doctrine that governs how truth, context,
              evidence, decisions, and execution are separated, composed, and
              audited. It is not a company, product, or platform—it is the
              epistemic and architectural frame.
            </p>

            <p>
              <span className="font-semibold text-dh-text">Scientia.io</span> is
              the runtime and interface layer that surfaces Scientia-aligned
              systems, engines, and lenses to humans. It does not own logic; it
              exposes systems without collapsing boundaries.
            </p>

            <div className="rounded-2xl border border-dh-border bg-white/5 p-4">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-dh-muted/80">
                Structure
              </p>
              <div className="mt-2 space-y-1 text-sm text-dh-muted">
                <p>
                  <span className="font-semibold text-dh-text">Scientia</span>{" "}
                  (system doctrine — internal)
                </p>
                <p className="text-dh-muted/70">→</p>
                <p>
                  <span className="font-semibold text-dh-text">
                    Scientia.io
                  </span>{" "}
                  (platform/runtime — interface layer)
                </p>
                <p className="text-dh-muted/70">→</p>
                <p>
                  <span className="font-semibold text-dh-text">
                    Engines / internal layers
                  </span>
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-dh-muted">
                  <li>
                    <span className="font-semibold text-dh-text">RadixOS</span>{" "}
                    — Decision &amp; Accountability
                  </li>
                  <li>
                    <span className="font-semibold text-dh-text">Solum</span> —
                    Evidence &amp; sources
                  </li>
                  <li>
                    <span className="font-semibold text-dh-text">Pondus</span> —
                    Context engine
                  </li>
                  <li>
                    <span className="font-semibold text-dh-text">Custos</span> —
                    Execution &amp; workflow (no authority)
                  </li>
                </ul>
                <p className="text-dh-muted/70">→</p>
                <p>
                  <span className="font-semibold text-dh-text">Lenses</span>{" "}
                  (Solum-powered; surfaced via Scientia.io)
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-dh-muted">
                  <li>DropSignal</li>
                  <li>HypeWatch</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 3) Boundary Block */}
        <section className={panel}>
          <SectionTitle>What this is</SectionTitle>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <ul className="space-y-2 text-sm text-dh-muted">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>
                  A map of systems and boundaries (read-first orientation).
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>
                  A way to understand which surfaces are foundational vs
                  situational.
                </span>
              </li>
            </ul>

            <ul className="space-y-2 text-sm text-dh-muted">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>Not a roadmap.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>Not a product catalog.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* 4) System Map (Tiered) */}
        <section className="space-y-6">
          <TierHeading
            label="Foundation systems"
            detail="The constraints and operating surfaces that define the work."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/radixos"
              className={linkCard}
              aria-label="Open RadixOS"
            >
              <SectionTitle>RadixOS</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                Decision operating system
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                Ownership, judgment, and a record that survives hindsight.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Open →</p>
            </Link>

            <Link href="/gov" className={linkCard} aria-label="Open Governance">
              <SectionTitle>Governance</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                Boundaries and review surfaces
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                Structure that keeps decisions reviewable and constraints real.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Open →</p>
            </Link>
          </div>

          <TierHeading
            label="Field systems"
            detail="Operational surfaces that run inside the constraints."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <article className={panel}>
              <SectionTitle>Solum</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                Evidence + context assist
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                A spine for preserving sources, context, and the “why” behind
                conclusions.
              </p>
            </article>

            <Link
              href="/ops-toys"
              className={linkCard}
              aria-label="Open Custos"
            >
              <SectionTitle>Custos</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                Execution &amp; workflow layer (no authority)
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                An internal execution layer that structures workflow and handoff
                without replacing judgment.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Open →</p>
            </Link>

            <article className={panel}>
              <SectionTitle>Pondus</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                Internal orchestration layer
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                Internal engine used to coordinate work and operations.
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                (Not publicly accessible)
              </p>
            </article>

            <article className={panel}>
              <SectionTitle>PennyWize</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                Legacy surface (deprecated)
              </p>
              <p className="mt-2 text-sm text-dh-muted">(Replaced by Solum)</p>
            </article>
          </div>
        </section>

        {/* 5) Relationships (Lightweight) */}
        <section className={panel}>
          <SectionTitle>Relationships</SectionTitle>

          <div className="mt-3 space-y-2 text-sm text-dh-muted">
            <p>
              <span className="font-semibold text-dh-text">RadixOS</span>{" "}
              defines decision ownership and traceability.
            </p>
            <p>
              <span className="font-semibold text-dh-text">Governance</span>{" "}
              keeps boundaries and review rhythms explicit.
            </p>
            <p>
              <span className="font-semibold text-dh-text">Solum</span>{" "}
              preserves evidence and context that decisions depend on.
            </p>
            <p>
              <span className="font-semibold text-dh-text">Custos</span>{" "}
              structures execution workflows without creating authority.
            </p>
          </div>
        </section>

        {/* 6) What Changes vs What Doesn’t */}
        <section className={panel}>
          <SectionTitle>What changes vs what doesn’t</SectionTitle>

          <div className="mt-3 grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-dh-text">
                Doesn’t change
              </p>
              <ul className="list-disc space-y-2 pl-5 text-sm text-dh-muted">
                <li>Decisions remain owned by humans.</li>
                <li>Context stays legible over time.</li>
                <li>Constraints stay explicit and reviewable.</li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-dh-text">Changes</p>
              <ul className="list-disc space-y-2 pl-5 text-sm text-dh-muted">
                <li>Which field surfaces are active for a given effort.</li>
                <li>What gets packaged vs kept internal.</li>
                <li>Which entry points are relevant for the current moment.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 7) How to Navigate */}
        <section className={panel}>
          <SectionTitle>How to navigate</SectionTitle>

          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            <div className="space-y-1">
              <Link href="/gov" className={quietLink}>
                If you’re here for boundaries
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                Read how constraints are defined and upheld.
              </p>
            </div>

            <div className="space-y-1">
              <Link href="/radixos" className={quietLink}>
                If you’re here for the spine
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                Start with decision ownership and traceability.
              </p>
            </div>

            <div className="space-y-1">
              <Link href="/services" className={quietLink}>
                If you’re here for execution
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                See how work is packaged without changing the premise.
              </p>
            </div>
          </div>
        </section>

        {/* 8) Context Footer + Entry Points */}
        <section className="space-y-4 border-t border-dh-border pt-6">
          <TierHeading
            label="Entry points"
            detail="Focused surfaces that sit inside the map."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/dropsignal"
              className={linkCard}
              aria-label="Open DropSignal"
            >
              <p className="text-sm font-semibold text-dh-text">DropSignal</p>
              <p className="mt-2 text-sm text-dh-muted">
                A Solum lens for product drops with evidence and sources.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Open lens →</p>
            </Link>

            <Link
              href="/hypewatch"
              className={linkCard}
              aria-label="Open HypeWatch"
            >
              <p className="text-sm font-semibold text-dh-text">HypeWatch</p>
              <p className="mt-2 text-sm text-dh-muted">
                Evidence-first trend observations without predictions.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Open lens →</p>
            </Link>

            <Link
              href="/services"
              className={linkCard}
              aria-label="View Invariant Execution Kits"
            >
              <p className="text-sm font-semibold text-dh-text">
                Invariant Execution Kits
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                Studio deliverables (Custos-powered) that package workflows,
                templates, and handoffs.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">View →</p>
            </Link>

            <Link
              href="/operator-notes"
              className={linkCard}
              aria-label="Open Operator Notes"
            >
              <p className="text-sm font-semibold text-dh-text">
                Operator Notes
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                Read-only operational logs: decisions, observations,
                postmortems.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Open →</p>
            </Link>
          </div>

          <div className="rounded-2xl border border-dh-border bg-dh-panel p-5">
            <SectionTitle>Context links</SectionTitle>
            <div className="mt-3 flex flex-wrap gap-3">
              <Link href="/company" className={quietLink}>
                Company
              </Link>
              <Link href="/gov" className={quietLink}>
                Governance
              </Link>
              <Link href="/radixos" className={quietLink}>
                RadixOS
              </Link>
              <Link href="/services" className={quietLink}>
                Services
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
