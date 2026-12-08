import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import {
  patientInScope,
  patientDisplayName,
  type PatientView,
} from "@rikuj/care-contracts/patient-view";
import { compareInstants } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { displayCapabilities, enabledModules } from "../../config/workspace";
import {
  assertLocalContext,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import type { ChangeRow } from "./recorded-change-types";
/** Explicit recording facts only. Authorship, signer time and source event clocks are not audit-actor fallbacks. */
export function clinicalRecordedChanges(
  contacts: readonly ConsultationView[],
  patients: readonly PatientView[],
  context: LocalActionContext,
): ChangeRow[] {
  try {
    assertLocalContext(context);
  } catch {
    return [];
  }
  const visibility = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  if (!pageRegistry.isVisible("clinical.detail", visibility)) return [];
  const rows: ChangeRow[] = [];
  for (const contact of contacts.filter((row) => inLocalScope(row, context))) {
    const patient = patientInScope(patients, contact.patientId, context);
    if (!patient) continue;
    function add(
      id: string,
      at: string | undefined,
      by: string | undefined,
      label: string,
      action: string,
      href: string,
    ) {
      if (!at || !by?.trim()) return;
      try {
        compareInstants(at, at);
      } catch {
        return;
      }
      rows.push({
        id: `clinical/${contact.publicId}/${id}`,
        at,
        actorId: by,
        recordName: `${patientDisplayName(patient!)} · ${label}`,
        action,
        area: "Clinical",
        href,
      });
    }
    for (const note of contact.notes) {
      const href = pageRegistry.build("clinical.noteVersion", {
        consultation: contact.publicId,
        note: note.publicId,
      });
      add(
        `note/${note.publicId}/recorded`,
        note.recordedAt,
        note.recordedBy,
        "Consultation Note",
        `${note.kind === "addendum" ? "Addendum" : "Note"} Recorded · Version ${note.version}`,
        href,
      );
      add(
        `note/${note.publicId}/signature`,
        note.attestation?.recordedAt,
        note.attestation?.recordedBy,
        "Consultation Note",
        `Signature Recorded · Version ${note.version}`,
        href,
      );
    }
    for (const observation of contact.observations ?? [])
      for (const value of observation.versions) {
        add(
          `observation/${observation.publicId}/${value.version}`,
          value.recordedAt,
          value.recordedBy,
          "Observation",
          `Observation ${value.version === 1 ? "Recorded" : "Corrected"} · Version ${value.version}`,
          pageRegistry.build("clinical.observationVersion", {
            consultation: contact.publicId,
            observation: observation.publicId,
            version: String(value.version),
          }),
        );
      }
    for (const assessment of contact.assessments ?? [])
      for (const value of assessment.versions)
        add(
          `assessment/${assessment.publicId}/${value.version}`,
          value.recordedAt,
          value.recordedBy,
          "Assessment",
          `Assessment ${value.version === 1 ? "Recorded" : "Updated"} · Version ${value.version}`,
          pageRegistry.build("clinical.assessmentVersion", {
            consultation: contact.publicId,
            assessment: assessment.publicId,
            version: String(value.version),
          }),
        );
    for (const statement of contact.historyStatements ?? [])
      for (const value of statement.versions) {
        const label =
          statement.category === "allergy"
            ? "Allergy Statement"
            : "Medicine Use";
        add(
          `history/${statement.publicId}/${value.version}`,
          value.recordedAt,
          value.recordedBy,
          label,
          `${label} ${value.version === 1 ? "Recorded" : "Corrected"} · Version ${value.version}`,
          pageRegistry.build("clinical.historyVersion", {
            consultation: contact.publicId,
            statement: statement.publicId,
            version: String(value.version),
          }),
        );
      }
    for (const review of contact.medicineReviews ?? []) {
      add(
        `medicine-review/${review.publicId}`,
        review.recordedAt,
        review.recordedBy,
        "Medicine Review",
        "Medicine Review Recorded",
        pageRegistry.build("clinical.medicineReview", {
          consultation: contact.publicId,
          review: review.publicId,
        }),
      );
    }
  }
  return rows;
}
