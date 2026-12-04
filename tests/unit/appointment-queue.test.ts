import { expect, it } from "vitest";
import { appointmentQueueRows } from "../../apps/care/web/src/features/scheduling/presentation";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import type {
  AppointmentView,
  AttendanceView,
} from "../../packages/contracts/care/src/scheduling-view";
const scope = { organizationId: "savera", facilityId: "north" };
const appointment: AppointmentView = {
  ...scope,
  publicId: "appointment",
  patientId: "SVR-PAT-00000001",
  clinicianId: "doctor",
  localDate: "2026-12-04",
  localTime: "10:00",
  service: "General Consultation",
  state: "confirmed",
  timezone: "Asia/Kolkata",
  changes: [],
  revision: 1,
};
const attendance: AttendanceView = {
  ...scope,
  publicId: "arrival",
  patientId: appointment.patientId,
  appointmentId: appointment.publicId,
  entryRoute: "booked",
  destination: "General Consultation",
  clinicianId: "doctor",
  recordedAt: "2026-12-04T04:00:00Z",
  recordedBy: "administrator",
};
it("requires the actual clinic patient, retaining names without changing source records", () => {
  const appointments = [
      appointment,
      { ...appointment, publicId: "orphan", patientId: "missing" },
      { ...appointment, publicId: "other-site", facilityId: "hospital" },
    ],
    before = structuredClone(appointments);
  const rows = appointmentQueueRows(
    appointments,
    [],
    patientStore.read().patients,
    scope,
  );
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({
    patientName: "Asha Sharma",
    statusLabel: "Confirmed",
  });
  expect(appointments).toEqual(before);
});
it("uses the appointment's own patient and clinic attendance while retaining cancellation", () => {
  const patients = patientStore.read().patients;
  const wrong = [
    { ...attendance, patientId: "SVR-PAT-00000002" },
    { ...attendance, facilityId: "hospital" },
  ];
  expect(
    appointmentQueueRows([appointment], wrong, patients, scope)[0]?.statusLabel,
  ).toBe("Confirmed");
  expect(
    appointmentQueueRows([appointment], [attendance], patients, scope)[0]
      ?.statusLabel,
  ).toBe("Checked In");
  expect(
    appointmentQueueRows(
      [{ ...appointment, state: "cancelled" }],
      [attendance],
      patients,
      scope,
    )[0]?.statusLabel,
  ).toBe("Cancelled");
});
