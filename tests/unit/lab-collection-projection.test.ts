import { expect, it } from "vitest";
import type {
  LabRequestView,
  SpecimenView,
  LabWorkView,
} from "../../packages/contracts/care/src/laboratory-view";
import { labCollectionRows } from "../../apps/care/web/src/features/laboratory/collection-projection";
const scope = { organizationId: "savera", facilityId: "north" };
const request: LabRequestView = {
  publicId: "request",
  ...scope,
  subject: {
    basis: "source_only",
    sourceName: "Source Person",
    sourceIssuer: "Lakeside",
  },
  sourceDescription: "Requisition",
  recordedAt: "2026-12-04T02:00:00Z",
  recordedBy: "administrator",
  items: [
    {
      publicId: "item-a",
      name: "Test A",
      decision: {
        disposition: "accepted",
        reason: "Source acceptance",
        sourceDecisionBy: "Desk",
        recordedAt: "2026-12-04T03:00:00Z",
        recordedBy: "administrator",
      },
    },
  ],
};
const specimen: SpecimenView = {
  publicId: "internal-specimen-key",
  ...scope,
  requestId: "request",
  itemIds: ["item-a"],
  labelText: "Lakeside Specimen A",
  materialText: "Source-described material",
  collectorUnknownReason: "Not supplied",
  collectionTimingText: "Earlier today",
  sourceContext: "Collection account",
  recordedAt: "2026-12-04T04:00:00Z",
  recordedBy: "administrator",
  events: [],
};
const work: LabWorkView = {
  publicId: "work",
  ...scope,
  requestId: "request",
  itemId: "item-a",
  specimenIds: [],
  completion: "not_performed",
  sourcePerformer: "Source Team",
  sourceTimingText: "Earlier today",
  suitabilityBasis: "No performed work claimed",
  resultText: "Not performed source account",
  recordedAt: "2026-12-04T05:00:00Z",
  recordedBy: "administrator",
};
it("does not expose same-reference children or subject labels from a different operating scope", () => {
  const calls: string[] = [];
  const rows = labCollectionRows(
    [
      request,
      { ...request, facilityId: "hospital" },
      { ...request, organizationId: "other" },
    ],
    [{ ...specimen, facilityId: "hospital" }],
    [{ ...work, organizationId: "other" }],
    scope,
    (r) => {
      calls.push(r.publicId);
      return "Source Person";
    },
  );
  expect(calls).toEqual(["request"]);
  expect(rows).toHaveLength(1);
  expect(rows[0]!.specimens).toEqual([]);
  expect(rows[0]!.workCount).toBe(0);
});
it("keeps shared specimens under each accepted test without claiming a unique-specimen total or hiding rejection history", () => {
  const input = {
    ...structuredClone(request),
    items: [
      ...request.items,
      { ...request.items[0]!, publicId: "item-b", name: "Test B" },
      {
        publicId: "declined",
        name: "Declined Test",
        decision: {
          ...request.items[0]!.decision!,
          disposition: "declined" as const,
        },
      },
    ],
  };
  const shared = {
    ...structuredClone(specimen),
    itemIds: ["item-a", "item-b"],
    events: [
      {
        kind: "received" as const,
        sourceParty: "Desk",
        sourceTimingText: "Earlier",
        recordedAt: "2026-12-04T04:00:00Z",
        recordedBy: "administrator",
      },
      {
        kind: "rejected" as const,
        sourceParty: "Technical Team",
        sourceTimingText: "Later",
        reason: "Source disposition",
        recordedAt: "2026-12-04T04:30:00Z",
        recordedBy: "administrator",
      },
    ],
  };
  const before = structuredClone({ input, shared });
  const rows = labCollectionRows(
    [input],
    [shared],
    [work],
    scope,
    () => "Source Person",
  );
  expect(rows).toHaveLength(2);
  expect(rows.map((r) => r.specimens[0]?.id)).toEqual([
    "internal-specimen-key",
    "internal-specimen-key",
  ]);
  expect(
    rows.every(
      (r) =>
        r.specimens[0]?.label === "Lakeside Specimen A" &&
        r.specimens[0]?.receipt === "Rejection Recorded",
    ),
  ).toBe(true);
  expect(rows.map((r) => r.workCount)).toEqual([1, 0]);
  expect(rows.map((r) => r.rejected)).toEqual([1, 1]);
  expect({ input, shared }).toEqual(before);
});
it("does not turn collection or a not-performed account into receiving or analytical completion", () => {
  const row = labCollectionRows(
    [request],
    [specimen],
    [work],
    scope,
    () => "Source Person",
  )[0]!;
  expect(row.specimens[0]?.receipt).toBe("Not Recorded");
  expect(row.workCount).toBe(1);
  expect(row.rejected).toBe(0);
});
