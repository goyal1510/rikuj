"use client";
import {
  historyKnowledgeOptions,
  type ClinicalHistoryVersion,
} from "@rikuj/care-contracts/clinical-history-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { formatInstant } from "@rikuj/values/instant";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
export function ClinicalRecordedAt({ at, by }: { at: string; by: string }) {
  const w = useWorkspace();
  return (
    <>
      {formatInstant(at, w.facility.timezone)} ·{" "}
      {profiles.find((profile) => profile.id === by)?.name ??
        "Recording Account Unavailable"}
    </>
  );
}
export function HistoryVersionDetails({
  value,
}: {
  value: ClinicalHistoryVersion;
}) {
  return (
    <RecordFieldList
      fields={[
        {
          key: "knowledge",
          label: "Knowledge State",
          value: historyKnowledgeOptions.find(
            (option) => option.value === value.knowledgeState,
          )!.label,
        },
        ...(value.category === "allergy"
          ? [
              {
                key: "substance",
                label: "Reported Substance",
                value: value.substanceText || "Not Supplied",
              },
              {
                key: "reaction",
                label: "Reported Reaction",
                value: value.reactionText || "Not Supplied",
              },
            ]
          : [
              {
                key: "medicine",
                label: "Reported Medicine",
                value: value.medicineText || "Not Supplied",
              },
              {
                key: "use",
                label: "Reported Use And Schedule",
                value: value.useContext || "Not Supplied",
              },
            ]),
        {
          key: "statement",
          label: "Statement And Uncertainty",
          value: value.statementText,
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
