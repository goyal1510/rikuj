import {
  patientRecordsInScope,
  patientInScope,
  patientDisplayName,
  type PatientView,
} from "@rikuj/care-contracts/patient-view";
import type { AttendanceView } from "@rikuj/care-contracts/scheduling-view";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import { inLocalScope, type LocalActionContext } from "../local/action-context";
/** Existing UI responsibility rule: the administrator's clinic view or the assigned doctor's own routed arrivals. Not production authority. */
export function clinicalQueueRows(
  input: {
    attendances: readonly AttendanceView[];
    patients: readonly PatientView[];
    consultations: readonly ConsultationView[];
  },
  context: LocalActionContext,
) {
  return patientRecordsInScope(input.attendances, input.patients, context)
    .filter(
      (row) =>
        row.routedAt &&
        (context.actorId === "administrator" ||
          row.clinicianId === context.actorId),
    )
    .map((row) => {
      const contact = input.consultations.find(
        (item) =>
          item.attendanceId === row.publicId &&
          item.patientId === row.patientId &&
          inLocalScope(item, context),
      );
      const note = contact?.notes.at(-1);
      const stateLabel = note?.attestation
        ? "Signed"
        : note
          ? "Draft"
          : contact
            ? "Started"
            : row.departedAt
              ? "Departure Recorded"
              : "Waiting";
      return {
        ...row,
        patientName: patientDisplayName(
          patientInScope(input.patients, row.patientId, context)!,
        ),
        contact,
        note,
        stateLabel,
      };
    });
}
