import { afterEach, beforeEach, expect, it, vi } from "vitest";
import {
  patientRegistrationSchema,
  registrationFromPatient,
} from "../../packages/contracts/care/src/patient-view";
import {
  patientRepository,
  patientStore,
} from "../../apps/care/web/src/features/patients/local-repository";

const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const initial = patientStore.read();
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  patientStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
it("accepts uncertain particulars without inventing birth, contact or age information", () => {
  expect(
    patientRegistrationSchema.parse({
      identityDescription: "Person Accompanied By Neighbour",
    }).dateOfBirth,
  ).toBeUndefined();
  expect(patientRegistrationSchema.safeParse({}).success).toBe(false);
  expect(
    patientRegistrationSchema.safeParse({
      recordedName: "Asha",
      reportedAge: 30,
    }).success,
  ).toBe(false);
  expect(
    patientRegistrationSchema.safeParse({
      recordedName: "Asha",
      reportedAge: 30,
      reportedAgeUnit: "years",
      ageSourceText: "Reported By Patient",
    }).success,
  ).toBe(true);
  expect(
    patientRegistrationSchema.safeParse({
      recordedName: "Asha",
      contactPhone: "9000000000",
    }).success,
  ).toBe(false);
  expect(
    patientRegistrationSchema.safeParse({
      recordedName: "Asha",
      dateOfBirth: "2026-02-30",
    }).success,
  ).toBe(false);
  expect(
    patientRegistrationSchema.safeParse({ recordedName: "Asha", unknown: "x" })
      .success,
  ).toBe(false);
});
it("registers one scoped patient before any booking, with purpose-specific related people and safe retry", () => {
  const input = patientRegistrationSchema.parse({
    recordedName: "Mira Sen",
    relatedPeople: [
      {
        recordedName: "Ravi Sen",
        relationshipText: "Husband",
        purpose: "Appointment Contact",
      },
    ],
  });
  const before = patientRepository.list(context).length;
  const saved = patientRepository.create(input, context, "new-mira");
  expect(patientRepository.create(input, context, "new-mira").publicId).toBe(
    saved.publicId,
  );
  expect(patientRepository.list(context)).toHaveLength(before + 1);
  expect(saved.relatedPeople[0]?.purpose).toBe("Appointment Contact");
  expect(
    patientRepository.get(
      { organizationId: "savera", facilityId: "hospital" },
      saved.publicId,
    ),
  ).toBeUndefined();
  expect(
    patientRepository.get(
      { organizationId: "riverbend", facilityId: "riverbend" },
      saved.publicId,
    ),
  ).toBeUndefined();
  expect(() =>
    patientRepository.create(
      { ...input, recordedName: "Different" },
      context,
      "new-mira",
    ),
  ).toThrow(/Different Changes/);
  expect(() =>
    patientRepository.create(
      input,
      { ...context, facilityId: "riverbend" },
      "wrong-site",
    ),
  ).toThrow(/Invalid Registration/);
});
it("preserves the previous revision, clears removed fields and rejects stale edits", () => {
  const saved = patientRepository.create(
    patientRegistrationSchema.parse({
      recordedName: "Mira",
      email: "mira@example.test",
    }),
    context,
    "create",
  );
  const input = patientRegistrationSchema.parse({ recordedName: "Mira Sen" });
  const updated = patientRepository.update(
    saved.publicId,
    input,
    context,
    1,
    "edit",
  );
  expect(updated.revision).toBe(2);
  expect(updated.email).toBeUndefined();
  expect(registrationFromPatient(updated).recordedName).toBe("Mira Sen");
  expect(
    patientRepository.update(saved.publicId, input, context, 1, "edit")
      .revision,
  ).toBe(2);
  expect(() =>
    patientRepository.update(saved.publicId, input, context, 1, "stale"),
  ).toThrow(/Record Changed/);
  expect(patientStore.read().history).toHaveLength(2);
  expect(patientStore.read().history[1]?.before?.email).toBe(
    "mira@example.test",
  );
  expect(() =>
    patientRepository.update(
      saved.publicId,
      input,
      { ...context, facilityId: "hospital" },
      2,
      "cross-site",
    ),
  ).toThrow(/Not Found/);
});
