// apps/digitalhooligan-web/app/radixos/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/nav/Breadcrumb";
import { headers } from "next/headers";

export const metadata: Metadata = {
  title: "RadixOS — Decision & Accountability Spine",
  description:
    "RadixOS is a decision and accountability spine: explicit human judgment recorded as first-class objects with context and review rhythm.",
  alternates: { canonical: "https://digitalhooligan.io/radixos" },
  openGraph: {
    title: "RadixOS",
    description:
      "A decision and accountability spine: human judgment, recorded context, and durable traceability.",
    url: "https://digitalhooligan.io/radixos",
    siteName: "Digital Hooligan",
    type: "website",
  },
};

const panel = "rounded-2xl border border-dh-border bg-dh-panel p-5";
const linkCard =
  "rounded-2xl border border-dh-border bg-dh-panel p-5 transition hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-steel-blue/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dh-carbon";
const quietLink =
  "text-xs font-medium uppercase tracking-[0.16em] text-dh-muted/80 transition-colors hover:text-dh-steel-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-dh-steel-blue/60 focus-visible:ring-offset-2 focus-visible:ring-offset-dh-carbon";

const kpiCard =
  "rounded-2xl border border-dh-border bg-white/5 p-4 transition hover:bg-white/10";
const badgeBase =
  "inline-flex items-center rounded-full border border-dh-border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]";
const badgeOk = `${badgeBase} text-dh-steel-blue`;
const badgeWarn = `${badgeBase} text-dh-muted/90`;
const badgeGated = `${badgeBase} text-dh-muted/80`;

type KpiQuality = "ok" | "unknown" | "needs_instrumentation" | "gated";

type HealthKpiResponse = {
  data?: {
    enterpriseHealthScore?: {
      value: number | null;
      quality: KpiQuality;
      notes: string[];
      breakdown: {
        appsTotal: number | null;
        appsDownOrDegraded: number | null;
        openIncidents: number | null;
        criticalIncidents: number | null;
      };
    };
  };
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-dh-muted/80">
      {children}
    </p>
  );
}

function TopLinks() {
  return (
    <nav className="flex flex-wrap gap-3">
      <Link href="/radixos/decisions" className={quietLink}>
        Decisions
      </Link>
      <Link href="/radixos/governance" className={quietLink}>
        Governance
      </Link>
      <Link href="/radixos/architecture" className={quietLink}>
        Architecture
      </Link>
      <Link href="/radixos/incidents" className={quietLink}>
        Incidents (internal)
      </Link>
    </nav>
  );
}

function QualityBadge({ quality }: { quality: KpiQuality }) {
  if (quality === "ok") return <span className={badgeOk}>OK</span>;
  if (quality === "gated") return <span className={badgeGated}>Gated</span>;
  if (quality === "needs_instrumentation")
    return <span className={badgeWarn}>Needs instrumentation</span>;
  return <span className={badgeWarn}>Unknown</span>;
}

function getOriginFromHeaders(): string {
  const h = headers();
  const host = h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "http";
  if (!host) return "";
  return `${proto}://${host}`;
}

async function getHealthKpis(): Promise<HealthKpiResponse | null> {
  try {
    const origin = getOriginFromHeaders();
    const url = origin ? `${origin}/api/kpis/health` : "/api/kpis/health";
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as HealthKpiResponse;
  } catch {
    return null;
  }
}

export default async function RadixOSOverviewPage() {
  const healthKpis = await getHealthKpis();
  const enterprise = healthKpis?.data?.enterpriseHealthScore ?? null;

  return (
    <main className="min-h-screen bg-dh-carbon px-4 py-12 text-dh-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* 1) Header / Orientation */}
        <header className="space-y-3">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "RadixOS" }]}
          />

          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            RadixOS
          </h1>
          <p className="max-w-3xl text-pretty text-dh-muted">
            A decision and accountability spine: explicit human judgment
            recorded with context and traceability.
          </p>

          <TopLinks />
        </header>

        {/* KPI Panels (v1) */}
        <section className={panel}>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <div className="space-y-1">
              <SectionTitle>KPI panels (v1)</SectionTitle>
              <p className="text-sm text-dh-muted">
                Deterministic wiring only. Unknown states remain explicit.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/radixos/governance" className={quietLink}>
                Governance KPIs →
              </Link>
              <Link href="/radixos/incidents" className={quietLink}>
                Incident KPIs →
              </Link>
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {/* Decision governance KPIs (placeholders until SoT shape is confirmed) */}
            <div className={kpiCard}>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-dh-text">
                  Decision throughput (DOT)
                </p>
                <QualityBadge quality="unknown" />
              </div>
              <p className="mt-2 text-sm text-dh-muted">
                Needs deterministic outcome + verification linkage in decision
                entries. No inference from text.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <Link href="/radixos/decisions" className={quietLink}>
                  Decision log →
                </Link>
                <Link href="/radixos/governance" className={quietLink}>
                  Review posture →
                </Link>
              </div>
            </div>

            <div className={kpiCard}>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-dh-text">
                  Decision cycle time (median)
                </p>
                <QualityBadge quality="unknown" />
              </div>
              <p className="mt-2 text-sm text-dh-muted">
                Requires authoritative timestamps (ready → outcome) in SoT.
                Unknown if missing fields.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <Link href="/radixos/decisions" className={quietLink}>
                  Decision log →
                </Link>
              </div>
            </div>

            {/* Enterprise Health Score (wired) */}
            <div className={kpiCard}>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-dh-text">
                  Enterprise health score
                </p>
                <QualityBadge quality={enterprise?.quality ?? "unknown"} />
              </div>

              <div className="mt-3">
                {enterprise?.value === null || enterprise === null ? (
                  <p className="text-sm text-dh-muted">
                    Unknown (missing health signals).
                  </p>
                ) : (
                  <p className="text-2xl font-semibold tracking-tight">
                    {enterprise.value}
                    <span className="ml-2 text-sm font-medium text-dh-muted">
                      / 100
                    </span>
                  </p>
                )}
                <p className="mt-2 text-xs text-dh-muted/80">
                  Source: /api/health/stack + /api/health/systems
                </p>
              </div>

              <div className="mt-3 space-y-1 text-sm text-dh-muted">
                <p>
                  Apps:{" "}
                  <span className="text-dh-text">
                    {enterprise?.breakdown.appsTotal ?? "—"}
                  </span>{" "}
                  (down/degraded/unknown:{" "}
                  <span className="text-dh-text">
                    {enterprise?.breakdown.appsDownOrDegraded ?? "—"}
                  </span>
                  )
                </p>
                <p>
                  Incidents: open{" "}
                  <span className="text-dh-text">
                    {enterprise?.breakdown.openIncidents ?? "—"}
                  </span>
                  , critical{" "}
                  <span className="text-dh-text">
                    {enterprise?.breakdown.criticalIncidents ?? "—"}
                  </span>
                </p>
              </div>
            </div>

            {/* Incident KPI */}
            <div className={kpiCard}>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-dh-text">
                  Trust & legitimacy incidents
                </p>
                <QualityBadge quality="ok" />
              </div>
              <p className="mt-2 text-sm text-dh-muted">
                Counted via internal incidents handler. Counts only; no
                titles/bodies.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <Link href="/radixos/incidents" className={quietLink}>
                  Incidents harness →
                </Link>
              </div>
            </div>

            {/* Finance KPI gated */}
            <div className={kpiCard}>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-dh-text">
                  Revenue per decision
                </p>
                <QualityBadge quality="gated" />
              </div>
              <p className="mt-2 text-sm text-dh-muted">
                Gated pending cash receipts SoT + explicit attribution model.
                Must remain “associated with outcomes,” not causal.
              </p>
            </div>

            {/* Founder dependency KPI */}
            <div className={kpiCard}>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-dh-text">
                  Founder dependency index
                </p>
                <QualityBadge quality="needs_instrumentation" />
              </div>
              <p className="mt-2 text-sm text-dh-muted">
                Needs rubric v1 + versioned scoring from typed ownership fields.
                No names, no identity inference.
              </p>
            </div>
          </div>
        </section>

        {/* 2) Boundary Block */}
        <section className={panel}>
          <SectionTitle>Boundaries</SectionTitle>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <ul className="space-y-2 text-sm text-dh-muted">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>
                  Records explicit human judgment as first-class objects.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>Preserves context, attribution, and review rhythm.</span>
              </li>
            </ul>

            <ul className="space-y-2 text-sm text-dh-muted">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>Not a compliance claim.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-dh-muted/60" />
                <span>Not an execution engine or a decision-maker.</span>
              </li>
            </ul>
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-dh-muted">
            RadixOS sits above tools and execution, below judgment. It records
            decisions without validating them, preserves history without
            interpretation, and keeps boundaries explicit.
          </p>
        </section>

        {/* 3) Core Objects (Map) */}
        <section className={panel}>
          <SectionTitle>Core objects</SectionTitle>

          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-dh-text">Decision</p>
              <p className="text-sm leading-relaxed text-dh-muted">
                A human-authored record of judgment: ownership, constraints,
                assumptions, and review cadence.
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-semibold text-dh-text">WorkItem</p>
              <p className="text-sm leading-relaxed text-dh-muted">
                A unit of execution tied to scope and ownership, kept legible
                and reviewable.
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-semibold text-dh-text">Incident</p>
              <p className="text-sm leading-relaxed text-dh-muted">
                A record of failure modes and response, used to preserve
                learning without narrative drift.
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-semibold text-dh-text">HealthCheck</p>
              <p className="text-sm leading-relaxed text-dh-muted">
                A recurring integrity snapshot: what’s stable, what’s drifting,
                and what needs attention.
              </p>
            </div>

            <div className="space-y-1 sm:col-span-2">
              <p className="text-sm font-semibold text-dh-text">Cadence</p>
              <p className="text-sm leading-relaxed text-dh-muted">
                The rhythm that keeps review and learning consistent across time
                and turnover.
              </p>
            </div>
          </div>
        </section>

        {/* 4) Surfaces (Where to go) */}
        <section className="space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="text-lg font-semibold text-dh-text">Surfaces</h2>
            <p className="text-sm text-dh-muted">Where the spine is visible.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Link href="/radixos/architecture" className={linkCard}>
              <SectionTitle>Architecture</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                System shape and boundaries
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                The model, the lines it does not cross, and the posture it
                keeps.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Open →</p>
            </Link>

            <Link href="/radixos/decisions" className={linkCard}>
              <SectionTitle>Decisions</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                Decision records
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                A log of decisions with attribution, constraints, and review
                rhythm.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Open →</p>
            </Link>

            <Link href="/radixos/governance" className={linkCard}>
              <SectionTitle>Governance</SectionTitle>
              <p className="mt-3 text-sm font-semibold text-dh-text">
                Review structure
              </p>
              <p className="mt-2 text-sm text-dh-muted">
                How decisions stay reviewable and legible across time.
              </p>
              <p className="mt-3 text-sm text-dh-steel-blue">Open →</p>
            </Link>
          </div>
        </section>

        {/* 5) How it’s used */}
        <section className={panel}>
          <SectionTitle>How it’s used</SectionTitle>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-dh-muted">
            The spine connects judgment to execution without collapsing roles.
          </p>

          <div className="mt-4 rounded-2xl border border-dh-border bg-white/5 p-4">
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
        </section>

        {/* 6) Stable vs changes */}
        <section className={panel}>
          <SectionTitle>Stable vs changing</SectionTitle>

          <div className="mt-3 grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-dh-text">Stable</p>
              <ul className="list-disc space-y-2 pl-5 text-sm text-dh-muted">
                <li>Core objects and their intent</li>
                <li>Traceability posture (who decided, what changed, why)</li>
                <li>Boundaries between judgment and execution</li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-dh-text">Changing</p>
              <ul className="list-disc space-y-2 pl-5 text-sm text-dh-muted">
                <li>Templates and operational rituals</li>
                <li>Cadence specifics and review detail</li>
                <li>Implementations and integrations</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 7) Context Footer */}
        <section className="rounded-2xl border border-dh-border bg-dh-panel p-5">
          <SectionTitle>Context</SectionTitle>

          <div className="mt-3 flex flex-wrap gap-3">
            <Link href="/company" className={quietLink}>
              Company
            </Link>
            <Link href="/apps" className={quietLink}>
              Systems
            </Link>
            <Link href="/gov" className={quietLink}>
              Governance
            </Link>
            <Link href="/operator-notes" className={quietLink}>
              Operator Notes
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
