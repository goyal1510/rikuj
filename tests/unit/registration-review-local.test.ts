import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  registrationReviewItems,
  registrationReviewStore,
  recordRegistrationReview,
} from "../../apps/care/web/src/features/patients/registration-review-repository";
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
const initial = [
  registrationReviewStore.read(),
  referenceStore.read(),
  patientStore.read(),
] as const;
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  registrationReviewStore.write(structuredClone(initial[0]));
  referenceStore.write(structuredClone(initial[1]));
  patientStore.write(structuredClone(initial[2]));
});
afterEach(() => vi.unstubAllGlobals());
it("binds review to the exact current source, preserves notes and rejects stale/scope changes without merging or clearing source flags", () => {
  const reference = referenceRepository.record(
    "SVR-PAT-00000001",
    { issuerName: "Lakeside", referenceValue: "21" },
    context,
    "source",
  );
  referenceRepository.flag(reference.publicId, "Spelling Differs", context);
  const item = registrationReviewItems(context).find(
    (row) => row.id === `reference/${reference.publicId}`,
  )!;
  expect(() =>
    recordRegistrationReview(item.id, item.basis, "", context),
  ).toThrow(/Enter/);
  recordRegistrationReview(
    item.id,
    item.basis,
    "Clarification Requested",
    context,
  );
  recordRegistrationReview(
    item.id,
    item.basis,
    "Clarification Requested",
    context,
  );
  expect(registrationReviewStore.read().notes).toHaveLength(1);
  referenceRepository.flag(
    reference.publicId,
    "Date Of Birth Also Differs",
    context,
  );
  expect(() =>
    recordRegistrationReview(item.id, item.basis, "Old Review", context),
  ).toThrow(/Source Details Changed/);
  expect(() =>
    recordRegistrationReview(item.id, item.basis, "Wrong Site", {
      ...context,
      facilityId: "hospital",
    }),
  ).toThrow(/Not Available/);
  const updated = registrationReviewItems(context).find(
    (row) => row.id === item.id,
  )!;
  expect(updated.basis).not.toBe(item.basis);
  expect(referenceStore.read().references[0]!.reviewFlags).toHaveLength(2);
  expect(patientStore.read().patients).toEqual(initial[2].patients);
});
