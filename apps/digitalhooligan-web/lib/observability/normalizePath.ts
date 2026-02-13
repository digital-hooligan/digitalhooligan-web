export type NormalizePathResult = {
  path: string;
  notes: string[];
};

function isFullUrl(value: string): boolean {
  return /^https?:\/\//i.test(value);
}

/**
 * Strict route normalization gate:
 * - Strip query (?x=1) and hash (#frag)
 * - Enforce leading slash
 * - Max length <= 256 chars
 * - Reject full URLs (normalize to "/")
 */
export function normalizePath(raw: string): NormalizePathResult {
  const notes: string[] = [];

  let v = (raw ?? "").toString().trim();

  if (isFullUrl(v)) {
    notes.push("rejected_full_url");
    return { path: "/", notes };
  }

  // Strip query/hash
  const beforeStrip = v;
  v = v.split("?")[0] ?? v;
  v = v.split("#")[0] ?? v;
  if (v !== beforeStrip) notes.push("stripped_query_or_hash");

  if (!v.startsWith("/")) {
    v = `/${v}`;
    notes.push("added_leading_slash");
  }

  if (v.length > 256) {
    v = v.slice(0, 256);
    notes.push("truncated_max_length");
  }

  // Disallow empty
  if (v === "/") return { path: "/", notes };
  if (v.replaceAll("/", "") === "") return { path: "/", notes };

  return { path: v, notes };
}
