"use client";
import type { ReactNode } from "react";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { sourceEvidenceEntryLabel } from "@rikuj/care-contracts/source-evidence-view";
import { formatInstant } from "@rikuj/values/instant";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
type Entry = {
  publicId: string;
  kind: string;
  recordedAt: string;
  recordedBy: string;
  relatedActivityId?: string;
};
/** Presentation only. The owner supplies already-authorized entries, labels and domain fields. */
export function SourceAccountHistory<T extends Entry>({
  entries,
  relatedEntries = entries,
  label,
  fields,
}: {
  entries: readonly T[];
  relatedEntries?: readonly T[];
  label: (kind: T["kind"]) => string;
  fields: (
    entry: T,
  ) => readonly { key: string; label: string; value: ReactNode }[];
}) {
  const w = useWorkspace();
  return (
    <>
      {[...entries].reverse().map((entry) => (
        <FormSection key={entry.publicId} title={label(entry.kind)}>
          <RecordFieldList
            fields={[
              ...(entry.relatedActivityId
                ? [
                    {
                      key: "related",
                      label: "Exact Earlier Source Account",
                      value:
                        sourceEvidenceEntryLabel(
                          relatedEntries,
                          entry.relatedActivityId,
                          (e) => label(e.kind),
                          w.facility.timezone,
                        ) ?? "Earlier Account Unavailable",
                    },
                  ]
                : []),
              ...fields(entry),
              {
                key: "recorded",
                label: "Recorded",
                value:
                  formatInstant(entry.recordedAt, w.facility.timezone) +
                  " · " +
                  (profiles.find((p) => p.id === entry.recordedBy)?.name ??
                    "Recording Account Unavailable"),
              },
            ]}
          />
        </FormSection>
      ))}
      {!entries.length && (
        <p className="text-sm text-muted-foreground">
          No Source Account Recorded
        </p>
      )}
    </>
  );
}
