import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  planStore,
  savePlan,
  planInput,
} from "../../apps/care/web/src/features/clinical/plan-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { directoryStore } from "../../apps/care/web/src/features/directories/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "doctor",
};
const initial = [
  planStore.read(),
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
  planStore.write(structuredClone(initial[0]));
  patientStore.write(structuredClone(initial[1]));
  directoryStore.write(structuredClone(initial[2]));
});
afterEach(() => vi.unstubAllGlobals());
const input = {
  patientId: "SVR-PAT-00000001",
  title: "Proposed Care",
  items: [
    { name: "Proposed Work A", targetText: "Source Target A" },
    { name: "Proposed Work B", targetText: "Source Target B" },
  ],
};
it("preserves unchanged item versions and explicit replaced future intent without duplicating old records or producing performed work", () => {
  const first = savePlan(input, context, "first");
  const original = structuredClone(first.versions[0]!);
  const revision = planInput(first);
  revision.revisionReason = "The Proposed Future Work Changed";
  revision.items[1] = {
    name: "Revised Future Work B",
    replacesIntentId: original.items[1]!.intentId,
    targetText: "Revised Source Target B",
  };
  const next = savePlan(revision, context, "revision", first.publicId, 1);
  expect(next.publicId).toBe(first.publicId);
  expect(next.versions).toHaveLength(2);
  expect(next.versions[0]).toEqual(original);
  const latest = next.versions[1]!;
  expect(latest.items[0]).toEqual(original.items[0]);
  expect(latest.items[1]!.intentId).not.toBe(original.items[1]!.intentId);
  expect(latest.items[1]!.replacesIntentId).toBe(original.items[1]!.intentId);
  expect(
    savePlan(revision, context, "revision", first.publicId, 1).versions,
  ).toHaveLength(2);
  expect(planStore.read().plans).toHaveLength(1);
  expect(latest).not.toHaveProperty("performed");
  expect(latest).not.toHaveProperty("consent");
});
it("keeps a revised description on the same intent as a new item version and rejects stale, invalid lineage and missing context", () => {
  const first = savePlan(input, context, "first");
  const revision = planInput(first);
  revision.revisionReason = "Clarified The Description";
  revision.items[0]!.instructions = "Source Clarification";
  const next = savePlan(revision, context, "revision", first.publicId, 1);
  expect(next.versions[1]!.items[0]!.intentId).toBe(
    first.versions[0]!.items[0]!.intentId,
  );
  expect(next.versions[1]!.items[0]!.versionId).not.toBe(
    first.versions[0]!.items[0]!.versionId,
  );
  expect(() => savePlan(revision, context, "stale", first.publicId, 1)).toThrow(
    /Changed/,
  );
  const invalid = planInput(next);
  invalid.revisionReason = "Replace";
  invalid.items.push({
    name: "Replacement",
    replacesIntentId: invalid.items[0]!.intentId,
  });
  expect(() =>
    savePlan(invalid, context, "replacement-and-old", first.publicId, 2),
  ).toThrow(/Cannot Also Remain/);
  expect(() =>
    savePlan(
      { ...planInput(next), revisionReason: undefined },
      context,
      "no-reason",
      first.publicId,
      2,
    ),
  ).toThrow(/Revision Reason/);
  expect(() =>
    savePlan({ ...input, consultationId: "MISSING" }, context, "wrong-contact"),
  ).toThrow(/Does Not Match/);
});
it("does not give administrators clinical authoring rights or allow plans to move across subjects/sites", () => {
  expect(() =>
    savePlan(input, { ...context, actorId: "administrator" }, "admin"),
  ).toThrow(/Authoring Doctor/);
  const first = savePlan(input, context, "first");
  const revision = {
    ...planInput(first),
    patientId: "SVR-PAT-00000002",
    revisionReason: "Different Person",
  };
  expect(() =>
    savePlan(revision, context, "wrong-patient", first.publicId, 1),
  ).toThrow(/Another Patient/);
  expect(() =>
    savePlan(
      { ...planInput(first), revisionReason: "Different Site" },
      { ...context, facilityId: "hospital" },
      "wrong-site",
      first.publicId,
      1,
    ),
  ).toThrow(/Patient Not Found|Not Available/);
});
