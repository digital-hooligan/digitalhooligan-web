// apps/digitalhooligan-web/app/labs/experiments/page.tsx

import Link from "next/link";

export const dynamic = "force-static";

export default function LabsExperimentsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold">Labs: Experiments</h1>
        <p className="opacity-80">
          This surface is internal-only. The public site does not ship the app
          registry.
        </p>
      </header>

      <section className="space-y-3">
        <p className="text-sm opacity-80">
          If you’re looking for the internal registry/experiments listing, use
          Radix Cockpit.
        </p>

        <div className="flex items-center gap-3">
          <Link className="px-3 py-2 rounded-md border" href="/labs">
            Back to Labs
          </Link>
          <Link className="px-3 py-2 rounded-md border" href="/">
            Home
          </Link>
        </div>
      </section>
    </main>
  );
}
