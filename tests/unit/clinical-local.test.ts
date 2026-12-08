import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  clinicalRepository as repo,
  clinicalStore,
} from "../../apps/care/web/src/features/clinical/local-repository";
import {
  schedulingRepository,
  schedulingStore,
} from "../../apps/care/web/src/features/scheduling/local-repository";
import { consultationArrival } from "../../apps/care/web/src/features/clinical/consultation-arrival";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const reception = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "reception",
};
const doctor = { ...reception, actorId: "doctor" };
const initial = clinicalStore.read();
const scheduleInitial = schedulingStore.read();
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  clinicalStore.write(structuredClone(initial));
  schedulingStore.write(structuredClone(scheduleInitial));
});
afterEach(() => vi.unstubAllGlobals());
function arrive() {
  return schedulingRepository.arrive(
    {
      patientId: "SVR-PAT-00000001",
      clinicianId: "doctor",
      destination: "General Consultation",
    },
    reception,
    "arrival",
  );
}
it("links a consultation only to its recorded scoped arrival, never another attendance for the same patient", () => {
  const arrival = arrive();
  schedulingRepository.route(arrival.publicId, reception);
  const contact = repo.start(arrival.publicId, doctor);
  const patients = patientStore.read().patients;
  const other = { ...arrival, publicId: "other-arrival" };
  const before = structuredClone({
    clinical: clinicalStore.read(),
    scheduling: schedulingStore.read(),
  });
  expect(
    consultationArrival(contact, [other, arrival], patients, doctor),
  ).toEqual(arrival);
  for (const invalid of [
    [other],
    [{ ...arrival, patientId: "other-patient" }],
    [{ ...arrival, facilityId: "hospital" }],
    [{ ...arrival, organizationId: "another-business" }],
  ])
    expect(
      consultationArrival(contact, invalid, patients, doctor),
    ).toBeUndefined();
  expect(consultationArrival(contact, [arrival], [], doctor)).toBeUndefined();
  expect(
    consultationArrival(contact, [arrival], patients, {
      ...doctor,
      facilityId: "hospital",
    }),
  ).toBeUndefined();
  expect(
    consultationArrival(
      { ...contact, organizationId: "another-business" },
      [arrival],
      patients,
      doctor,
    ),
  ).toBeUndefined();
  expect({
    clinical: clinicalStore.read(),
    scheduling: schedulingStore.read(),
  }).toEqual(before);
});
it("starts only routed work for the actual doctor, returning the same intended contact on retry", () => {
  const arrival = arrive();
  expect(() => repo.start(arrival.publicId, doctor)).toThrow(/Routing/);
  schedulingRepository.route(arrival.publicId, reception);
  expect(() => repo.start(arrival.publicId, reception)).toThrow(
    /Assigned Doctor/,
  );
  const contact = repo.start(arrival.publicId, doctor);
  expect(repo.start(arrival.publicId, doctor).publicId).toBe(contact.publicId);
  expect(() =>
    repo.start(arrival.publicId, { ...doctor, facilityId: "hospital" }),
  ).toThrow(/Not Found/);
  expect(clinicalStore.read().consultations).toHaveLength(1);
});
it("signs only the exact latest saved version and preserves the original through an addendum", () => {
  const arrival = arrive();
  schedulingRepository.route(arrival.publicId, reception);
  const contact = repo.start(arrival.publicId, doctor);
  expect(() =>
    repo.save(
      contact.publicId,
      { bodyText: " ", kind: "consultation" },
      0,
      doctor,
      "empty",
    ),
  ).toThrow(/Enter A Note/);
  const original = repo.save(
    contact.publicId,
    { bodyText: "Patient Reported A Concern", kind: "consultation" },
    0,
    doctor,
    "draft1",
  );
  expect(
    repo.save(
      contact.publicId,
      { bodyText: original.bodyText, kind: "consultation" },
      0,
      doctor,
      "draft1",
    ).publicId,
  ).toBe(original.publicId);
  const latest = repo.save(
    contact.publicId,
    { bodyText: "Corrected Draft Before Signing", kind: "consultation" },
    1,
    doctor,
    "draft2",
  );
  expect(() =>
    repo.sign(contact.publicId, original.publicId, doctor, "signold"),
  ).toThrow(/Newer Draft/);
  expect(() =>
    repo.save(
      contact.publicId,
      { bodyText: "Stale", kind: "consultation" },
      1,
      doctor,
      "stale",
    ),
  ).toThrow(/Note Changed/);
  const signed = repo.sign(contact.publicId, latest.publicId, doctor, "sign");
  expect(
    repo.sign(contact.publicId, latest.publicId, doctor, "sign").attestation,
  ).toEqual(signed.attestation);
  expect(() =>
    repo.save(
      contact.publicId,
      { bodyText: "Overwrite", kind: "consultation" },
      2,
      doctor,
      "overwrite",
    ),
  ).toThrow(/Addendum/);
  expect(() =>
    repo.save(
      contact.publicId,
      { bodyText: "Correction", kind: "addendum" },
      2,
      doctor,
      "noreason",
    ),
  ).toThrow(/Reason/);
  const addendum = repo.save(
    contact.publicId,
    {
      bodyText: "Additional Source Information",
      kind: "addendum",
      reason: "Later Clarification",
    },
    2,
    doctor,
    "addendum",
  );
  repo.sign(contact.publicId, addendum.publicId, doctor, "sign-addendum");
  const notes = clinicalStore.read().consultations[0]!.notes;
  expect(notes).toHaveLength(3);
  expect(notes[1]?.bodyText).toBe("Corrected Draft Before Signing");
  expect(notes[1]?.attestation).toEqual(signed.attestation);
  expect(notes[2]?.previousVersionId).toBe(latest.publicId);
});

it("records actual note/signature capture actors separately and preserves legacy metadata on replay", () => {
  const arrival = arrive();
  schedulingRepository.route(arrival.publicId, reception);
  const c = repo.start(arrival.publicId, doctor);
  const note = repo.save(
    c.publicId,
    { bodyText: "Documentary note for local review", kind: "consultation" },
    0,
    doctor,
    "recording-meta",
  );
  expect(note.recordedBy).toBe(doctor.actorId);
  expect(note.recordedAt).toBe(note.authoredAt);
  const signed = repo.sign(c.publicId, note.publicId, doctor, "sign-meta");
  expect(signed.attestation).toMatchObject({
    actorId: doctor.actorId,
    recordedBy: doctor.actorId,
  });
  expect(signed.attestation!.recordedAt).toBe(signed.attestation!.at);
  const before = structuredClone(clinicalStore.read());
  expect(repo.sign(c.publicId, note.publicId, doctor, "sign-meta")).toEqual(
    signed,
  );
  expect(clinicalStore.read()).toEqual(before);
  const legacy = { ...signed };
  delete legacy.recordedAt;
  delete legacy.recordedBy;
  legacy.attestation = { actorId: doctor.actorId, at: signed.attestation!.at };
  clinicalStore.write({
    ...before,
    consultations: before.consultations.map((row) =>
      row.publicId === c.publicId ? { ...row, notes: [legacy] } : row,
    ),
  });
  const old = structuredClone(clinicalStore.read());
  expect(
    repo.sign(c.publicId, note.publicId, doctor, "legacy-no-backfill"),
  ).toEqual(legacy);
  expect(clinicalStore.read()).toEqual(old);
});
