// apps/digitalhooligan-web/lib/provenance/entityType.ts

/**
 * Canonical EntityType enum (guardrails v0.6).
 * Do not expand without updating governance docs + validators.
 */
export const ENTITY_TYPES = [
  "company",
  "ticker",
  "repo",
  "service",
  "endpoint",
  "feature",
  "person",
  "regulation",
  "document",
  "dataset",
  "other",
] as const;

export type EntityType = (typeof ENTITY_TYPES)[number];

export function isEntityType(v: unknown): v is EntityType {
  return (
    typeof v === "string" && (ENTITY_TYPES as readonly string[]).includes(v)
  );
}
