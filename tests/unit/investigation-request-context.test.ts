import { expect, it } from "vitest";
import type { ConsultationView } from "../../packages/contracts/care/src/clinical-view";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import {
  clinicalCaptureHref,
  clinicalCapturePreset,
} from "../../apps/care/web/src/features/clinical/capture-context";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "doctor",
};
const patients = patientStore.read().patients;
const contact: ConsultationView = {
  publicId: "own-contact",
  organizationId: "savera",
  facilityId: "north",
  patientId: "SVR-PAT-00000002",
  attendanceId: "arrival",
  clinicianId: "doctor",
  startedAt: "2026-12-04T04:00:00Z",
  notes: [],
};
it("builds selection hints without changing the scoped source records", () => {
  const before = structuredClone(patients);
  expect(clinicalCapturePreset({}, context, patients, [contact])).toEqual({
    patientId: "",
    consultationId: "",
  });
  expect(
    clinicalCapturePreset(
      { consultation: contact.publicId },
      context,
      patients,
      [contact],
    ),
  ).toEqual({ patientId: contact.patientId, consultationId: contact.publicId });
  expect(
    clinicalCapturePreset({ patient: contact.patientId }, context, patients, [
      contact,
    ]),
  ).toEqual({ patientId: contact.patientId, consultationId: "" });
  const url = new URL(
    clinicalCaptureHref("clinical.investigationNew", {
      patientId: contact.patientId,
      consultationId: contact.publicId,
    }),
    "http://localhost",
  );
  expect(url.pathname).toBe("/clinical/investigations/new");
  expect(url.searchParams.get("patient")).toBe(contact.patientId);
  expect(url.searchParams.get("consultation")).toBe(contact.publicId);
  const prescriptionUrl = new URL(
    clinicalCaptureHref("clinical.prescriptionNew", {
      patientId: contact.patientId,
      consultationId: contact.publicId,
    }),
    "http://localhost",
  );
  expect(prescriptionUrl.pathname).toBe("/clinical/prescriptions/new");
  expect(prescriptionUrl.searchParams.get("consultation")).toBe(
    contact.publicId,
  );
  const workUrl = new URL(
    clinicalCaptureHref("clinical.workNew", {
      patientId: contact.patientId,
      consultationId: contact.publicId,
    }),
    "http://localhost",
  );
  expect(workUrl.pathname).toBe("/clinical/performed-work/new");
  expect(workUrl.searchParams.get("patient")).toBe(contact.patientId);
  const planUrl = new URL(
    clinicalCaptureHref("clinical.planNew", {
      patientId: contact.patientId,
      consultationId: contact.publicId,
    }),
    "http://localhost",
  );
  expect(planUrl.pathname).toBe("/clinical/plans/new");
  expect(planUrl.searchParams.get("consultation")).toBe(contact.publicId);
  expect(patients).toEqual(before);
});
it("rejects unknown, mismatched, other-doctor and other-clinic source hints instead of falling back", () => {
  for (const query of [
    { patient: "unknown" },
    { consultation: "missing" },
    { patient: "SVR-PAT-00000001", consultation: contact.publicId },
    { patient: "" },
  ])
    expect(
      clinicalCapturePreset(query, context, patients, [contact]),
    ).toBeUndefined();
  expect(
    clinicalCapturePreset(
      { consultation: contact.publicId },
      context,
      patients,
      [{ ...contact, clinicianId: "another" }],
    ),
  ).toBeUndefined();
  expect(
    clinicalCapturePreset(
      { consultation: contact.publicId },
      { ...context, facilityId: "hospital" },
      patients,
      [contact],
    ),
  ).toBeUndefined();
});
