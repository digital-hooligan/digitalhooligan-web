export interface ConfidenceSnapshot {
  id: string;
  inputId: string;
  weight: number; // 0–1 importance
  value: number; // 0–1 inputs strength
  observedAt: string; // ISO timestamp
}

export interface ConfidenceDelta {
  from: number;
  to: number;
  delta: number;
  at: string;
  reason: string;
}

export interface ConfidenceTimeline {
  baseline: number;
  snapshots: ConfidenceSnapshot[];
  deltas: ConfidenceDelta[];
  current: number;
}

export function calculateConfidenceTimeline(
  baseline: number,
  snapshots: ConfidenceSnapshot[]
): ConfidenceTimeline {
  let current = baseline;
  const deltas: ConfidenceDelta[] = [];

  const ordered = [...snapshots].sort(
    (a, b) =>
      new Date(a.observedAt).getTime() - new Date(b.observedAt).getTime()
  );

  for (const snap of ordered) {
    const adjustment = snap.value * snap.weight - snap.weight * 0.5;

    const next = Math.max(0, Math.min(1, current + adjustment));

    deltas.push({
      from: current,
      to: next,
      delta: next - current,
      at: snap.observedAt,
      reason: `Input ${snap.inputId} updated`,
    });

    current = next;
  }

  return {
    baseline,
    snapshots: ordered,
    deltas,
    current,
  };
}
