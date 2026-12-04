import {
  patientRecordsInScope,
  type PatientView,
  type PatientScope,
} from "@rikuj/care-contracts/patient-view";
import type {
  AppointmentView,
  AttendanceView,
} from "@rikuj/care-contracts/scheduling-view";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
/** Scoped fictional dashboard population; waiting does not assert clinical priority or a service-time calculation. */
export function myDayProjection(
  input: {
    patients: readonly PatientView[];
    appointments: readonly AppointmentView[];
    attendances: readonly AttendanceView[];
    consultations: readonly ConsultationView[];
  },
  scope: PatientScope,
  operatingDate: string,
) {
  const patients = input.patients.filter(
    (patient) =>
      patient.organizationId === scope.organizationId &&
      patient.facilityIds.includes(scope.facilityId),
  );
  const appointments = patientRecordsInScope(
    input.appointments,
    patients,
    scope,
  ).filter(
    (row) => row.localDate === operatingDate && row.state !== "cancelled",
  );
  const arrivals = patientRecordsInScope(
    input.attendances,
    patients,
    scope,
  ).filter((row) => !row.departedAt);
  const contacts = patientRecordsInScope(input.consultations, patients, scope);
  const unsigned = contacts.filter(
    (row) => row.notes.length > 0 && !row.notes.at(-1)?.attestation,
  );
  const waiting = arrivals.filter(
    (row) =>
      !contacts.some(
        (contact) =>
          contact.attendanceId === row.publicId &&
          contact.patientId === row.patientId,
      ),
  );
  return { patients, appointments, arrivals, contacts, unsigned, waiting };
}
