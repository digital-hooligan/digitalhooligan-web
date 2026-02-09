// apps/digitalhooligan-web/app/api/kpis/health/route.ts
import { NextResponse } from "next/server";
import { computeEnterpriseHealthScore } from "radix-core";
import { toIsoNow } from "@/lib/server/time/toIsoNow";

export const dynamic = "force-dynamic";

/**
 * KPI endpoint (deterministic):
 * Enterprise health derived from existing health SoT routes.
 *
 * SoT inputs:
 *  - GET /api/health/stack
 *  - GET /api/health/systems
 *
 * No PII.
 * No payload logging.
 */

type HealthStackResponse = {
  apps?: Array<{ status?: string }>;
};

type HealthSystemsResponse = {
  open?: number;
  critical?: number;
  systems?: Array<{ open?: number; critical?: number }>;
};

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function GET() {
  const [stack, systems] = await Promise.all([
    fetchJson<HealthStackResponse>("/api/health/stack"),
    fetchJson<HealthSystemsResponse>("/api/health/systems"),
  ]);

  const computedAt = toIsoNow();

  const enterpriseHealthScore = computeEnterpriseHealthScore({
    stack,
    systems,
    computedAt,
    source: "integration",
  });

  return NextResponse.json(
    {
      data: {
        enterpriseHealthScore,
        sources: {
          stack: { url: "/api/health/stack", ok: stack !== null },
          systems: { url: "/api/health/systems", ok: systems !== null },
        },
      },
      error: null,
      meta: {},
    },
    { status: 200, headers: { "Cache-Control": "no-store" } },
  );
}
