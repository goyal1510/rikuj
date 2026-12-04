import type { AppointmentView } from "@rikuj/care-contracts/scheduling-view";
export function appointmentState(item: AppointmentView, checked: boolean) {
  return item.state === "cancelled"
    ? "Cancelled"
    : checked
      ? "Checked In"
      : "Confirmed";
}

import {
  patientRecordsInScope,
  patientDisplayName,
  type PatientView,
  type PatientScope,
} from "@rikuj/care-contracts/patient-view";
import type { AttendanceView } from "@rikuj/care-contracts/scheduling-view";
/** A queue row needs both its actual patient and its own attendance, not a similar reference elsewhere. */
export function appointmentQueueRows(
  appointments: readonly AppointmentView[],
  attendances: readonly AttendanceView[],
  patients: readonly PatientView[],
  scope: PatientScope,
) {
  return patientRecordsInScope(appointments, patients, scope).map((row) => ({
    ...row,
    patientName: patientDisplayName(
      patients.find(
        (patient) =>
          patient.publicId === row.patientId &&
          patient.organizationId === row.organizationId,
      ) ?? {},
    ),
    statusLabel: appointmentState(
      row,
      attendances.some(
        (attendance) =>
          attendance.appointmentId === row.publicId &&
          attendance.patientId === row.patientId &&
          attendance.organizationId === row.organizationId &&
          attendance.facilityId === row.facilityId,
      ),
    ),
  }));
}
export type AppointmentQueueRow = ReturnType<
  typeof appointmentQueueRows
>[number];
