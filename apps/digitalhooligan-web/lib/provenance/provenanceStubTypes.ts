// apps/digitalhooligan-web/lib/provenance/provenanceStubTypes.ts

import type { EntityType } from "./entityType";

/**
 * Provenance Stub v0.1 — read-only evidence attachment.
 * Contract: strictly validated, no advisory/predictive drift, no workflow authority.
 */
export type ProvenanceStubVersion = "0.1";
export type ClaimKind = "fact" | "interpretation" | "unknown";
export type SourceOpenMode = "direct_url" | "context_pack";
export type ConfidenceLabel = "low" | "medium" | "high" | "unknown";

/**
 * ISO8601 timestamp with timezone offset or Z.
 * Example: 2026-02-15T13:05:00Z, 2026-02-15T13:05:00-05:00
 */
export type IsoTimestampTz = string;

export type IdString = string;

export interface ProvenanceEntity {
  /** Single canonical EntityType only (no dual typing). */
  type: EntityType;
  /** Optional display label; non-authoritative. */
  label?: string;
  /** Optional ID for the entity in your system. */
  id?: IdString;
}

export interface SourceRef {
  source_id: IdString;
  title: string;
  url?: string;
  publisher?: string;
  /**
   * Either an ISO timestamp with timezone OR "unknown" (per QA checklist).
   */
  published_at?: IsoTimestampTz | "unknown";
  excerpt?: string;
  open_mode: SourceOpenMode;
  /**
   * Required if open_mode=context_pack.
   * This is to be a stable reference to read-only Pondus Context Pack view.
   */
  context_pack_id?: IdString;
}

export interface Assumption {
  id: IdString;
  text: string;
  source_ids: IdString[]; // is to be >= 1
}

export interface Uncertainty {
  id: IdString;
  text: string;
  source_ids: IdString[]; // is be >= 1
}

export interface Conflict {
  id: IdString;
  summary: string;
  source_ids: IdString[]; // is to be >= 1 and refer to SourceRef.source_id
  resolved: boolean;
}

export interface WhyWeBelieveBullet {
  id: IdString;
  text: string;
  source_ids: IdString[]; // is to be >= 1
}

export interface ProvenanceStub {
  provenance_stub_version: ProvenanceStubVersion;
  stub_id: IdString;

  claim_id: IdString;
  claim_text: string;
  claim_kind: ClaimKind;

  /**
   * As-of timestamp for when evidence was compiled (timezone required).
   */
  as_of: IsoTimestampTz;

  entity: ProvenanceEntity;

  /**
   * Plain label only; is not to be computed/scored.
   */
  confidence_label?: ConfidenceLabel;

  /**
   * Plain string; is not to compute decay/freshness.
   * Example: "as_of: 2026-02-15T13:05:00Z"
   */
  freshness?: string;

  /**
   * Is to contain at least one source.
   */
  source_refs: SourceRef[];

  why_we_believe: WhyWeBelieveBullet[];

  assumptions?: Assumption[];
  uncertainties?: Uncertainty[];
  conflicts?: Conflict[];

  /**
   * Optional, non-authoritative scope note.
   */
  scope_note?: string;
}
