import {
  patientDisplayName,
  patientRecordsInScope,
  patientInScope,
  type PatientScope,
  type PatientView,
} from "@rikuj/care-contracts/patient-view";
import type { AttendanceView } from "@rikuj/care-contracts/scheduling-view";
export function arrivalState(row: AttendanceView) {
  return row.departedAt
    ? { label: "Departed", tone: "neutral" as const }
    : row.routedAt
      ? { label: "Routed", tone: "success" as const }
      : { label: "Routing Needed", tone: "warning" as const };
}
export function arrivalRows(
  rows: readonly AttendanceView[],
  patients: readonly PatientView[],
  scope: PatientScope,
) {
  return patientRecordsInScope(rows, patients, scope).map((row) => ({
    ...row,
    patientName: patientDisplayName(
      patientInScope(patients, row.patientId, scope)!,
    ),
    stateLabel: arrivalState(row).label,
  }));
}
