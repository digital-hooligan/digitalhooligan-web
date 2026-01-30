import type { DecisionState } from "../decisionState";

export const mockDecisions: DecisionState[] = [
  {
    id: "dec-001",
    title: "Decision state layer: initial implementation",
    status: "in-review",
    rationale:
      "Baseline workflow wiring for review, logging, and UI rendering.",
    blockers: [],
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "dec-002",
    title: "CEO dashboard KPIs: expand coverage",
    status: "draft",
    rationale: "Pending a short list of near-term metrics and data sources.",
    blockers: ["Finalize KPI list", "Confirm data sources"],
    lastUpdated: new Date().toISOString(),
  },
];
