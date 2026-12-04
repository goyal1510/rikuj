import { expect, it } from "vitest";
import { recordedChanges } from "../../apps/care/web/src/features/setup/change-audit-projection";
import { directoryStore } from "../../apps/care/web/src/features/directories/local-repository";
import { tariffStore } from "../../apps/care/web/src/features/setup/tariff-repository";
import { calendarStore } from "../../apps/care/web/src/features/setup/calendar-repository";
import { setupStore } from "../../apps/care/web/src/features/setup/local-repository";
import { schedulingStore } from "../../apps/care/web/src/features/scheduling/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
function fixture() {
  return structuredClone({
    directory: directoryStore.read().entries,
    tariffs: tariffStore.read().tariffs,
    sessions: calendarStore.read().sessions,
    offers: setupStore.read().offers,
    appointments: schedulingStore.read().appointments,
    patients: patientStore.read().patients,
  });
}
it("links rate events to their own saved versions after the tariff is revised", () => {
  const input = fixture(),
    tariff = input.tariffs.find((row) => row.facilityId === "north")!,
    original = tariff.versions[0]!;
  tariff.versions.push({
    ...original,
    publicId: "new-version",
    version: 2,
    name: "Revised Consultation Tariff",
    state: "draft",
    recordedAt: "2026-12-04T05:00:00Z",
  });
  const rows = recordedChanges(input, context).filter(
    (row) => row.area === "Rates",
  );
  expect(rows.find((row) => row.id === original.publicId)).toMatchObject({
    recordName: original.name,
    href: `/administration/rates/${tariff.publicId}/versions/1`,
  });
  expect(rows.find((row) => row.id === "new-version")).toMatchObject({
    recordName: "Revised Consultation Tariff",
    href: `/administration/rates/${tariff.publicId}/versions/2`,
  });
  expect(
    recordedChanges(input, { ...context, facilityId: "hospital" }).some(
      (row) => row.id === "new-version",
    ),
  ).toBe(false);
});
it("requires the actual scoped patient and preserves separate close/reopen changes without rewriting source data", () => {
  const input = fixture(),
    session = input.sessions.find((row) => row.facilityId === "north")!;
  session.history = [
    { at: "2026-12-03T04:00:00Z", actorId: "administrator", closed: false },
    { at: "2026-12-03T05:00:00Z", actorId: "administrator", closed: true },
  ];
  const patient = input.patients.find((row) =>
    row.facilityIds.includes("north"),
  )!;
  input.appointments.push({
    publicId: "appointment-check",
    organizationId: "savera",
    facilityId: "north",
    timezone: "Asia/Kolkata",
    revision: 1,
    state: "confirmed",
    patientId: patient.publicId,
    service: "Review",
    clinicianId: "doctor",
    localDate: "2026-12-04",
    localTime: "12:00",
    changes: [
      { at: "2026-12-04T06:30:00Z", actorId: "reception", kind: "confirmed" },
    ],
  });
  const before = structuredClone(input),
    rows = recordedChanges(input, context);
  expect(
    rows.find((row) => row.id === "appointment-check/0")?.recordName,
  ).toContain(patient.recordedName);
  expect(rows.find((row) => row.id === `${session.publicId}/0`)?.action).toBe(
    "Closed For Bookings",
  );
  expect(rows.find((row) => row.id === `${session.publicId}/1`)?.action).toBe(
    "Reopened For Bookings",
  );
  expect(input).toEqual(before);
  input.patients = input.patients.filter(
    (row) => row.publicId !== patient.publicId,
  );
  expect(
    recordedChanges(input, context).some(
      (row) => row.id === "appointment-check/0",
    ),
  ).toBe(false);
});
