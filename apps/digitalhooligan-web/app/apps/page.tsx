import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/nav/Breadcrumb";

export const metadata: Metadata = {
  title: "Systems Map — RadixOS, Solum, OpsToys",
  description:
    "A reference map of Digital Hooligan systems: what each is, what it governs, and the boundaries between them.",
  alternates: {
    canonical: "https://digitalhooligan.io/apps",
  },
  openGraph: {
    title: "Systems Map",
    description:
      "RadixOS for decisions. Solum for evidence and context. OpsToys for execution. Clear boundaries, no platform hype.",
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

          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Systems Map
          </h1>

          <p className="max-w-3xl text-sm text-dh-muted sm:text-base">
            A reference hub: what exists, what each surface governs, and the
            boundaries between them. This page is orientation, not a funnel.
          </p>
        </header>

        {/* 2) Boundary Block */}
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

        {/* 3) System Map (Tiered) */}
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
                Boundaries and enforcement surfaces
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
              aria-label="Open OpsToys"
            >
              <SectionTitle>OpsToys</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                Packaged operator kits for execution
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                Scoped rollouts designed to stay maintainable.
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

        {/* 4) Relationships (Lightweight) */}
        <section className={panel}>
          <SectionTitle>Relationships</SectionTitle>

          <div className="mt-3 space-y-2 text-sm text-dh-muted">
            <p>
              <span className="font-semibold text-dh-text">RadixOS</span>{" "}
              defines decision ownership and traceability.
            </p>
            <p>
              <span className="font-semibold text-dh-text">Governance</span>{" "}
              enforces boundaries and review rhythms.
            </p>
            <p>
              <span className="font-semibold text-dh-text">Solum</span>{" "}
              preserves evidence and context that decisions depend on.
            </p>
            <p>
              <span className="font-semibold text-dh-text">OpsToys</span>{" "}
              packages execution without changing the underlying constraints.
            </p>
          </div>
        </section>

        {/* 5) What Changes vs What Doesn’t */}
        <section className={panel}>
          <SectionTitle>What changes vs what doesn’t</SectionTitle>

          <div className="mt-3 grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-dh-text">
                Doesn’t change
              </p>
              <ul className="list-disc space-y-2 pl-5 text-sm text-dh-muted">
                <li>Decisions remain owned by humans.</li>
                <li>Context must remain legible over time.</li>
                <li>Constraints are explicit and reviewable.</li>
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

        {/* 6) How to Navigate */}
        <section className={panel}>
          <SectionTitle>How to navigate</SectionTitle>

          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            <div className="space-y-1">
              <Link href="/gov" className={quietLink}>
                If you’re here for boundaries
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                Read how constraints are defined and enforced.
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

        {/* 7) Context Footer + Entry Points */}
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
              href="/ops-toys"
              className={linkCard}
              aria-label="Open OpsToys"
            >
              <p className="text-sm font-semibold text-dh-text">OpsToys</p>
              <p className="mt-2 text-sm text-dh-muted">
                Packaged operator kits designed for scoped rollouts.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">See kits →</p>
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
