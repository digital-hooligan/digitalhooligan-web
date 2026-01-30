// apps/digitalhooligan-web/lib/decision/__fixtures__/mockDecisions.ts

import type { DecisionState } from "../decisionState";

/**
 * Local-only fixture data for UI/dev wiring.
 * Keep copy neutral: no claims, guarantees, or compliance language.
 */
export const mockDecisions: DecisionState[] = [
  {
    id: "dec-001",
    title: "Decision State Layer: initial implementation",
    status: "in-review",
    rationale:
      "Foundation work needed before higher-level recommendation logic.",
    blockers: [],
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "dec-002",
    title: "CEO Dashboard KPIs: expand coverage",
    status: "draft",
    rationale: "Clarify which metrics matter most in the near term.",
    blockers: ["Finalize KPI list", "Confirm data sources"],
    lastUpdated: new Date().toISOString(),
  },
];
