"use client";
import type { HospitalCaseView } from "@rikuj/care-contracts/hospital-view";
import { VersionedClinicalRecords } from "../clinical/versioned-clinical-records";
import { ObservationEditor } from "../clinical/observation-editor";
import { AssessmentEditor } from "../clinical/assessment-editor";
import { ObservationVersionDetails } from "../clinical/observation-version-details";
import { AssessmentVersionDetails } from "../clinical/assessment-version-details";
import { useLocalActionContext } from "../local/use-action-context";
import {
  stayClinicalRepository,
  canRecordStayClinicalSource,
} from "./clinical-record-repository";
import { stayClinicalSourceHref } from "./clinical-source-links";

export function StayClinicalRecords({ record }: { record: HospitalCaseView }) {
  const context = useLocalActionContext(),
    writable = canRecordStayClinicalSource(context);
  const observationEditor = (id?: string) =>
    writable ? (
      <ObservationEditor
        contact={record}
        original={record.observations?.find((row) => row.publicId === id)}
        onRecord={(input, expected, key, correction) => {
          stayClinicalRepository.observation(
            record.publicId,
            input,
            expected,
            context,
            key,
            correction,
          );
        }}
      />
    ) : null;
  const assessmentEditor = (id?: string) =>
    writable ? (
      <AssessmentEditor
        contact={record}
        original={record.assessments?.find((row) => row.publicId === id)}
        onRecord={(input, expected, key, correction) => {
          stayClinicalRepository.assessment(
            record.publicId,
            input,
            expected,
            context,
            key,
            correction,
          );
        }}
      />
    ) : null;
  return (
    <>
      <VersionedClinicalRecords
        id="observations"
        title="Observations"
        records={record.observations ?? []}
        emptyTitle="No Observation Recorded"
        create={observationEditor()}
        editor={(id) => {
          const original = record.observations?.find(
            (row) => row.publicId === id,
          );
          return original?.versions[0]?.recordedBy === context.actorId
            ? observationEditor(id)
            : null;
        }}
        label={(value) => value.label}
        href={(id, version) =>
          stayClinicalSourceHref("observation", record.publicId, id, version)
        }
        details={(value) => <ObservationVersionDetails value={value} />}
      />
      <VersionedClinicalRecords
        id="assessments"
        title="Assessments"
        records={record.assessments ?? []}
        emptyTitle="No Assessment Recorded"
        create={assessmentEditor()}
        editor={(id) => {
          const original = record.assessments?.find(
            (row) => row.publicId === id,
          );
          return original?.versions[0]?.recordedBy === context.actorId
            ? assessmentEditor(id)
            : null;
        }}
        label={(value) => value.certaintyText}
        href={(assessment, version) =>
          stayClinicalSourceHref(
            "assessment",
            record.publicId,
            assessment,
            version,
          )
        }
        details={(value) => (
          <AssessmentVersionDetails
            value={value}
            consultation={record.publicId}
            observations={record.observations ?? []}
            observationHref={(id, version) =>
              stayClinicalSourceHref(
                "observation",
                record.publicId,
                id,
                version,
              )
            }
          />
        )}
      />
    </>
  );
}
