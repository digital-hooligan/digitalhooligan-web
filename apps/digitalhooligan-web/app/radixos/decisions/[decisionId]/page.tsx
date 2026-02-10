import Link from "next/link";

type PageProps = {
  params: Promise<{ decisionId: string }>;
};

const containerClass =
  "mx-auto w-full max-w-[760px] px-[20px] py-[24px] text-[15px] leading-6 text-neutral-100";

const titleClass = "text-[26px] leading-8 font-semibold tracking-tight";
const h2Class = "text-[16px] leading-6 font-semibold text-neutral-200";

const pClass = "mt-[10px] text-neutral-200/90";
const metaClass = "mt-[14px] text-[13px] leading-5 text-neutral-400";

const linkClass =
  "text-neutral-100 underline underline-offset-4 decoration-neutral-500/60 hover:decoration-neutral-200";

const panel =
  "mt-[14px] rounded-[14px] border border-neutral-800 bg-neutral-900/40 p-[14px]";
const sectionClass = "mt-[18px]";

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

export default async function RadixOSDecisionDetailPage({ params }: PageProps) {
  const { decisionId } = await params;

  return (
    <main className={containerClass}>
      <TopNav />

      <header>
        <h1 className={titleClass}>Decision Record</h1>
        <div className={metaClass}>
          <span className="text-neutral-300">Decision ID:</span> {decisionId}
        </div>
        <p className={pClass}>
          This page displays a single immutable Decision. It reflects intent at
          the time of authorship, preserved without reinterpretation.
        </p>
      </header>

      <section className={sectionClass}>
        <h2 className={h2Class}>Boundary</h2>
        <div className={panel}>
          <ul className="list-disc space-y-[6px] pl-[18px] text-neutral-200/90">
            <li>Read-only surface.</li>
            <li>Not advice.</li>
            <li>No evaluation of outcomes.</li>
            <li>No implied authority.</li>
          </ul>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={h2Class}>Decision statement (intent)</h2>
        <div className={panel}>
          <p className="text-neutral-200/90">
            Placeholder content — attach a public source when ready.
          </p>
        </div>
      </section>

      <section className={sectionClass}>
        <h2 className={h2Class}>Constraints / assumptions</h2>
        <div className={panel}>
          <p className="text-neutral-200/90">
            Placeholder content — keep constraints explicit, scoped, and
            auditable.
          </p>
        </div>
      </section>
    </main>
  );
}
