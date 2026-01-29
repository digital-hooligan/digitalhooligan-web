import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/nav/Breadcrumb";

export const metadata: Metadata = {
  title: "Governance & Decision Traceability",
  description:
    "Governance surfaces for auditable decisions, review cycles, and accountability. Structure, not certification.",
  alternates: { canonical: "https://digitalhooligan.io/gov" },
  openGraph: {
    title: "Governance & Traceability",
    description:
      "Decision governance surfaces. Auditable structure without compliance theater.",
    url: "https://digitalhooligan.io/gov",
    siteName: "Digital Hooligan",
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

export default function GovPage() {
  return (
    <main className="min-h-screen bg-dh-carbon px-4 py-12 text-dh-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* 1) Header / Orientation */}
        <header className="space-y-3">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Systems", href: "/apps" },
              { label: "Gov" },
            ]}
          />

          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Governance
          </h1>
          <p className="max-w-3xl text-pretty text-dh-muted">
            Boundaries, traceability, and review surfaces.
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
                  A set of constraints and review surfaces that keep decisions
                  legible over time.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>
                  A way to make ownership visible: who decided, what changed,
                  and why.
                </span>
              </li>
            </ul>

            <ul className="space-y-2 text-sm text-dh-muted">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>Not legal advice.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>Not a certification claim.</span>
              </li>
            </ul>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-dh-muted">
            <span className="font-semibold text-dh-text">
              “Government-ready” here describes design posture:
            </span>{" "}
            work shaped for audits, reviews, and traceability. It does not imply
            compliance with any specific framework unless explicitly contracted
            and verified.
          </p>

          <p className="mt-3 text-sm leading-relaxed text-dh-muted">
            Governance assumes humans own outcomes. No system decides for you.
            No indicator absolves responsibility.
          </p>
        </section>

        {/* 3) Governance Artifacts (Primary Map) */}
        <section className="space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="text-lg font-semibold text-dh-text">
              Governance surfaces
            </h2>
            <p className="text-sm text-dh-muted">
              Primary artifacts and where they live.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Link
              href="/radixos/decisions"
              className={linkCard}
              aria-label="Open Decision logs"
            >
              <SectionTitle>Decisions</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                Decision records and traceability
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                A durable record of ownership, context, and outcomes.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Open →</p>
            </Link>

            <Link
              href="/radixos/governance"
              className={linkCard}
              aria-label="Open RadixOS governance"
            >
              <SectionTitle>Reviews</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                Review rhythms and governance structure
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                How review cycles stay consistent across time and turnover.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Open →</p>
            </Link>

            <Link
              href="/operator-notes"
              className={linkCard}
              aria-label="Open Operator Notes"
            >
              <SectionTitle>Postmortems</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                Published operational learning
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                Read-only notes capturing outcomes, lessons, and decisions.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Open →</p>
            </Link>

            <Link
              href="/radixos/architecture"
              className={linkCard}
              aria-label="Open RadixOS architecture"
            >
              <SectionTitle>System boundaries</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                Architecture and constraints
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                The shape of the system and the lines it does not cross.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Open →</p>
            </Link>
          </div>
        </section>

        {/* 4) What Governance Protects */}
        <section className={panel}>
          <SectionTitle>What governance protects</SectionTitle>

          <div className="mt-3 grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-dh-text">Keeps intact</p>
              <ul className="list-disc space-y-2 pl-5 text-sm text-dh-muted">
                <li>Context (what mattered at the time)</li>
                <li>Ownership (who decided and who executed)</li>
                <li>Traceability (what changed, and when)</li>
                <li>Scope boundaries (what is in and out)</li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-dh-text">
                Prevents drift
              </p>
              <ul className="list-disc space-y-2 pl-5 text-sm text-dh-muted">
                <li>Decisions dissolving into “vibes”</li>
                <li>Accountability collapsing under hindsight</li>
                <li>Work expanding without an explicit decision</li>
                <li>Records becoming unreadable after turnover</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 5) How it runs (Light Process Strip) */}
        <section className={panel}>
          <SectionTitle>How it runs</SectionTitle>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-dh-muted">
            The governance loop stays small enough to remain reviewable and
            durable.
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

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-dh-muted">
            Details live in RadixOS and the decision log; this page is the map.
          </p>
        </section>

        {/* 6) Where the records live */}
        <section className={panel}>
          <SectionTitle>Where records live</SectionTitle>

          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <Link href="/radixos/decisions" className={quietLink}>
                Decision log
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                Canonical place for decision records and exports.
              </p>
            </div>

            <div className="space-y-1">
              <Link href="/operator-notes" className={quietLink}>
                Operator Notes
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                Published learning and postmortems, read-only.
              </p>
            </div>
          </div>
        </section>

        {/* 7) Context Footer */}
        <section className="rounded-2xl border border-dh-border bg-dh-panel p-5">
          <SectionTitle>Context</SectionTitle>

          <div className="mt-3 flex flex-wrap gap-3">
            <Link href="/company" className={quietLink}>
              Company
            </Link>
            <Link href="/apps" className={quietLink}>
              Systems
            </Link>
            <Link href="/radixos" className={quietLink}>
              RadixOS
            </Link>
            <Link href="/services" className={quietLink}>
              Services
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
