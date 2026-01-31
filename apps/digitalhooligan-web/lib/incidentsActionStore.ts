export type IncidentActionState = {
  id: string;
  acked?: boolean;
  ackedAt?: number;
  ackedBy?: string;
  resolved?: boolean;
  resolvedAt?: number;
  resolvedBy?: string;
};

// Dev-stub, in-memory store (resets on server restart)
const store: Map<string, IncidentActionState> = new Map();

function makeScopedKey(args: { workspaceId: string; id: string }): string {
  return `${args.workspaceId}:${args.id}`;
}

// Legacy (global) accessors

export function getActionState(id: string): IncidentActionState {
  return store.get(id) ?? { id };
}

export function setActionState(id: string, state: IncidentActionState): void {
  store.set(id, { ...state, id });
}

export function getManyActionStates(
  ids: string[],
): Record<string, IncidentActionState> {
  const out: Record<string, IncidentActionState> = {};
  for (const id of ids) out[id] = getActionState(id);
  return out;
}

// Workspace-scoped accessors (v0.2 internal use)

export function getActionStateScoped(args: {
  workspaceId: string;
  id: string;
}): IncidentActionState {
  const key = makeScopedKey(args);
  return store.get(key) ?? { id: args.id };
}

export function setActionStateScoped(args: {
  workspaceId: string;
  id: string;
  state: IncidentActionState;
}): void {
  const key = makeScopedKey(args);
  store.set(key, { ...args.state, id: args.id });
}

export function getManyActionStatesScoped(args: {
  workspaceId: string;
  ids: string[];
}): Record<string, IncidentActionState> {
  const out: Record<string, IncidentActionState> = {};
  for (const id of args.ids)
    out[id] = getActionStateScoped({ workspaceId: args.workspaceId, id });
  return out;
}
