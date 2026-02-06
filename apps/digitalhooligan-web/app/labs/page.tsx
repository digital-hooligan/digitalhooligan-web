import type { Metadata } from "next";
import Breadcrumb from "@/components/nav/Breadcrumb";

export const metadata: Metadata = {
  title: "Labs — Invariant Studio Explorations",
  description:
    "Labs documents studio experiments and exploratory outputs produced by Invariant. Exploration only — not products.",
  alternates: { canonical: "https://digitalhooligan.io/labs" },
  openGraph: {
    title: "Labs — Invariant Studio Explorations",
    description:
      "Labs documents studio experiments and exploratory outputs produced by Invariant. Exploration only — not products.",
    url: "https://digitalhooligan.io/labs",
    siteName: "Invariant",
    type: "website",
  },
};

const panel = "rounded-2xl border border-dh-border bg-dh-panel p-5";

export default function LabsPage() {
  return (
    <main className="min-h-screen bg-dh-carbon px-4 py-12 text-dh-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="space-y-3">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Studio", href: "/services" },
              { label: "Labs" },
            ]}
          />

          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-dh-muted/80">
            [ Layer: Studio — Explorations ]
          </p>

          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Labs
          </h1>
          <p className="max-w-3xl text-pretty text-dh-muted">
            Labs documents studio experiments and exploratory outputs produced
            by Invariant.
          </p>
          <p className="max-w-3xl text-pretty text-dh-muted">
            Labs contains experiments and exploratory work from the Invariant
            studio. It does not describe internal systems or products.
          </p>
        </header>

        <section className={panel}>
          <h2 className="text-lg font-semibold text-dh-text">
            Exploration Only
          </h2>
          <p className="mt-3 text-sm text-dh-muted">
            Labs contains experiments, prototypes, and early ideas.
          </p>
          <p className="mt-3 text-sm text-dh-muted">There is no roadmap.</p>
          <p className="mt-3 text-sm text-dh-muted">There are no promises.</p>
          <p className="mt-3 text-sm text-dh-muted">
            Nothing here implies future availability.
          </p>
        </section>
      </div>
    </main>
  );
}
