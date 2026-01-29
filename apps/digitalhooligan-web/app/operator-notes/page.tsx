import type { Metadata } from "next";
import OperatorNotesIndex from "./OperatorNotesIndex";
import { getOperatorNotesIndex } from "./operatorNotesIndexData";

export const metadata: Metadata = {
  title: "Operator Notes — Decisions, Observations, Lessons",
  description:
    "A read-only operational log: decisions, observations, and postmortems from real work.",
  alternates: { canonical: "https://digitalhooligan.io/operator-notes" },
  openGraph: {
    title: "Operator Notes",
    description:
      "Read-only notes on decisions, observations, and postmortems. No content marketing.",
    url: "https://digitalhooligan.io/operator-notes",
    siteName: "Digital Hooligan",
    type: "website",
  },
};

export default function OperatorNotesPage() {
  const items = getOperatorNotesIndex();

  return (
    <main className="min-h-screen bg-dh-carbon px-4 py-12 text-dh-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="space-y-3">
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Operator Notes
          </h1>
          <p className="max-w-3xl text-pretty text-dh-muted">
            Decisions, observations, lessons.
          </p>
        </header>

        <OperatorNotesIndex items={items} />
      </div>
    </main>
  );
}
