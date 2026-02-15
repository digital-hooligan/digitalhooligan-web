// apps/digitalhooligan-web/lib/provenance/driftGuard.ts

import type { ProvenanceStub } from "./provenanceStubTypes";
import type { ValidationIssue } from "./validateProvenanceStub";

/**
 * Deterministic string scanning (not AI-based).
 * Contract: blocks advisory/predictive drift and scoring semantics.
 */

const BLOCKED_PHRASES_EXACT = [
  "should",
  "recommend",
  "best",
  "we advise",
  "you must",
  "actionable",
  "next step",
  "will",
  "likely",
  "forecast",
  "expected to",
  "projected",
] as const;

const PERCENT_RE = /\b\d+(?:\.\d+)?%/;
const SCORE_TOKENS_RE = /\b(score|rating)\b/i;

function normalize(s: string): string {
  return s.toLowerCase();
}

function scanString(path: string, s: unknown): ValidationIssue[] {
  if (typeof s !== "string" || s.trim().length === 0) return [];
  const issues: ValidationIssue[] = [];
  const low = normalize(s);

  for (const phrase of BLOCKED_PHRASES_EXACT) {
    if (low.includes(phrase)) {
      issues.push({
        path,
        message: `prohibited language detected: "${phrase}"`,
      });
    }
  }

  if (PERCENT_RE.test(s)) {
    issues.push({ path, message: "scoring/percent pattern detected" });
  }
  if (SCORE_TOKENS_RE.test(s)) {
    issues.push({
      path,
      message: 'scoring token detected ("score" or "rating")',
    });
  }

  return issues;
}

export function driftGuardScanProvenanceStub(
  stub: ProvenanceStub,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  issues.push(...scanString("$.claim_text", stub.claim_text));
  if (stub.scope_note != null)
    issues.push(...scanString("$.scope_note", stub.scope_note));

  if (Array.isArray(stub.assumptions)) {
    stub.assumptions.forEach((a, i) => {
      issues.push(...scanString(`$.assumptions[${i}].text`, a.text));
    });
  }

  if (Array.isArray(stub.uncertainties)) {
    stub.uncertainties.forEach((u, i) => {
      issues.push(...scanString(`$.uncertainties[${i}].text`, u.text));
    });
  }

  if (Array.isArray(stub.conflicts)) {
    stub.conflicts.forEach((c, i) => {
      issues.push(...scanString(`$.conflicts[${i}].summary`, c.summary));
    });
  }

  if (Array.isArray(stub.source_refs)) {
    stub.source_refs.forEach((sr, i) => {
      if (sr.excerpt != null) {
        issues.push(...scanString(`$.source_refs[${i}].excerpt`, sr.excerpt));
      }
    });
  }

  return issues;
}
