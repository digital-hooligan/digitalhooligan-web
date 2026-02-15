// apps/digitalhooligan-web/lib/provenance/validateProvenanceStub.ts

import { isEntityType } from "./entityType";
import type { ProvenanceStub } from "./provenanceStubTypes";
import { driftGuardScanProvenanceStub } from "./driftGuard";

export type ValidationIssue = {
  path: string;
  message: string;
};

const ID_RE = /^[a-z][a-z0-9_-]{7,63}$/i;
const ISO_TZ_RE =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function push(issues: ValidationIssue[], path: string, message: string) {
  issues.push({ path, message });
}

function requireId(issues: ValidationIssue[], path: string, v: unknown) {
  if (typeof v !== "string" || !ID_RE.test(v)) {
    push(issues, path, `is to match id pattern ${ID_RE}`);
  }
}

function requireIsoTz(issues: ValidationIssue[], path: string, v: unknown) {
  if (typeof v !== "string" || !ISO_TZ_RE.test(v)) {
    push(issues, path, "is to be ISO8601 with timezone (Z or ±hh:mm)");
  }
}

function requireNonEmptyString(
  issues: ValidationIssue[],
  path: string,
  v: unknown,
) {
  if (typeof v !== "string" || v.trim().length === 0) {
    push(issues, path, "is to be a non-empty string");
  }
}

function requireMinItems<T>(
  issues: ValidationIssue[],
  path: string,
  v: unknown,
  min: number,
): v is T[] {
  if (!Array.isArray(v) || v.length < min) {
    push(issues, path, `is to be an array with minItems=${min}`);
    return false;
  }
  return true;
}

/**
 * Drift guard is  to only run when the object is plausibly a ProvenanceStub,
 * otherwise we generate noisy errors for malformed payloads.
 */
function canRunDriftGuard(input: Record<string, unknown>): boolean {
  return (
    input.provenance_stub_version === "0.1" &&
    typeof input.claim_text === "string" &&
    typeof input.as_of === "string" &&
    isPlainObject(input.entity) &&
    typeof (input.entity as Record<string, unknown>).type === "string" &&
    Array.isArray(input.source_refs) &&
    Array.isArray(input.why_we_believe)
  );
}

export function validateProvenanceStub(input: unknown): {
  ok: boolean;
  issues: ValidationIssue[];
} {
  const issues: ValidationIssue[] = [];

  if (!isPlainObject(input)) {
    return { ok: false, issues: [{ path: "$", message: "this is an object" }] };
  }

  // version
  if (input.provenance_stub_version !== "0.1") {
    push(issues, "$.provenance_stub_version", 'is to be equal "0.1"');
  }

  requireId(issues, "$.stub_id", input.stub_id);
  requireId(issues, "$.claim_id", input.claim_id);
  requireNonEmptyString(issues, "$.claim_text", input.claim_text);

  const claimKind = input.claim_kind;
  if (
    claimKind !== "fact" &&
    claimKind !== "interpretation" &&
    claimKind !== "unknown"
  ) {
    push(
      issues,
      "$.claim_kind",
      'this is one of "fact" | "interpretation" | "unknown"',
    );
  }

  requireIsoTz(issues, "$.as_of", input.as_of);

  // entity
  if (!isPlainObject(input.entity)) {
    push(issues, "$.entity", "is to expected to be an object");
  } else {
    const t = input.entity.type;
    // Reject untyped or invalid types
    if (!isEntityType(t)) {
      push(issues, "$.entity.type", "is expected to be a canonical EntityType");
    }
    // Reject dual-typed entities (type is expected to be a single string)
    if (Array.isArray(t)) {
      push(issues, "$.entity.type", "dual-typed entities are not allowed");
    }
    if (input.entity.id != null)
      requireId(issues, "$.entity.id", input.entity.id);
    if (input.entity.label != null)
      requireNonEmptyString(issues, "$.entity.label", input.entity.label);
  }

  // sources
  if (requireMinItems(issues, "$.source_refs", input.source_refs, 1)) {
    for (let i = 0; i < input.source_refs.length; i++) {
      const sr = input.source_refs[i];
      const base = `$.source_refs[${i}]`;
      if (!isPlainObject(sr)) {
        push(issues, base, "is expected to be an object");
        continue;
      }
      requireId(issues, `${base}.source_id`, sr.source_id);
      requireNonEmptyString(issues, `${base}.title`, sr.title);

      const openMode = sr.open_mode;
      if (openMode !== "direct_url" && openMode !== "context_pack") {
        push(
          issues,
          `${base}.open_mode`,
          'this is either "direct_url" or "context_pack"',
        );
      }

      if (sr.published_at != null) {
        if (sr.published_at !== "unknown") {
          requireIsoTz(issues, `${base}.published_at`, sr.published_at);
        }
      }

      if (sr.open_mode === "direct_url") {
        if (sr.url != null)
          requireNonEmptyString(issues, `${base}.url`, sr.url);
      }

      if (sr.open_mode === "context_pack") {
        requireId(issues, `${base}.context_pack_id`, sr.context_pack_id);
      }

      if (sr.excerpt != null)
        requireNonEmptyString(issues, `${base}.excerpt`, sr.excerpt);
    }
  }

  // Build a set of valid source IDs for referential integrity
  const sourceIdSet = new Set<string>();
  if (Array.isArray(input.source_refs)) {
    for (const sr of input.source_refs) {
      if (isPlainObject(sr) && typeof sr.source_id === "string") {
        sourceIdSet.add(sr.source_id);
      }
    }
  }

  // why we believe
  if (requireMinItems(issues, "$.why_we_believe", input.why_we_believe, 1)) {
    for (let i = 0; i < input.why_we_believe.length; i++) {
      const w = input.why_we_believe[i];
      const base = `$.why_we_believe[${i}]`;
      if (!isPlainObject(w)) {
        push(issues, base, "this is to be an object");
        continue;
      }
      requireId(issues, `${base}.id`, w.id);
      requireNonEmptyString(issues, `${base}.text`, w.text);
      if (
        requireMinItems<string>(issues, `${base}.source_ids`, w.source_ids, 1)
      ) {
        for (let j = 0; j < w.source_ids.length; j++) {
          const sid = w.source_ids[j];
          if (typeof sid !== "string" || !sourceIdSet.has(sid)) {
            push(
              issues,
              `${base}.source_ids[${j}]`,
              "this is to reference a valid source_id",
            );
          }
        }
      }
    }
  }

  // optional arrays with referential integrity
  const checkLinkedTextBlocks = (
    key: "assumptions" | "uncertainties",
    pathPrefix: string,
  ) => {
    const arr = (input as Record<string, unknown>)[key];
    if (arr == null) return;
    if (!Array.isArray(arr)) {
      push(issues, pathPrefix, "is an array");
      return;
    }
    for (let i = 0; i < arr.length; i++) {
      const item = arr[i];
      const base = `${pathPrefix}[${i}]`;
      if (!isPlainObject(item)) {
        push(issues, base, "is an object");
        continue;
      }
      requireId(issues, `${base}.id`, item.id);
      requireNonEmptyString(issues, `${base}.text`, item.text);
      if (
        requireMinItems<string>(
          issues,
          `${base}.source_ids`,
          item.source_ids,
          1,
        )
      ) {
        for (let j = 0; j < item.source_ids.length; j++) {
          const sid = item.source_ids[j];
          if (typeof sid !== "string" || !sourceIdSet.has(sid)) {
            push(
              issues,
              `${base}.source_ids[${j}]`,
              "is to reference a valid source_id",
            );
          }
        }
      }
    }
  };

  checkLinkedTextBlocks("assumptions", "$.assumptions");
  checkLinkedTextBlocks("uncertainties", "$.uncertainties");

  // conflicts referential integrity
  if (input.conflicts != null) {
    if (!Array.isArray(input.conflicts)) {
      push(issues, "$.conflicts", "is an array");
    } else {
      for (let i = 0; i < input.conflicts.length; i++) {
        const c = input.conflicts[i];
        const base = `$.conflicts[${i}]`;
        if (!isPlainObject(c)) {
          push(issues, base, "is an object");
          continue;
        }
        requireId(issues, `${base}.id`, c.id);
        requireNonEmptyString(issues, `${base}.summary`, c.summary);

        if (typeof c.resolved !== "boolean") {
          push(issues, `${base}.resolved`, "is to be a boolean");
        }

        if (
          requireMinItems<string>(issues, `${base}.source_ids`, c.source_ids, 1)
        ) {
          for (let j = 0; j < c.source_ids.length; j++) {
            const sid = c.source_ids[j];
            if (typeof sid !== "string" || !sourceIdSet.has(sid)) {
              push(
                issues,
                `${base}.source_ids[${j}]`,
                "is to reference a valid source_id",
              );
            }
          }
        }
      }
    }
  }

  // Conditional rule: fact + unresolved conflict => uncertainties required (non-empty)
  const hasUnresolvedConflict =
    Array.isArray(input.conflicts) &&
    input.conflicts.some((c) => isPlainObject(c) && c.resolved === false);

  if (input.claim_kind === "fact" && hasUnresolvedConflict) {
    if (
      !Array.isArray(input.uncertainties) ||
      input.uncertainties.length === 0
    ) {
      push(
        issues,
        "$.uncertainties",
        'required when claim_kind="fact" and any conflict.resolved=false',
      );
    }
  }

  // Drift guard: deterministic prohibited language + scoring patterns (CI-blocking)
  if (canRunDriftGuard(input)) {
    const driftIssues = driftGuardScanProvenanceStub(
      input as unknown as ProvenanceStub,
    );
    for (const di of driftIssues) issues.push(di);
  }

  return { ok: issues.length === 0, issues };
}

export function assertValidProvenanceStub(input: unknown): ProvenanceStub {
  const res = validateProvenanceStub(input);
  if (!res.ok) {
    const formatted = res.issues
      .map((i) => `${i.path}: ${i.message}`)
      .join("\n");
    throw new Error(`Invalid ProvenanceStub:\n${formatted}`);
  }
  return input as ProvenanceStub;
}
