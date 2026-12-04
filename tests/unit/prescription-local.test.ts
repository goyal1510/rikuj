import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  prescriptionStore,
  prescriptionRepository,
  prescriptionInput,
} from "../../apps/care/web/src/features/clinical/prescription-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { directoryStore } from "../../apps/care/web/src/features/directories/local-repository";
import { prescriptionInputSchema } from "../../packages/contracts/care/src/prescription-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "doctor",
};
const initial = [
  prescriptionStore.read(),
  patientStore.read(),
  directoryStore.read(),
] as const;
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  prescriptionStore.write(structuredClone(initial[0]));
  patientStore.write(structuredClone(initial[1]));
  directoryStore.write(structuredClone(initial[2]));
});
afterEach(() => vi.unstubAllGlobals());
const input = {
  patientId: "SVR-PAT-00000001",
  authoredOn: "2026-12-02",
  items: [
    {
      medicationText: "Prescribed Item A",
      directionsText:
        "Directions Transcribed From The Prescriber's Instruction",
      quantity: "4.123456",
      quantityUnit: "Source Unit",
    },
  ],
};
it("requires exact draft review and retains issued content while a revised draft is prepared and issued", () => {
  const first = prescriptionRepository.save(input, context, "draft");
  expect(first.versions[0]!.issued).toBeUndefined();
  expect(() =>
    prescriptionRepository.issue(
      first.publicId,
      1,
      false,
      context,
      "unreviewed",
    ),
  ).toThrow(/Review This Exact Draft/);
  const issued = prescriptionRepository.issue(
    first.publicId,
    1,
    true,
    context,
    "issue",
  );
  expect(issued.versions[0]!.issued?.actorId).toBe("doctor");
  const original = structuredClone(issued.versions[0]!);
  const revision = prescriptionInput(issued);
  revision.revisionReason = "The Source Directions Were Clarified";
  revision.items[0]!.directionsText =
    "Clarified Directions From The Same Prescriber";
  const revised = prescriptionRepository.save(
    revision,
    context,
    "revise",
    issued.publicId,
    1,
  );
  expect(revised.versions[0]).toEqual(original);
  expect(revised.versions[1]!.issued).toBeUndefined();
  expect(revised.versions[1]!.data.items[0]!.lineId).toBe(
    original.data.items[0]!.lineId,
  );
  expect(() =>
    prescriptionRepository.issue(first.publicId, 1, true, context, "old-draft"),
  ).toThrow(/Newer Draft/);
  const latest = prescriptionRepository.issue(
    first.publicId,
    2,
    true,
    context,
    "issue-revised",
  );
  expect(latest.versions.filter((version) => version.issued)).toHaveLength(2);
  expect(latest.versions[0]).toEqual(original);
  expect(
    prescriptionRepository.issue(
      first.publicId,
      2,
      true,
      context,
      "issue-revised",
    ).versions,
  ).toHaveLength(2);
  expect(prescriptionStore.read().prescriptions).toHaveLength(1);
});
it("rejects stale, cross-subject/site and unauthorised changes, validates quantity units and preserves manual decimal text", () => {
  const first = prescriptionRepository.save(input, context, "first");
  expect(first.versions[0]!.data.items[0]!.quantity).toBe("4.123456");
  expect(() =>
    prescriptionRepository.save(input, context, "stale", first.publicId, 0),
  ).toThrow(/Changed/);
  expect(() =>
    prescriptionRepository.save(
      {
        ...input,
        patientId: "SVR-PAT-00000002",
        revisionReason: "Wrong Subject",
      },
      context,
      "other",
      first.publicId,
      1,
    ),
  ).toThrow(/Another Patient/);
  expect(() =>
    prescriptionRepository.issue(
      first.publicId,
      1,
      true,
      { ...context, facilityId: "hospital" },
      "site",
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    prescriptionRepository.issue(
      first.publicId,
      1,
      true,
      { ...context, actorId: "administrator" },
      "admin",
    ),
  ).toThrow(/Authoring Doctor/);
  expect(
    prescriptionInputSchema.safeParse({
      ...input,
      items: [{ ...input.items[0], quantityUnit: undefined }],
    }).success,
  ).toBe(false);
  expect(
    prescriptionInputSchema.safeParse({
      ...input,
      items: [{ ...input.items[0], directionsText: "" }],
    }).success,
  ).toBe(false);
});
