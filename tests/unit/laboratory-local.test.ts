import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  laboratoryRepository,
  laboratoryStore,
} from "../../apps/care/web/src/features/laboratory/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const initial = laboratoryStore.read();
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  laboratoryStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
const input = {
  subject: {
    basis: "source_only" as const,
    sourceName: "Leela Desai",
    sourceIssuer: "Lakeside Clinic",
  },
  sourceDescription: "Supplied Paper Requisition",
  items: [{ name: "Test A" }, { name: "Test B" }],
};
it("keeps source-only identity and per-item acceptance separate, replaying intake and blocking unaccepted collection", () => {
  const patients = patientStore.read();
  const request = laboratoryRepository.intake(input, context, "intake");
  expect(laboratoryRepository.intake(input, context, "intake").publicId).toBe(
    request.publicId,
  );
  expect(laboratoryStore.read().requests).toHaveLength(1);
  expect(patientStore.read()).toEqual(patients);
  const collection = {
    requestId: request.publicId,
    itemIds: [request.items[0]!.publicId],
    labelText: "Label A",
    materialText: "Supplied Material",
    collectorUnknownReason: "Not Named In Source",
    collectionTimingText: "Morning; Exact Time Unstated",
    sourceContext: "Collection Note",
  };
  expect(() =>
    laboratoryRepository.collect(collection, context, "collect"),
  ).toThrow(/Accepted Test Item/);
  laboratoryRepository.decision(
    request.publicId,
    request.items[0]!.publicId,
    "accepted",
    "Source Acceptance",
    "Coordinator",
    context,
  );
  laboratoryRepository.decision(
    request.publicId,
    request.items[1]!.publicId,
    "declined",
    "Not Offered",
    "Coordinator",
    context,
  );
  expect(() =>
    laboratoryRepository.collect(
      { ...collection, itemIds: [request.items[1]!.publicId] },
      context,
      "declined",
    ),
  ).toThrow(/Accepted Test Item/);
  const specimen = laboratoryRepository.collect(collection, context, "collect");
  expect(specimen.events).toEqual([]);
  expect(
    laboratoryRepository.collect(collection, context, "collect").publicId,
  ).toBe(specimen.publicId);
  expect(laboratoryStore.read().specimens).toHaveLength(1);
  expect(() =>
    laboratoryRepository.collect(
      { ...collection, labelText: "Different" },
      context,
      "collect",
    ),
  ).toThrow(/Different Laboratory Details/);
});
it("preserves rejected material and receipt history when recollecting and prevents false restoration", () => {
  const request = laboratoryRepository.intake(input, context, "intake");
  const item = request.items[0]!.publicId;
  laboratoryRepository.decision(
    request.publicId,
    item,
    "accepted",
    "Source Acceptance",
    "Coordinator",
    context,
  );
  const capture = {
    requestId: request.publicId,
    itemIds: [item],
    labelText: "Label A",
    materialText: "Supplied Material",
    collectorLabel: "Named Collector",
    collectionTimingText: "Source Morning Collection",
    sourceContext: "Collection Note",
  };
  const first = laboratoryRepository.collect(capture, context, "first");
  laboratoryRepository.disposition(
    first.publicId,
    "received",
    "Receiving Desk",
    "Source 11:30",
    "",
    context,
  );
  laboratoryRepository.disposition(
    first.publicId,
    "rejected",
    "Lab Coordinator",
    "Source 11:45",
    "Label Discrepancy",
    context,
  );
  laboratoryRepository.disposition(
    first.publicId,
    "rejected",
    "Lab Coordinator",
    "Source 11:45",
    "Label Discrepancy",
    context,
  );
  expect(
    laboratoryStore.read().specimens[0]!.events.map((e) => e.kind),
  ).toEqual(["received", "rejected"]);
  expect(() =>
    laboratoryRepository.disposition(
      first.publicId,
      "received",
      "Receiving Desk",
      "Later",
      "",
      context,
    ),
  ).toThrow(/Already Recorded/);
  expect(() =>
    laboratoryRepository.collect(
      { ...capture, replacementOf: first.publicId },
      context,
      "missing-reason",
    ),
  ).toThrow();
  const replacement = laboratoryRepository.collect(
    {
      ...capture,
      labelText: "Label B",
      replacementOf: first.publicId,
      replacementReason: "Source Requests Recollection",
    },
    context,
    "replacement",
  );
  expect(replacement.publicId).not.toBe(first.publicId);
  expect(replacement.events).toEqual([]);
  expect(laboratoryStore.read().specimens[0]!.events).toHaveLength(2);
  expect(() =>
    laboratoryRepository.disposition(
      replacement.publicId,
      "received",
      "Desk",
      "Now",
      "",
      { ...context, facilityId: "hospital" },
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    laboratoryRepository.intake(
      input,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow(/Not Available/);
});
it("does not invent collector or collection date and disallows unrelated source links", () => {
  const request = laboratoryRepository.intake(input, context, "one");
  const other = laboratoryRepository.intake(input, context, "two");
  laboratoryRepository.decision(
    request.publicId,
    request.items[0]!.publicId,
    "accepted",
    "Source Acceptance",
    "Coordinator",
    context,
  );
  const capture = {
    requestId: request.publicId,
    itemIds: [request.items[0]!.publicId],
    labelText: "Label",
    materialText: "Material",
    sourceContext: "Source",
  };
  expect(() =>
    laboratoryRepository.collect(capture, context, "unknown"),
  ).toThrow();
  expect(() =>
    laboratoryRepository.collect(
      {
        ...capture,
        collectorLabel: "Named",
        collectorUnknownReason: "Unknown",
        collectionTimingText: "Morning",
      },
      context,
      "conflict",
    ),
  ).toThrow();
  expect(() =>
    laboratoryRepository.collect(
      {
        ...capture,
        collectorUnknownReason: "Source Omits Collector",
        collectionTimingText: "Morning",
        itemIds: [other.items[0]!.publicId],
      },
      context,
      "wrong-item",
    ),
  ).toThrow(/Accepted Test Item/);
});
