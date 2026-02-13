/**
 * Logging Policy (STRICT):
 * - under no circumstances log: secrets, headers, cookies, request bodies, query strings, emails, tokens, auth.
 * - Redaction is a single choke point.
 * - If anything is removed/changed, set redaction.applied = true.
 */

const SENSITIVE_KEY_RE =
  /(authorization|cookie|set-cookie|token|secret|password|passwd|api[_-]?key|session|jwt|bearer|csrf|xsrf|private|credential|ssn|social|email|phone|address|credit|card|cvv|bank|routing)/i;

const EMAIL_LIKE_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

// conservative truncation limits
const MAX_MESSAGE = 500;
const MAX_ERROR_MESSAGE = 300;
const MAX_USER_AGENT = 200;
const MAX_STRING = 800;

export type RedactionResult<T> = {
  value: T;
  applied: boolean;
  notes?: string[];
};

function truncate(s: string, max: number): string {
  if (s.length <= max) return s;
  return s.slice(0, max) + "…";
}

function redactEmails(s: string): { value: string; applied: boolean } {
  const replaced = s.replace(EMAIL_LIKE_RE, "[redacted]");
  return { value: replaced, applied: replaced !== s };
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function safeStringifyUnknown(v: unknown): string {
  try {
    if (typeof v === "string") return v;
    return JSON.stringify(v);
  } catch {
    return "[unserializable]";
  }
}

/**
 * Redacts arbitrary context objects.
 * Rules:
 * - Drop any keys that look sensitive.
 * - Drop any keys that contain headers/cookies/body/query (case-insensitive).
 * - Redact email-like strings inside string values.
 * - Truncate long strings.
 */
export function redactContext<T extends Record<string, unknown>>(
  ctx: T,
): RedactionResult<T> {
  let applied = false;
  const notes: string[] = [];

  const dropKey = (k: string) => {
    applied = true;
    notes.push(`dropped:${k}`);
  };

  const redactKey = (k: string) => {
    applied = true;
    notes.push(`redacted:${k}`);
  };

  const out: Record<string, unknown> = {};

  for (const [key, rawVal] of Object.entries(ctx)) {
    const k = key.toLowerCase();

    // Hard drops per policy
    if (
      k.includes("header") ||
      k.includes("cookie") ||
      k.includes("body") ||
      k.includes("query") ||
      k.includes("searchparams") ||
      k.includes("formdata")
    ) {
      dropKey(key);
      continue;
    }

    if (SENSITIVE_KEY_RE.test(key)) {
      redactKey(key);
      out[key] = "[redacted]";
      continue;
    }

    // Primitive strings: redact emails + truncate
    if (typeof rawVal === "string") {
      let v = rawVal;

      const r1 = redactEmails(v);
      if (r1.applied) {
        applied = true;
        notes.push(`email:${key}`);
      }
      v = r1.value;

      v = truncate(v, MAX_STRING);
      if (v !== rawVal) {
        applied = true;
        notes.push(`truncated:${key}`);
      }

      out[key] = v;
      continue;
    }

    // Arrays: shallow sanitize items
    if (Array.isArray(rawVal)) {
      const arr: unknown[] = [];
      for (const item of rawVal.slice(0, 50)) {
        if (typeof item === "string") {
          const r = redactEmails(item);
          if (r.applied) {
            applied = true;
            notes.push(`email:${key}[]`);
          }
          arr.push(truncate(r.value, MAX_STRING));
        } else if (isPlainObject(item)) {
          const nested = redactContext(item);
          if (nested.applied) {
            applied = true;
            notes.push(`nested:${key}[]`);
          }
          arr.push(nested.value);
        } else {
          arr.push(item);
        }
      }
      if (rawVal.length > 50) {
        applied = true;
        notes.push(`truncatedArray:${key}`);
      }
      out[key] = arr;
      continue;
    }

    // Plain objects: recursively redact, but cap depth implicitly by JSON shape
    if (isPlainObject(rawVal)) {
      const nested = redactContext(rawVal);
      if (nested.applied) {
        applied = true;
        notes.push(`nested:${key}`);
      }
      out[key] = nested.value;
      continue;
    }

    // Numbers/booleans/null/undefined
    out[key] = rawVal;
  }

  return {
    value: out as T,
    applied,
    notes: notes.length ? notes : undefined,
  };
}

export function redactMessage(message: string): RedactionResult<string> {
  let applied = false;
  let m = message;

  const r = redactEmails(m);
  if (r.applied) applied = true;
  m = r.value;

  const truncated = truncate(m, MAX_MESSAGE);
  if (truncated !== m) applied = true;
  m = truncated;

  return { value: m, applied, notes: applied ? ["message"] : undefined };
}

export function redactErrorMessage(message: string): RedactionResult<string> {
  let applied = false;
  let m = message;

  const r = redactEmails(m);
  if (r.applied) applied = true;
  m = r.value;

  const truncated = truncate(m, MAX_ERROR_MESSAGE);
  if (truncated !== m) applied = true;
  m = truncated;

  return { value: m, applied, notes: applied ? ["error.message"] : undefined };
}

export function redactUserAgent(ua: string): RedactionResult<string> {
  const truncated = truncate(ua, MAX_USER_AGENT);
  const applied = truncated !== ua;
  return {
    value: truncated,
    applied,
    notes: applied ? ["http.userAgent"] : undefined,
  };
}

export function safeSerializeForLogs(v: unknown): string {
  const s = safeStringifyUnknown(v);
  const r = redactEmails(s);
  const truncated = truncate(r.value, MAX_STRING);
  return truncated;
}
