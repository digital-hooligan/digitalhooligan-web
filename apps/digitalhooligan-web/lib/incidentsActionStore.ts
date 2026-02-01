export type IncidentActionState = {
  id: string;
  acked?: boolean;
  ackedAt?: number;
  ackedBy?: string;
  resolved?: boolean;
  resolvedAt?: number;
  resolvedBy?: string;
};

type StoreState = {
  storeInstanceId: string;
  store: Map<string, IncidentActionState>;
};

function createStoreInstanceId(): string {
  try {
    const maybeCrypto = (
      globalThis as unknown as { crypto?: { randomUUID?: () => string } }
    ).crypto;
    const id = maybeCrypto?.randomUUID?.();
    if (typeof id === "string" && id.length > 0) return id;
  } catch {
    // ignore
  }

  return `store_${Math.random().toString(16).slice(2)}_${Date.now()}`;
}

// Global singleton key to survive module reloads in dev.
// Resets on process restart.
const GLOBAL_KEY = "__dh_incidents_action_store_v02__";

function getGlobalState(): StoreState {
  const g = globalThis as unknown as Record<string, unknown>;

  const existing = g[GLOBAL_KEY];
  if (existing && typeof existing === "object") {
    const maybe = existing as Partial<StoreState>;
    if (
      maybe.store instanceof Map &&
      typeof maybe.storeInstanceId === "string"
    ) {
      return maybe as StoreState;
    }
  }

  const next: StoreState = {
    storeInstanceId: createStoreInstanceId(),
    store: new Map<string, IncidentActionState>(),
  };

  g[GLOBAL_KEY] = next;
  return next;
}

const state = getGlobalState();
const store = state.store;

function makeScopedKey(args: { workspaceId: string; id: string }): string {
  return `${args.workspaceId}:${args.id}`;
}

export function getIncidentsActionStoreDebugInfo(args?: {
  sampleLimit?: number;
}): {
  storeInstanceId: string;
  size: number;
  keysSample: string[];
  statesSample: Array<{ key: string; state: IncidentActionState }>;
} {
  const limit = Math.max(0, Math.min(args?.sampleLimit ?? 10, 50));
  const entries = Array.from(store.entries()).slice(0, limit);

  return {
    storeInstanceId: state.storeInstanceId,
    size: store.size,
    keysSample: entries.map(([k]) => k),
    statesSample: entries.map(([key, st]) => ({ key, state: st })),
  };
}

// Legacy (global) accessors

export function getActionState(id: string): IncidentActionState {
  return store.get(id) ?? { id };
}

export function setActionState(id: string, st: IncidentActionState): void {
  store.set(id, { ...st, id });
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
