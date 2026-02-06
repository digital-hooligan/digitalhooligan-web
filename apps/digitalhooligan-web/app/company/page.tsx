import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/nav/Breadcrumb";

export const metadata: Metadata = {
  title: "Company — Digital Hooligan LLC",
  description:
    "This page describes the legal entity only. Studio activities are conducted under Invariant.",
  alternates: { canonical: "https://digitalhooligan.io/company" },
  openGraph: {
    title: "Company — Digital Hooligan LLC",
    description:
      "This page describes the legal entity only. Studio activities are conducted under Invariant.",
    url: "https://digitalhooligan.io/company",
    siteName: "Digital Hooligan LLC",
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

          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dh-muted/80">
            [ Layer: Company ]
          </p>

          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Company
          </h1>

          <p className="max-w-3xl text-pretty text-dh-muted">
            <span className="font-semibold text-dh-text">
              This page describes the legal entity only. Studio activities are
              conducted under Invariant.
            </span>
          </p>

          <p className="max-w-3xl text-pretty text-dh-muted">
            Digital Hooligan LLC is the legal entity that operates the Invariant
            studio.
          </p>
        </header>

        {/* 2) Legal Entity Summary */}
        <section className={panel}>
          <SectionTitle>Legal entity</SectionTitle>

          <div className="mt-3 space-y-3">
            <p className="max-w-3xl text-sm leading-relaxed text-dh-muted">
              Digital Hooligan LLC is used for contracts, grants, banking,
              taxes, compliance, and government systems.
            </p>
            <p className="max-w-3xl text-sm leading-relaxed text-dh-muted">
              Public-facing consulting and execution services are delivered
              under the Invariant studio brand.
            </p>
          </div>
        </section>

        {/* 3) Operating Constraints (Company-level) */}
        <section className={panel}>
          <SectionTitle>Operating constraints</SectionTitle>

          <TwoColList
            items={[
              {
                title: "Clarity of boundaries",
                body: "The company (legal) is not the studio (brand), and neither is the internal system or platform.",
              },
              {
                title: "Truth over positioning",
                body: "We keep claims auditable and scoped. We do not imply outcomes, authority, or autonomy.",
              },
              {
                title: "Reviewability",
                body: "Work stays small enough to be reviewed, reversed, and explained.",
              },
              {
                title: "Durability",
                body: "Deliverables are designed to remain maintainable beyond initial delivery.",
              },
            ]}
          />
        </section>

        {/* 4) Context Links */}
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
              <Link href="/apps" className={quietLink}>
                Systems
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                Public documentation of spines, lenses, and boundaries.
              </p>
            </div>

            <div className="space-y-1">
              <Link href="/services" className={quietLink}>
                Services
              </Link>
              <p className="text-sm leading-relaxed text-dh-muted">
                Invariant studio execution packaged without changing the
                premise.
              </p>
            </div>
          </div>

          <p className="mt-5 text-xs text-dh-muted/80">
            Digital Hooligan LLC operates the Invariant studio. Systems and
            platforms are described elsewhere.
          </p>
        </section>
      </div>
    </main>
  );
}
