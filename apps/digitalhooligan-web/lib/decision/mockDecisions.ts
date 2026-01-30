import type { DecisionState } from "./decisionState";

export const mockDecisions: DecisionState[] = [
  {
    id: "dec-001",
    title: "Decision state layer: initial pass",
    status: "in-review",
    rationale: "Baseline workflow wiring for review and follow-ups.",
    blockers: [],
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "dec-002",
    title: "CEO dashboard KPIs: draft list",
    status: "draft",
    rationale: "Collecting which metrics matter for the next iteration.",
    blockers: ["KPI list", "Map data sources"],
    lastUpdated: new Date().toISOString(),
  },
];
