"use client";
import {
  observationValueLabel,
  type ObservationVersion,
} from "@rikuj/care-contracts/clinical-observation-view";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { ClinicalRecordedAt } from "./history-version-details";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
export function ObservationVersionDetails({
  value,
}: {
  value: ObservationVersion;
}) {
  return (
    <RecordFieldList
      fields={[
        {
          key: "value",
          label: "Source Value",
          value: observationValueLabel(value),
        },
        {
          key: "method",
          label: "Method Or Conditions",
          value: value.methodText || "Not Supplied",
        },
        ...sourceEvidenceFieldDefinitions.map((field) => ({
          key: field.key,
          label: field.label,
          value: value[field.key],
        })),
        {
          key: "recorded",
          label: "Recorded",
          value: (
            <ClinicalRecordedAt at={value.recordedAt} by={value.recordedBy} />
          ),
        },
        ...(value.correctionReason
          ? [
              {
                key: "reason",
                label: "Correction Reason",
                value: value.correctionReason,
              },
            ]
          : []),
      ]}
    />
  );
}
