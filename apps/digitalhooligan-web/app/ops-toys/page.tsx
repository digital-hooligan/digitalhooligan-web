import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Custos — Execution & Workflow Layer (No Authority)",
  description:
    "Custos is the execution & workflow layer within Scientia; it has no authority. Invariant Execution Kits are studio-delivered artifacts built using Custos internally.",
  alternates: { canonical: "https://digitalhooligan.io/ops-toys" },
  openGraph: {
    title: "Custos (Internal Layer)",
    description:
      "Custos is the execution & workflow layer within Scientia; it has no authority. Studio-delivered execution kits live under Services.",
    url: "https://digitalhooligan.io/ops-toys",
    siteName: "Digital Hooligan",
    type: "website",
  },
};

const panel = "rounded-2xl border border-dh-border bg-dh-panel p-5";

const neutralCta =
  "inline-flex items-center justify-center rounded-full border border-dh-border bg-transparent px-5 py-2.5 text-sm font-semibold text-dh-text transition hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-steel-blue/40";

export default function CustosPage() {
  return (
    <main className="min-h-screen bg-dh-carbon px-4 py-12 text-dh-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="space-y-3">
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Custos
          </h1>

          <p className="max-w-3xl text-pretty text-dh-muted">
            <span className="font-semibold text-dh-text">
              Custos — Execution & workflow layer (no authority).
            </span>
            <br />
            Custos is the execution & workflow layer within Scientia; it has no
            authority.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          <article className={panel}>
            <h2 className="text-lg font-semibold text-dh-text">
              What Custos Represents
            </h2>

            <p className="mt-3 text-sm text-dh-muted">
              Custos exists to structure execution as a workflow surface without
              collapsing decision authority or evidence boundaries.
            </p>

            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-dh-muted">
              <li>Execution structure (workflow, handoffs, cadence)</li>
              <li>Scope boundaries that stay written down</li>
              <li>Review surfaces that remain honest</li>
            </ul>

            <p className="mt-3 text-sm text-dh-muted">
              It is an internal layer, not a product surface.
            </p>
          </article>

          <article className={panel}>
            <h2 className="text-lg font-semibold text-dh-text">
              What Custos Explicitly Cannot Perform
            </h2>

            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-dh-muted">
              <li>Custos doesn&apos;t define strategy.</li>
              <li>It doesn&apos;t replace judgment.</li>
              <li>It doesn&apos;t function as a system of record.</li>
              <li>It doesn&apos;t create authority where none exists.</li>
            </ul>
          </article>
        </section>

        <section className={panel}>
          <h2 className="text-lg font-semibold text-dh-text">
            Invariant Execution Kits (Custos-powered)
          </h2>

          <p className="mt-3 text-sm text-dh-muted">
            Invariant Execution Kits are studio-delivered artifacts built on
            Custos (internally).
          </p>

          <p className="mt-3 text-sm text-dh-muted">
            These kits package workflows, templates, and handoff structures as
            concrete deliverables.
          </p>

          <div className="mt-4">
            <Link href="/services" className={neutralCta}>
              View Invariant Execution Kits →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
