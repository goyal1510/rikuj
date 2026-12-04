import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  referenceRepository,
  referenceStore,
} from "../../apps/care/web/src/features/patients/reference-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const initial = [referenceStore.read(), patientStore.read()] as const;
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  referenceStore.write(structuredClone(initial[0]));
  patientStore.write(structuredClone(initial[1]));
});
afterEach(() => vi.unstubAllGlobals());
it("keeps issuer/context scoped references separate without patient matching or duplicate retry rows", () => {
  const input = {
    issuerName: "Lakeside Laboratory",
    referenceValue: "LAB-21",
    referenceSystem: "Laboratory Patient Number",
  };
  const first = referenceRepository.record(
    "SVR-PAT-00000001",
    input,
    context,
    "first",
  );
  expect(
    referenceRepository.record("SVR-PAT-00000001", input, context, "first")
      .publicId,
  ).toBe(first.publicId);
  expect(
    referenceRepository.record(
      "SVR-PAT-00000001",
      input,
      context,
      "same-source",
    ).publicId,
  ).toBe(first.publicId);
  expect(() =>
    referenceRepository.record(
      "SVR-PAT-00000001",
      { ...input, referenceValue: "LAB-22" },
      context,
      "same-source",
    ),
  ).toThrow(/Different Details/);
  const other = referenceRepository.record(
    "SVR-PAT-00000002",
    input,
    context,
    "other-person",
  );
  expect(other.publicId).not.toBe(first.publicId);
  expect(
    referenceRepository.record(
      "SVR-PAT-00000001",
      { ...input, issuerName: "Another Laboratory" },
      context,
      "other-issuer",
    ).publicId,
  ).not.toBe(first.publicId);
  expect(referenceStore.read().references).toHaveLength(3);
  expect(patientStore.read().patients).toEqual(initial[1].patients);
});
it("records attributed uncertainty without rewriting numbers, forbids absent reason/wrong scope and keeps local registration unchanged", () => {
  const row = referenceRepository.record(
    "SVR-PAT-00000001",
    { issuerName: "Lakeside", referenceValue: "LAB-21" },
    context,
    "reference",
  );
  expect(() => referenceRepository.flag(row.publicId, "", context)).toThrow(
    /Reason/,
  );
  expect(() =>
    referenceRepository.flag(row.publicId, "Conflict", {
      ...context,
      facilityId: "hospital",
    }),
  ).toThrow(/Not Available/);
  expect(() =>
    referenceRepository.flag(row.publicId, "Conflict", {
      ...context,
      actorId: "doctor",
    }),
  ).toThrow();
  referenceRepository.flag(
    row.publicId,
    "The Supplied Slip Shows A Different Name",
    context,
  );
  referenceRepository.flag(
    row.publicId,
    "The Supplied Slip Shows A Different Name",
    context,
  );
  const saved = referenceStore.read().references[0]!;
  expect(saved.referenceValue).toBe("LAB-21");
  expect(saved.reviewFlags).toHaveLength(1);
  expect(saved.reviewFlags[0]!.actorId).toBe("administrator");
  expect(patientStore.read().patients).toEqual(initial[1].patients);
});
