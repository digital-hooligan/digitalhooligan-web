import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/nav/Breadcrumb";

export const metadata: Metadata = {
  title: "Governance — Boundaries, Cadence, Review · Digital Hooligan",
  description:
    "Governance surfaces that keep boundaries explicit: ownership, review cadence, scope control, and decision traceability.",
  alternates: { canonical: "https://digitalhooligan.io/gov" },
  openGraph: {
    title: "Governance",
    description:
      "Boundaries and review rhythms: ownership, scope edges, and decision traceability that survives hindsight.",
    url: "https://digitalhooligan.io/gov",
    siteName: "Digital Hooligan",
    type: "website",
  },
};

const panel = "rounded-2xl border border-dh-border bg-dh-panel p-5";
const quietLink =
  "text-xs font-medium uppercase tracking-[0.16em] text-dh-muted/80 transition-colors hover:text-dh-steel-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-steel-blue/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dh-carbon";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/80">
      {children}
    </p>
  );
}

export default function GovernancePage() {
  return (
    <main className="min-h-screen bg-dh-carbon px-4 py-12 text-dh-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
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
            The boundary layer: ownership, scope edges, review cadence, and
            decision traceability. Not bureaucracy — survivability.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/radixos" className={quietLink}>
              RadixOS
            </Link>
            <Link href="/apps" className={quietLink}>
              Systems map
            </Link>
            <Link href="/services" className={quietLink}>
              Services
            </Link>
          </div>
        </header>

        <section className={panel}>
          <SectionTitle>What governance does here</SectionTitle>
          <div className="mt-3 grid gap-6 sm:grid-cols-2">
            <ul className="list-disc space-y-2 pl-5 text-sm text-dh-muted">
              <li>Defines ownership (who can decide, who needs to review).</li>
              <li>
                Makes scope edges explicit (in / out, plus change control).
              </li>
              <li>Sets review cadence so decisions are revisitable.</li>
            </ul>
            <ul className="list-disc space-y-2 pl-5 text-sm text-dh-muted">
              <li>Preserves context so results can be audited honestly.</li>
              <li>Separates evidence from decisions (assist ≠ authority).</li>
              <li>Keeps “system boundaries” real, not vibes-based.</li>
            </ul>
          </div>
        </section>

        <section className={panel}>
          <SectionTitle>Core surfaces</SectionTitle>
          <div className="mt-3 grid gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-dh-text">Ownership</p>
              <p className="text-sm text-dh-muted">
                Clear responsibility: a named owner, named reviewers, and an
                explicit decision record.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-dh-text">Cadence</p>
              <p className="text-sm text-dh-muted">
                Review rhythms that match the risk. High-risk decisions get
                tighter loops.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-dh-text">
                Scope control
              </p>
              <p className="text-sm text-dh-muted">
                Boundary-first delivery: what’s included, what’s excluded, and
                how changes get confirmed.
              </p>
            </div>
          </div>
        </section>

        <section className={panel}>
          <SectionTitle>How it connects</SectionTitle>
          <div className="mt-3 space-y-2 text-sm text-dh-muted">
            <p>
              <span className="font-semibold text-dh-text">RadixOS</span> is the
              spine for decision objects, traceability, and revisiting.
            </p>
            <p>
              <span className="font-semibold text-dh-text">Services</span>{" "}
              deliver scoped work that produces reviewable artifacts.
            </p>
            <p>
              <span className="font-semibold text-dh-text">Solum</span>{" "}
              preserves evidence and context that decisions depend on.
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-4 border-t border-dh-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-3">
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

          <Link href="/contact" className={quietLink}>
            Contact →
          </Link>
        </section>
      </div>
    </main>
  );
}
