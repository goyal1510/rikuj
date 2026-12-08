import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import type { AttendanceView } from "@rikuj/care-contracts/scheduling-view";
import {
  patientInScope,
  type PatientScope,
  type PatientView,
} from "@rikuj/care-contracts/patient-view";
import { inLocalScope } from "../local/action-context";

/** Resolve the recorded association only; patient/date similarity is not a link. */
export function consultationArrival(
  contact: ConsultationView,
  attendances: readonly AttendanceView[],
  patients: readonly PatientView[],
  scope: PatientScope,
) {
  if (
    !inLocalScope(contact, scope) ||
    !patientInScope(patients, contact.patientId, scope)
  )
    return undefined;
  return attendances.find(
    (row) =>
      row.publicId === contact.attendanceId &&
      row.patientId === contact.patientId &&
      inLocalScope(row, scope),
  );
}
