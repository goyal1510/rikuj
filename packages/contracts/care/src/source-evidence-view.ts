import { formatRecordedLabel } from "@rikuj/values/instant";
import { z } from "zod";
/** Source attribution is independent from the current user recording it; it grants no authority. */
export const sourceEvidenceSchema = z
  .object({
    sourceName: z
      .string()
      .trim()
      .min(1, "Record The Source Person Or Organisation")
      .max(300),
    sourceTimingText: z
      .string()
      .trim()
      .min(1, "Record The Source Event Timing")
      .max(5000),
    evidence: z
      .string()
      .trim()
      .min(1, "Record The Supporting Evidence")
      .max(10000),
  })
  .strict();
export type SourceEvidenceInput = z.infer<typeof sourceEvidenceSchema>;
export type RecordedSourceEvidence = SourceEvidenceInput & {
  recordedAt: string;
  recordedBy: string;
};

const documentMetadataText = z
  .string()
  .trim()
  .min(1, "Record The Selected Document Metadata")
  .max(5000);
export const sourceDocumentSnapshotSchema = z
  .object({
    publicId: documentMetadataText,
    name: documentMetadataText,
    hash: documentMetadataText,
    purpose: documentMetadataText,
  })
  .strict();
export type SourceDocumentSnapshot = z.infer<
  typeof sourceDocumentSnapshotSchema
>;
/** Ordered exact metadata comparison only; not file-content verification or disclosure authority. */
export function sameSourceDocuments(
  a: readonly SourceDocumentSnapshot[],
  b: readonly SourceDocumentSnapshot[],
) {
  return (
    a.length === b.length &&
    a.every((row, index) => {
      const other = b[index];
      return Boolean(
        other &&
        row.publicId === other.publicId &&
        row.name === other.name &&
        row.hash === other.hash &&
        row.purpose === other.purpose,
      );
    })
  );
}
export const sourceEvidenceFieldDefinitions = [
  { key: "sourceName", label: "Source Person Or Organisation", mode: "text" },
  { key: "sourceTimingText", label: "Source Event Timing", mode: "text" },
  { key: "evidence", label: "Supporting Evidence", mode: "area" },
] as const;

/** Derived evidence gaps are review flags, not assigned follow-up work or clinical clearance. */
export const sourceReviewLabels = {
  title: "Review Flags",
  withFlags: "With Review Flags",
  visibleTitle: "Visible Review Flags",
  withVisibleFlags: "With Visible Review Flags",
} as const;

/** Human selection label for an already-scoped append history; ordinal is recording order, not source-event chronology. */
export function sourceEvidenceEntryLabel<
  T extends { publicId: string; recordedAt: string },
>(
  entries: readonly T[],
  id: string,
  label: (entry: T) => string,
  timezone: string,
) {
  const index = entries.findIndex((e) => e.publicId === id);
  if (index < 0) return undefined;
  const entry = entries[index]!;
  return formatRecordedLabel(
    `${label(entry)} · Recorded Entry ${index + 1}`,
    entry.recordedAt,
    timezone,
  );
}
