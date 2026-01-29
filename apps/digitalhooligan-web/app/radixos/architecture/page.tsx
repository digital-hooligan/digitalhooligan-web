import Link from "next/link";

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

function SmallLinks() {
  return (
    <div className="mt-[10px] flex flex-wrap gap-x-[14px] gap-y-[6px] text-[13px] text-neutral-300">
      <Link className={linkClass} href="/radixos">
        RadixOS index
      </Link>
      <Link className={linkClass} href="/radixos/decisions">
        Decision log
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
  );
}

export default function RadixOSArchitecturePage() {
  return (
    <main className={containerClass}>
      <TopNav />

      {/* Header / Orientation */}
      <header>
        <h1 className={titleClass}>Architecture</h1>
        <p className={pClass}>
          RadixOS is a governance layer. It records explicit human judgment
          without collapsing boundaries between context, decision, observation,
          and execution.
        </p>
      </header>

      {/* Boundaries */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Boundaries</h2>
        <div className={panel}>
          <p className="text-neutral-200/90">
            This page describes system shape and separation lines. It is not a
            runtime document, a compliance claim, or an execution guide.
          </p>
        </div>
      </section>

      {/* System shape */}
      <section className={sectionClass}>
        <h2 className={h2Class}>System shape</h2>

        <div className={panel}>
          <h3 className={h3Class}>Core objects</h3>
          <ul className={listClass}>
            <li>
              <span className="text-neutral-100">Decision</span> — a
              human-authored record of judgment with ownership, constraints,
              assumptions, and review cadence.
            </li>
            <li>
              <span className="text-neutral-100">WorkItem</span> — a unit of
              execution tied to scope and ownership.
            </li>
            <li>
              <span className="text-neutral-100">Incident</span> — a record of
              failure modes and response, kept for durable learning.
            </li>
            <li>
              <span className="text-neutral-100">HealthCheck</span> — a
              recurring integrity snapshot: what’s stable, what’s drifting, what
              needs attention.
            </li>
            <li>
              <span className="text-neutral-100">Cadence</span> — the review
              rhythm that keeps learning consistent across time and turnover.
            </li>
          </ul>
        </div>

        <div className={panel}>
          <h3 className={h3Class}>Visible surfaces</h3>
          <ul className={listClass}>
            <li>
              <Link className={linkClass} href="/radixos/decisions">
                Decisions
              </Link>{" "}
              — the decision record surface.
            </li>
            <li>
              <Link className={linkClass} href="/radixos/governance">
                Governance
              </Link>{" "}
              — review structure and traceability posture.
            </li>
            <li>
              <Link className={linkClass} href="/radixos/architecture">
                Architecture
              </Link>{" "}
              — boundaries and system shape.
            </li>
          </ul>
        </div>
      </section>

      {/* Separation lines */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Separation lines</h2>
        <p className={pClass}>
          RadixOS keeps roles separate so accountability stays legible.
        </p>

        <div className={panel}>
          <ul className={listClass}>
            <li>Judgment ≠ execution</li>
            <li>Record ≠ evaluation</li>
            <li>Context ≠ authority</li>
            <li>Observation ≠ action</li>
          </ul>
        </div>

        <p className={metaClass}>context ≠ decide ≠ observe ≠ execute</p>
      </section>

      {/* Data posture */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Data posture</h2>

        <div className={panel}>
          <h3 className={h3Class}>Recorded</h3>
          <ul className={listClass}>
            <li>Ownership (who authored the decision)</li>
            <li>Constraints (time, resources, irreversibility)</li>
            <li>Assumptions and confidence bounds</li>
            <li>Attribution and timestamps</li>
            <li>Declared review cadence</li>
          </ul>
        </div>

        <div className={panel}>
          <h3 className={h3Class}>Outside the spine</h3>
          <ul className={listClass}>
            <li>External observation feeds</li>
            <li>Action guidance and execution triggers</li>
            <li>Outcome scoring and correctness grades</li>
            <li>Automation that collapses authority into the system</li>
          </ul>
        </div>
      </section>

      {/* Failure modes */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Failure modes this design avoids</h2>

        <div className={panel}>
          <ul className={listClass}>
            <li>Post-hoc rationalization drift</li>
            <li>Authority collapse (system becomes the decider)</li>
            <li>Accountability blur (ownership becomes ambiguous)</li>
            <li>
              Execution sprawl (governance surface turns into a control plane)
            </li>
          </ul>
        </div>
      </section>

      {/* Context */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Context</h2>
        <p className={pClass}>Operational surfaces:</p>
        <SmallLinks />
      </section>
    </main>
  );
}
