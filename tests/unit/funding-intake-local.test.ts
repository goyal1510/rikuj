import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  fundingIntakeStore,
  saveFundingIntake,
} from "../../apps/care/web/src/features/finance/funding-intake-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { directoryStore } from "../../apps/care/web/src/features/directories/local-repository";
import { documentStore } from "../../apps/care/web/src/features/documents/local-repository";
import { fundingIntakeSchema } from "../../packages/contracts/care/src/funding-intake-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const initial = [
  fundingIntakeStore.read(),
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
  fundingIntakeStore.write(structuredClone(initial[0]));
  patientStore.write(structuredClone(initial[1]));
  directoryStore.write(structuredClone(initial[2]));
  documentStore.write({
    version: 1,
    next: 2,
    documents: [
      {
        publicId: "DOC-1",
        organizationId: "savera",
        facilityId: "north",
        patientId: "SVR-PAT-00000002",
        name: "evidence.txt",
        type: "text/plain",
        size: 10,
        hash: "unused",
        purpose: "Source Evidence",
        at: "2026-12-02T04:00:00Z",
        actorId: "administrator",
        blobKey: "unused",
        commandId: "doc",
      },
    ],
  });
});
afterEach(() => vi.unstubAllGlobals());
const input = {
  name: "Supplied Family Arrangement",
  arrangementTypeText: "Insurance",
  policyReference: "POL-21",
  memberReference: "MEM-7",
  sourceContext:
    "Patient Supplied A Card; Terms And Entitlement Have Not Been Verified",
};
it("keeps multiple arrangements and immutable supplied revisions without inventing verification, priority or liability", () => {
  const first = saveFundingIntake("SVR-PAT-00000001", input, context, "first");
  expect(
    saveFundingIntake("SVR-PAT-00000001", input, context, "first").publicId,
  ).toBe(first.publicId);
  const revised = saveFundingIntake(
    "SVR-PAT-00000001",
    { ...input, memberReference: "MEM-8" },
    context,
    "revision",
    first.publicId,
    1,
  );
  expect(revised.versions[0]!.data.memberReference).toBe("MEM-7");
  expect(revised.versions[1]!.data.memberReference).toBe("MEM-8");
  expect(() =>
    saveFundingIntake(
      "SVR-PAT-00000001",
      input,
      context,
      "stale",
      first.publicId,
      1,
    ),
  ).toThrow(/Changed/);
  const other = saveFundingIntake(
    "SVR-PAT-00000001",
    { ...input, name: "Employer Letter", arrangementTypeText: "Employer" },
    context,
    "employer",
  );
  expect(other.publicId).not.toBe(first.publicId);
  expect(fundingIntakeStore.read().arrangements).toHaveLength(2);
  expect(patientStore.read().patients).toEqual(initial[1].patients);
  expect(revised.versions[1]).not.toHaveProperty("verified");
  expect(revised.versions[1]).not.toHaveProperty("patientLiability");
});
it("validates supplied dates and exact source links, keeping unknown periods optional", () => {
  expect(fundingIntakeSchema.safeParse(input).success).toBe(true);
  expect(
    fundingIntakeSchema.safeParse({
      ...input,
      sourceFrom: "2026-12-02",
      sourceThrough: "2026-12-02",
    }).success,
  ).toBe(true);
  expect(
    fundingIntakeSchema.safeParse({
      ...input,
      sourceFrom: "2026-12-02",
      sourceThrough: "2026-12-01",
    }).success,
  ).toBe(false);
  expect(() =>
    saveFundingIntake(
      "SVR-PAT-00000001",
      { ...input, documentId: "DOC-1" },
      context,
      "wrong-patient-document",
    ),
  ).toThrow(/Different Patient/);
  expect(() =>
    saveFundingIntake(
      "SVR-PAT-00000001",
      { ...input, fundingPartyId: "NONEXISTENT" },
      context,
      "wrong-party",
    ),
  ).toThrow(/Not In This Workspace/);
  expect(() =>
    saveFundingIntake(
      "SVR-PAT-00000001",
      input,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow();
});
