"use client";
import { useState } from "react";
import {
  assessmentFields,
  type AssessmentVersion,
} from "@rikuj/care-contracts/clinical-assessment-view";
import type { ClinicalObservation } from "@rikuj/care-contracts/clinical-observation-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { StatusBadge } from "@rikuj/ui/chips";
import { Button } from "@rikuj/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@rikuj/ui/collapsible";
import { ClinicalRecordedAt } from "./history-version-details";
import { ObservationVersionDetails } from "./observation-version-details";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "../workspace/workspace-link";
export function AssessmentVersionDetails({
  value,
  consultation,
  observations,
  expanded = false,
  observationHref,
}: {
  value: AssessmentVersion;
  consultation: string;
  observations: readonly ClinicalObservation[];
  expanded?: boolean;
  observationHref?: (id: string, version: number) => string;
}) {
  const [open, setOpen] = useState(expanded);
  return (
    <div className="grid min-w-0 gap-4">
      <RecordFieldList
        fields={[
          ...assessmentFields.map((field) => ({
            key: field.key,
            label: field.label,
            value: value[field.key] || "Not Supplied",
          })),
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
                  key: "correction",
                  label: "Correction Reason",
                  value: value.correctionReason,
                },
              ]
            : []),
        ]}
      />
      {!!value.observations.length && (
        <Collapsible open={open} onOpenChange={setOpen}>
          <CollapsibleTrigger asChild>
            <Button variant="outline" size="sm">
              Linked Observation Versions
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="grid gap-4 pt-4">
            {value.observations.map((ref) => {
              const current = observations
                .find((row) => row.publicId === ref.observationId)
                ?.versions.at(-1);
              return (
                <section
                  key={ref.observationId}
                  className="grid min-w-0 gap-3 rounded-md border p-3"
                >
                  <h4 className="font-medium">
                    <WorkspaceLink
                      className="text-primary hover:underline"
                      href={
                        observationHref
                          ? observationHref(
                              ref.observationId,
                              ref.version.version,
                            )
                          : pageRegistry.build("clinical.observationVersion", {
                              consultation,
                              observation: ref.observationId,
                              version: String(ref.version.version),
                            })
                      }
                    >
                      {ref.version.label} · Version {ref.version.version}
                    </WorkspaceLink>
                  </h4>
                  {(!current || current.version !== ref.version.version) && (
                    <StatusBadge tone="warning">
                      {current
                        ? "Observation Changed Since Assessment"
                        : "Current Observation Unavailable"}
                    </StatusBadge>
                  )}
                  <ObservationVersionDetails value={ref.version} />
                </section>
              );
            })}
          </CollapsibleContent>
        </Collapsible>
      )}
    </div>
  );
}
