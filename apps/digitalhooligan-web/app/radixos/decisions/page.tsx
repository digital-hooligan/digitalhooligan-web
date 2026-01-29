import Link from "next/link";

type DecisionStatus = "Active" | "Superseded" | "Archived";

type DecisionIndexItem = {
  id: string;
  title: string;
  owner: string;
  createdDate: string; // ISO-ish for display
  status: DecisionStatus;
  reviewCadence?: string;
  placeholder?: boolean;
};

const containerClass =
  "mx-auto w-full max-w-[760px] px-[20px] py-[24px] text-[15px] leading-6 text-neutral-100";

const titleClass = "text-[26px] leading-8 font-semibold tracking-tight";
const h2Class = "text-[16px] leading-6 font-semibold text-neutral-200";
const h3Class = "text-[14px] leading-5 font-semibold text-neutral-200";

const pClass = "mt-[10px] text-neutral-200/90";
const metaClass = "mt-[14px] text-[13px] leading-5 text-neutral-400";

const linkClass =
  "text-neutral-100 underline underline-offset-4 decoration-neutral-500/60 hover:decoration-neutral-200";

const panel =
  "mt-[14px] rounded-[14px] border border-neutral-800 bg-neutral-900/40 p-[14px]";
const sectionClass = "mt-[18px]";

const listClass =
  "mt-[10px] list-disc space-y-[6px] pl-[18px] text-neutral-200/90";

function TopNav() {
  return (
    <nav className="mb-[18px]">
      <div className="flex flex-wrap gap-x-[14px] gap-y-[6px] text-[13px] text-neutral-300">
        <Link className={linkClass} href="/radixos">
          RadixOS
        </Link>
        <Link className={linkClass} href="/radixos/decisions">
          Decisions
        </Link>
        <Link className={linkClass} href="/radixos/governance">
          Governance
        </Link>
        <Link className={linkClass} href="/radixos/architecture">
          Architecture
        </Link>
      </div>
    </nav>
  );
}

function Badge({ status }: { status: DecisionStatus }) {
  const base =
    "inline-flex items-center rounded-full border border-neutral-800 bg-neutral-950/30 px-3 py-1 text-[12px] uppercase tracking-[0.16em] text-neutral-300";
  return <span className={base}>{status}</span>;
}

function DecisionRow({ item }: { item: DecisionIndexItem }) {
  return (
    <li className="rounded-[14px] border border-neutral-800 bg-neutral-950/20 p-[14px]">
      <div className="flex flex-col gap-[10px]">
        <div className="flex flex-col gap-[6px] sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="text-[13px] text-neutral-400">
              <span className="text-neutral-300">ID:</span> {item.id}
              {item.placeholder ? (
                <span className="ml-2 text-neutral-500">(placeholder)</span>
              ) : null}
            </div>

            <div className="mt-[6px] text-[16px] leading-6 font-semibold text-neutral-100">
              <Link
                className={linkClass}
                href={`/radixos/decisions/${item.id}`}
              >
                {item.title}
              </Link>
            </div>

            <div className="mt-[6px] flex flex-wrap gap-x-[14px] gap-y-[6px] text-[13px] text-neutral-400">
              <span>
                <span className="text-neutral-300">Owner:</span> {item.owner}
              </span>
              <span>
                <span className="text-neutral-300">Created:</span>{" "}
                {item.createdDate}
              </span>
              {item.reviewCadence ? (
                <span>
                  <span className="text-neutral-300">Review cadence:</span>{" "}
                  {item.reviewCadence}
                </span>
              ) : (
                <span>
                  <span className="text-neutral-300">Review cadence:</span> none
                  declared
                </span>
              )}
            </div>
          </div>

          <div className="shrink-0">
            <Badge status={item.status} />
          </div>
        </div>

        <div className="text-[13px] text-neutral-500">
          Ledger view: record of judgment, context, and attribution.
        </div>
      </div>
    </li>
  );
}

const PLACEHOLDER_DECISIONS: DecisionIndexItem[] = [
  {
    id: "decision-0001",
    title: "Adopt RadixOS decision record format for this program",
    owner: "Owner (named in record)",
    createdDate: "2026-01-01",
    status: "Active",
    reviewCadence: "Quarterly",
    placeholder: true,
  },
  {
    id: "decision-0002",
    title: "Define scope boundary for execution artifacts vs decision records",
    owner: "Owner (named in record)",
    createdDate: "2026-01-08",
    status: "Active",
    reviewCadence: "Monthly",
    placeholder: true,
  },
  {
    id: "decision-0003",
    title: "Supersede earlier cadence assumptions after initial review",
    owner: "Owner (named in record)",
    createdDate: "2026-01-15",
    status: "Superseded",
    reviewCadence: "None declared",
    placeholder: true,
  },
];

export default function RadixOSDecisionsIndexPage() {
  return (
    <main className={containerClass}>
      <TopNav />

      {/* 1) Header / Orientation */}
      <header>
        <h1 className={titleClass}>Decisions</h1>
        <p className={pClass}>
          Authoritative records of explicit human judgment.
        </p>
      </header>

      {/* 2) Boundary block */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Boundaries</h2>
        <div className={panel}>
          <ul className={listClass}>
            <li>Read-only surface.</li>
            <li>Not advice.</li>
            <li>Not evaluation.</li>
            <li>Not outcome scoring.</li>
            <li>No implication of correctness.</li>
          </ul>
        </div>
      </section>

      {/* 3) What a Decision is */}
      <section className={sectionClass}>
        <h2 className={h2Class}>What a Decision is</h2>
        <div className={panel}>
          <p className="text-neutral-200/90">
            A Decision exists when a human explicitly authors it. It binds who
            decided what, when, under which constraints, with which assumptions,
            and with what declared review cadence.
          </p>
        </div>
      </section>

      {/* 4) What a Decision is not */}
      <section className={sectionClass}>
        <h2 className={h2Class}>What a Decision is not</h2>
        <div className={panel}>
          <ul className={listClass}>
            <li>Not a task tracker.</li>
            <li>Not a recommendation engine.</li>
            <li>Not an observation feed.</li>
            <li>Not an execution system.</li>
            <li>Not a performance report.</li>
          </ul>
        </div>
      </section>

      {/* 5) Decision Index (Primary Surface) */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Decision ledger</h2>
        <p className={pClass}>
          This index is a ledger of recorded Decisions. Entries shown here are
          placeholders until a public source is attached.
        </p>

        <div className={panel}>
          <h3 className={h3Class}>Latest</h3>
          <ul className="mt-[10px] space-y-[10px]">
            {PLACEHOLDER_DECISIONS.map((item) => (
              <DecisionRow key={item.id} item={item} />
            ))}
          </ul>

          <p className={metaClass}>
            Order: created date (newest first when a source is attached).
          </p>

          <p className={metaClass}>
            Absence of a Decision indicates absence of a recorded decision, not
            inaction or breakdown.
          </p>
        </div>
      </section>

      {/* 6) Review posture */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Review posture</h2>
        <div className={panel}>
          <ul className={listClass}>
            <li>Review cadence is declared in the record.</li>
            <li>Review exists without collapsing into scoring.</li>
            <li>Learning can be captured without rewriting the decision.</li>
          </ul>
        </div>
      </section>

      {/* 7) Failure modes resisted (neutral phrasing) */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Drift this surface resists</h2>
        <div className={panel}>
          <ul className={listClass}>
            <li>Hindsight rewriting.</li>
            <li>Authority drift (ownership becomes ambiguous).</li>
            <li>Silent ownership.</li>
            <li>Outcome laundering through narrative.</li>
          </ul>
        </div>

        <p className={metaClass}>context ≠ decide ≠ observe ≠ execute</p>
      </section>

      {/* 8) Context footer */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Context</h2>
        <div className="mt-[10px] flex flex-wrap gap-x-[14px] gap-y-[6px] text-[13px] text-neutral-300">
          <Link className={linkClass} href="/radixos">
            RadixOS index
          </Link>
          <Link className={linkClass} href="/radixos/architecture">
            Architecture
          </Link>
          <Link className={linkClass} href="/radixos/governance">
            Governance
          </Link>
          <Link className={linkClass} href="/gov">
            Gov
          </Link>
          <Link className={linkClass} href="/operator-notes">
            Operator Notes
          </Link>
        </div>
      </section>
    </main>
  );
}
