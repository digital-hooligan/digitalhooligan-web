import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/nav/Breadcrumb";

export const metadata: Metadata = {
  title: "About Digital Hooligan — Decision Infrastructure",
  description:
    "Digital Hooligan is a decision infrastructure company for operators. Philosophy, boundaries, and operating model.",
  alternates: { canonical: "https://digitalhooligan.io/company" },
  openGraph: {
    title: "About Digital Hooligan",
    description:
      "Built for operators who value judgment, ownership, and evidence over vibes.",
    url: "https://digitalhooligan.io/company",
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

function TwoColList({
  items,
}: {
  items: Array<{ title: string; body: string }>;
}) {
  return (
    <div className="mt-3 grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className="space-y-1">
          <p className="text-sm font-semibold text-dh-text">{item.title}</p>
          <p className="text-sm leading-relaxed text-dh-muted">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export default function CompanyPage() {
  return (
    <main className="min-h-screen bg-dh-carbon px-4 py-12 text-dh-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* 1) Header / Orientation */}
        <header className="space-y-3">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Company" }]}
          />

          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Why This Exists
          </h1>
          <p className="max-w-3xl text-pretty text-dh-muted">
            Decisions over dashboards.
          </p>
        </header>

        {/* 2) Core Premise (Manifest Block) */}
        <section className={panel}>
          <SectionTitle>Core premise</SectionTitle>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-dh-muted">
            Digital Hooligan exists to make responsibility visible.
          </p>

          <p className="mt-4 text-sm text-dh-muted">We believe:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-dh-muted">
            <li>Humans own decisions</li>
            <li>Systems aims to preserve context</li>
            <li>Accountability aims to survive hindsight</li>
          </ul>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-dh-muted">
            This company is built around those constraints.
          </p>
        </section>

        {/* 3) Non-Negotiables (Refusal List) */}
        <section className={panel}>
          <SectionTitle>Non-negotiables</SectionTitle>

          <TwoColList
            items={[
              {
                title: "Decisions stay owned",
                body: "Responsibility is not delegated to abstractions. Systems support judgment; they don&apos;t replace it.",
              },
              {
                title: "Context is preserved",
                body: "The record needs to survive time, personnel change, and hindsight without collapsing into slogans.",
              },
              {
                title: "Accountability survives hindsight",
                body: "What mattered at the time needs to remain legible later, even when outcomes are inconvenient.",
              },
              {
                title: "No dashboard theater",
                body: "Visibility is not the same as responsibility. Metrics can inform, but they don&apos;t absolve.",
              },
            ]}
          />
        </section>

        {/* 4) What We Optimize For */}
        <section className={panel}>
          <SectionTitle>What we optimize for</SectionTitle>

          <TwoColList
            items={[
              {
                title: "Legibility",
                body: "A new reader can understand what happened, why it happened, and what constraints were active.",
              },
              {
                title: "Durability",
                body: "The work aims to remain maintainable, explainable, and stable beyond the initial push.",
              },
              {
                title: "Evidence over vibes",
                body: "Claims are grounded in what can be shown, tracked, or reconstructed—without performance.",
              },
              {
                title: "Ownership",
                body: "The operating model aims to make it obvious who decided, who executed, and what changed.",
              },
            ]}
          />
        </section>

        {/* 5) How Work Becomes Real */}
        <section className={panel}>
          <SectionTitle>How work becomes real</SectionTitle>

          <div className="mt-3 space-y-3">
            <p className="max-w-3xl text-sm leading-relaxed text-dh-muted">
              The work is kept small enough to stay truthful, reviewable, and
              reversible.
            </p>

            <div className="rounded-2xl border border-dh-border bg-white/5 p-4">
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

            <p className="max-w-3xl text-sm leading-relaxed text-dh-muted">
              The enforcement mechanisms live in Governance and Systems—this
              page is the premise, not the handbook.
            </p>
          </div>
        </section>

        {/* 6) What This Company Is Not */}
        <section className={panel}>
          <SectionTitle>What this company is not</SectionTitle>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-dh-text">
                Not a content engine
              </p>
              <p className="text-sm leading-relaxed text-dh-muted">
                Writing exists to preserve operational truth, not to manufacture
                attention.
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-semibold text-dh-text">
                Not an agency mill
              </p>
              <p className="text-sm leading-relaxed text-dh-muted">
                Work stays scoped to what can be owned, reviewed, and
                maintained.
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-semibold text-dh-text">
                Not “vibes-first”
              </p>
              <p className="text-sm leading-relaxed text-dh-muted">
                Judgment, ownership, and evidence outrank aesthetics and hype.
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-semibold text-dh-text">
                Not dashboards as a substitute
              </p>
              <p className="text-sm leading-relaxed text-dh-muted">
                Visibility is useful, but it does not replace responsibility.
              </p>
            </div>
          </div>
        </section>

        {/* 7) Context Links (Quiet Footer) */}
        <section className="rounded-2xl border border-dh-border bg-dh-panel p-5">
          <SectionTitle>Context</SectionTitle>

          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            <div className="space-y-1">
              <Link href="/gov" className={quietLink}>
                Governance
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                Where constraints are upheld and reviewed.
              </p>
            </div>

            <div className="space-y-1">
              <Link href="/systems" className={quietLink}>
                Systems
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                The internal structures that keep work legible.
              </p>
            </div>

            <div className="space-y-1">
              <Link href="/services" className={quietLink}>
                Services
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                How execution is packaged without changing the premise.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
