// apps/digitalhooligan-web/app/radixos/governance/page.tsx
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

const kpiGrid = "mt-[12px] grid gap-[12px] sm:grid-cols-2";
const kpiCard =
  "rounded-[14px] border border-neutral-800 bg-neutral-950/30 p-[14px]";
const badgeBase =
  "inline-flex items-center rounded-full border border-neutral-800 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]";
const badgeOk = `${badgeBase} text-emerald-200/90`;
const badgeWarn = `${badgeBase} text-neutral-200/80`;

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
      <Link className={linkClass} href="/radixos/architecture">
        Architecture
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

function Badge({ kind }: { kind: "ok" | "warn" }) {
  if (kind === "ok") return <span className={badgeOk}>OK</span>;
  return <span className={badgeWarn}>Needs build</span>;
}

export default function RadixOSGovernancePage() {
  return (
    <main className={containerClass}>
      <TopNav />

      <header>
        <h1 className={titleClass}>Governance</h1>
        <p className={pClass}>
          RadixOS binds explicit human judgment into a durable record.
          Governance emerges from authored decisions, not inferred alignment or
          retroactive narratives.
        </p>
      </header>

      {/* KPI Panels */}
      <section className={sectionClass}>
        <h2 className={h2Class}>KPI panels</h2>
        <p className={pClass}>
          Deterministic posture: unknown is explicit, not implied failure.
        </p>

        <div className={kpiGrid}>
          <div className={kpiCard}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-[14px] font-semibold text-neutral-100">
                Decision coverage ratio
              </p>
              <Badge kind="warn" />
            </div>
            <p className="mt-[8px] text-[13px] text-neutral-200/85">
              Needs WorkItem↔Decision governance linkage + explicit “Active”
              semantics. Until then: unknown.
            </p>
            <p className="mt-[10px] text-[12px] uppercase tracking-[0.16em] text-neutral-400">
              SoT: typed WorkItem status + primary decision link (not yet wired)
            </p>
          </div>

          <div className={kpiCard}>
            <div className="flex items-center justify-between gap-3">
              <p className="text-[14px] font-semibold text-neutral-100">
                Evidence completeness (at review time)
              </p>
              <Badge kind="ok" />
            </div>
            <p className="mt-[8px] text-[13px] text-neutral-200/85">
              Uses review-time snapshot only (no retroactive evidence counting).
            </p>
            <div className="mt-[10px] flex flex-wrap gap-x-[14px] gap-y-[6px] text-[13px] text-neutral-300">
              <Link className={linkClass} href="/api/decision-reviews/snapshot">
                Snapshot endpoint →
              </Link>
              <Link className={linkClass} href="/radixos/decisions">
                Decision log →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Boundary block */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Boundaries</h2>
        <div className={panel}>
          <ul className={listClass}>
            <li>Not legal advice.</li>
            <li>Not a compliance claim.</li>
            <li>Not execution management.</li>
            <li>
              A description of governance posture: artifacts, review surfaces,
              and traceability.
            </li>
          </ul>
        </div>
      </section>

      {/* Governance artifacts */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Governance artifacts</h2>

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
              <Link className={linkClass} href="/radixos/architecture">
                Architecture
              </Link>{" "}
              — boundaries and system shape.
            </li>
            <li>
              <Link className={linkClass} href="/gov">
                Gov
              </Link>{" "}
              — governance surfaces at the company level.
            </li>
          </ul>
        </div>

        <div className={panel}>
          <h3 className={h3Class}>Principle set</h3>
          <ul className={listClass}>
            <li>Authority is declared, not inferred.</li>
            <li>Ownership stays explicit and singular.</li>
            <li>Constraints are declared, not applied.</li>
            <li>History stays immutable.</li>
            <li>Review cadence is an explicit choice.</li>
            <li>
              Silence and absence are explicit states, not implied failure.
            </li>
          </ul>
        </div>
      </section>

      {/* Review loop */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Review loop</h2>
        <p className={pClass}>
          Review stays tied to the decision record and its declared cadence.
        </p>

        <div className={panel}>
          <div className="flex flex-wrap items-center gap-[8px] text-[12px] uppercase tracking-[0.16em] text-neutral-300">
            <span className="rounded-full border border-neutral-800 bg-neutral-950/30 px-3 py-1">
              Decision
            </span>
            <span className="text-neutral-500">→</span>
            <span className="rounded-full border border-neutral-800 bg-neutral-950/30 px-3 py-1">
              Execution
            </span>
            <span className="text-neutral-500">→</span>
            <span className="rounded-full border border-neutral-800 bg-neutral-950/30 px-3 py-1">
              Review
            </span>
            <span className="text-neutral-500">→</span>
            <span className="rounded-full border border-neutral-800 bg-neutral-950/30 px-3 py-1">
              Learning
            </span>
          </div>
        </div>

        <p className={metaClass}>context ≠ decide ≠ observe ≠ execute</p>
      </section>

      {/* What gets reviewed */}
      <section className={sectionClass}>
        <h2 className={h2Class}>What gets reviewed</h2>

        <div className={panel}>
          <h3 className={h3Class}>In scope</h3>
          <ul className={listClass}>
            <li>Ownership and attribution</li>
            <li>Constraints and assumptions</li>
            <li>Declared review cadence</li>
            <li>What changed since the decision was recorded</li>
          </ul>
        </div>

        <div className={panel}>
          <h3 className={h3Class}>Outside scope</h3>
          <ul className={listClass}>
            <li>Outcome grading as “correct” or “incorrect”</li>
            <li>Automated conflict resolution</li>
            <li>Authority delegated to the system</li>
            <li>Performance claims derived from the record itself</li>
          </ul>
        </div>
      </section>

      {/* Failure modes */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Failure modes this posture resists</h2>

        <div className={panel}>
          <ul className={listClass}>
            <li>Post-hoc narrative drift</li>
            <li>Authority collapse (system becomes the decider)</li>
            <li>Accountability blur (ownership becomes ambiguous)</li>
            <li>Review collapse under turnover</li>
          </ul>
        </div>
      </section>

      {/* Context */}
      <section className={sectionClass}>
        <h2 className={h2Class}>Context</h2>
        <p className={pClass}>Related surfaces:</p>
        <SmallLinks />
      </section>
    </main>
  );
}
