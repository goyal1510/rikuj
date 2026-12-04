import { expect, it } from "vitest";
import { myDayProjection } from "../../apps/care/web/src/features/start/my-day-projection";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import type {
  AppointmentView,
  AttendanceView,
} from "../../packages/contracts/care/src/scheduling-view";
import type { ConsultationView } from "../../packages/contracts/care/src/clinical-view";
const scope = { organizationId: "savera", facilityId: "north" };
const patients = patientStore.read().patients;
const patientId = patients.find(
  (row) => row.organizationId === "savera" && row.facilityIds.includes("north"),
)!.publicId;
const appointment: AppointmentView = {
  ...scope,
  publicId: "appointment",
  patientId,
  clinicianId: "doctor",
  service: "Consultation",
  localDate: "2026-12-04",
  localTime: "10:00",
  timezone: "Asia/Kolkata",
  revision: 1,
  state: "confirmed",
  changes: [],
};
const attendance: AttendanceView = {
  ...scope,
  publicId: "attendance",
  patientId,
  entryRoute: "walk_in",
  recordedAt: "2026-12-04T04:30:00Z",
  recordedBy: "reception",
  destination: "Consultation",
  clinicianId: "doctor",
};
const consultation: ConsultationView = {
  ...scope,
  publicId: "consultation",
  patientId,
  attendanceId: attendance.publicId,
  clinicianId: "doctor",
  startedAt: "2026-12-04T04:45:00Z",
  notes: [],
};
it("keeps dashboard appointments, arrivals and notes within actual patient scope and the configured day", () => {
  const input = {
    patients,
    appointments: [
      appointment,
      { ...appointment, publicId: "cancelled", state: "cancelled" as const },
      { ...appointment, publicId: "another-date", localDate: "2026-12-05" },
    ],
    attendances: [attendance],
    consultations: [consultation],
  };
  const before = structuredClone(input);
  expect(myDayProjection(input, scope, "2026-12-04").appointments).toEqual([
    appointment,
  ]);
  const moved = patients.map((row) =>
    row.publicId === patientId ? { ...row, facilityIds: ["hospital"] } : row,
  );
  expect(
    myDayProjection({ ...input, patients: moved }, scope, "2026-12-04"),
  ).toMatchObject({
    appointments: [],
    arrivals: [],
    contacts: [],
    unsigned: [],
    waiting: [],
  });
  expect(
    myDayProjection(input, { ...scope, facilityId: "hospital" }, "2026-12-04")
      .appointments,
  ).toEqual([]);
  expect(input).toEqual(before);
});
it("does not count a documented departure as waiting or let another patient's contact clear the arrival", () => {
  const otherPatientId = patients.find(
    (row) =>
      row.publicId !== patientId &&
      row.organizationId === "savera" &&
      row.facilityIds.includes("north"),
  )!.publicId;
  const input = {
    patients,
    appointments: [],
    attendances: [
      attendance,
      {
        ...attendance,
        publicId: "departed",
        departedAt: "2026-12-04T05:00:00Z",
      },
    ],
    consultations: [{ ...consultation, patientId: otherPatientId }],
  };
  expect(myDayProjection(input, scope, "2026-12-04").waiting).toEqual([
    attendance,
  ]);
  expect(
    myDayProjection(
      { ...input, consultations: [consultation] },
      scope,
      "2026-12-04",
    ).waiting,
  ).toEqual([]);
});
