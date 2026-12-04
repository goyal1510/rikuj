import { expect, it } from "vitest";
import { clinicalQueueRows } from "../../apps/care/web/src/features/clinical/clinical-queue-projection";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import type { AttendanceView } from "../../packages/contracts/care/src/scheduling-view";
import type { ConsultationView } from "../../packages/contracts/care/src/clinical-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "doctor",
};
const arrival: AttendanceView = {
  publicId: "arrival",
  organizationId: "savera",
  facilityId: "north",
  patientId: "SVR-PAT-00000001",
  entryRoute: "walk_in",
  recordedAt: "2026-12-02T04:00:00Z",
  recordedBy: "reception",
  routedAt: "2026-12-02T04:10:00Z",
  clinicianId: "doctor",
  destination: "General Consultation",
};
it("uses actual clinic patient and assigned doctor scope without borrowing a consultation from another patient", () => {
  const input = {
    attendances: [
      arrival,
      { ...arrival, publicId: "missing-patient", patientId: "missing" },
      { ...arrival, publicId: "other-doctor", clinicianId: "another-doctor" },
      { ...arrival, publicId: "other-site", facilityId: "hospital" },
    ],
    patients: patientStore.read().patients,
    consultations: [
      {
        publicId: "wrong-patient",
        organizationId: "savera",
        facilityId: "north",
        patientId: "SVR-PAT-00000002",
        attendanceId: arrival.publicId,
        clinicianId: "doctor",
        startedAt: "2026-12-02T04:15:00Z",
        notes: [],
      },
    ],
  };
  const original = structuredClone(input),
    rows = clinicalQueueRows(input, context);
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({
    patientName: "Asha Sharma",
    stateLabel: "Waiting",
    contact: undefined,
  });
  expect(
    clinicalQueueRows(input, { ...context, actorId: "administrator" }),
  ).toHaveLength(2);
  expect(input).toEqual(original);
});
it("keeps start, latest note/signature and recorded departure as different source facts", () => {
  const contact: ConsultationView = {
    publicId: "contact",
    organizationId: "savera",
    facilityId: "north",
    patientId: arrival.patientId,
    attendanceId: arrival.publicId,
    clinicianId: "doctor",
    startedAt: "2026-12-02T04:15:00Z",
    notes: [],
  };
  const sources = {
    attendances: [arrival],
    patients: patientStore.read().patients,
    consultations: [contact],
  };
  expect(clinicalQueueRows(sources, context)[0]?.stateLabel).toBe("Started");
  contact.notes.push({
    publicId: "note",
    version: 1,
    bodyText: "Recorded note",
    kind: "consultation",
    authorId: "doctor",
    authoredAt: "2026-12-02T04:20:00Z",
  });
  expect(clinicalQueueRows(sources, context)[0]?.stateLabel).toBe("Draft");
  contact.notes[0]!.attestation = {
    actorId: "doctor",
    at: "2026-12-02T04:25:00Z",
  };
  expect(clinicalQueueRows(sources, context)[0]?.stateLabel).toBe("Signed");
  contact.notes.push({
    ...contact.notes[0]!,
    publicId: "addendum",
    version: 2,
    kind: "addendum",
    attestation: undefined,
  });
  expect(clinicalQueueRows(sources, context)[0]?.stateLabel).toBe("Draft");
  expect(contact.notes[0]!.attestation).toBeDefined();
  expect(
    clinicalQueueRows(
      {
        ...sources,
        consultations: [],
        attendances: [{ ...arrival, departedAt: "2026-12-02T05:00:00Z" }],
      },
      context,
    )[0]?.stateLabel,
  ).toBe("Departure Recorded");
});
