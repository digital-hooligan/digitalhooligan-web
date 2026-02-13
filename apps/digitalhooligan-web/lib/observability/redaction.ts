const SENSITIVE_KEY_RE =
  /(authorization|cookie|set-cookie|password|passwd|secret|token|api[-_]?key|session|ssn|credit|card|email)/i;

const EMAIL_RE =
  /([a-zA-Z0-9._%+-]{1,64})@([a-zA-Z0-9.-]{1,255})\.([a-zA-Z]{2,24})/g;

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function redactString(s: string, notes: string[]): string {
  const before = s;
  let out = s.replaceAll(EMAIL_RE, "[redacted]");
  if (out !== before) notes.push("redacted_email_like_string");

  // Keep messages/UA safe-ish length
  if (out.length > 1000) {
    out = out.slice(0, 1000);
    notes.push("truncated_string_1000");
  }
  return out;
}

function redactValue(v: unknown, notes: string[]): unknown {
  if (typeof v === "string") return redactString(v, notes);
  if (
    typeof v === "number" ||
    typeof v === "boolean" ||
    v === null ||
    v === undefined
  )
    return v;
  if (Array.isArray(v)) return v.map((x) => redactValue(x, notes));

  if (isPlainObject(v)) {
    const out: Record<string, unknown> = {};
    for (const [k, val] of Object.entries(v)) {
      if (SENSITIVE_KEY_RE.test(k)) {
        notes.push(`dropped_key:${k}`);
        continue;
      }

      // Hard-drop high-risk shapes by key convention
      if (k === "headers" || k === "cookies" || k === "body" || k === "query") {
        notes.push(`dropped_field:${k}`);
        continue;
      }

      out[k] = redactValue(val, notes);
    }
    return out;
  }

  // Functions, symbols, etc: drop
  notes.push("dropped_nonserializable_value");
  return undefined;
}

export type RedactionResult = {
  redacted: Record<string, unknown> | undefined;
  applied: boolean;
  notes: string[];
};

/**
 * Redact unsafe context. This is the mandatory choke-point before logging.
 */
export function redactContext(
  context?: Record<string, unknown>,
): RedactionResult {
  const notes: string[] = [];

  if (!context) return { redacted: undefined, applied: false, notes };

  const redacted = redactValue(context, notes);
  const applied = notes.length > 0;

  return {
    redacted: (isPlainObject(redacted) ? redacted : undefined) as
      | Record<string, unknown>
      | undefined,
    applied,
    notes,
  };
}
