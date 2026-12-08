"use client";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import { useWorkspace } from "../workspace/workspace-provider";
import { pageRegistry } from "../../config/navigation";
import { ObservationVersionDetails } from "./observation-version-details";
import { ObservationEditor } from "./observation-editor";
import { VersionedClinicalRecords } from "./versioned-clinical-records";
export function ConsultationObservations({
  contact,
}: {
  contact: ConsultationView;
}) {
  const w = useWorkspace(),
    canRecord = contact.clinicianId === w.profile.id;
  return (
    <VersionedClinicalRecords
      id="observations"
      title="Observations"
      records={contact.observations ?? []}
      emptyTitle="No Observation Recorded"
      create={canRecord ? <ObservationEditor contact={contact} /> : undefined}
      editor={(id) =>
        canRecord ? (
          <ObservationEditor
            contact={contact}
            original={contact.observations!.find((row) => row.publicId === id)!}
          />
        ) : null
      }
      label={(value) => value.label}
      href={(id, version) =>
        pageRegistry.build("clinical.observationVersion", {
          consultation: contact.publicId,
          observation: id,
          version: String(version),
        })
      }
      details={(value) => <ObservationVersionDetails value={value} />}
    />
  );
}
