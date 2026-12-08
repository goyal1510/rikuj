"use client";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import { useWorkspace } from "../workspace/workspace-provider";
import { pageRegistry } from "../../config/navigation";
import { VersionedClinicalRecords } from "./versioned-clinical-records";
import { AssessmentEditor } from "./assessment-editor";
import { AssessmentVersionDetails } from "./assessment-version-details";
export function ConsultationAssessments({
  contact,
}: {
  contact: ConsultationView;
}) {
  const w = useWorkspace(),
    canRecord = contact.clinicianId === w.profile.id;
  return (
    <VersionedClinicalRecords
      id="assessments"
      title="Assessments"
      records={contact.assessments ?? []}
      emptyTitle="No Assessment Recorded"
      create={canRecord ? <AssessmentEditor contact={contact} /> : undefined}
      editor={(id) =>
        canRecord ? (
          <AssessmentEditor
            contact={contact}
            original={contact.assessments!.find((row) => row.publicId === id)!}
          />
        ) : null
      }
      label={(value) => value.certaintyText}
      href={(id, version) =>
        pageRegistry.build("clinical.assessmentVersion", {
          consultation: contact.publicId,
          assessment: id,
          version: String(version),
        })
      }
      details={(value) => (
        <AssessmentVersionDetails
          value={value}
          consultation={contact.publicId}
          observations={contact.observations ?? []}
        />
      )}
    />
  );
}
