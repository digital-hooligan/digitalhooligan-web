import type { DecisionState } from "./decisionState";
import { mockDecisions } from ".//mockDecisions";

export function getDecisions(): DecisionState[] {
  return mockDecisions.map((decision: DecisionState) => ({
    ...decision,
  }));
}
