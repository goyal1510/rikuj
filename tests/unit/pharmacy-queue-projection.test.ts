import { expect, it } from "vitest";
import type { PrescriptionView } from "../../packages/contracts/care/src/prescription-view";
import type {
  SupplyView,
  SupplyReturnView,
} from "../../packages/contracts/care/src/dispensing-view";
import {
  dispensingRows,
  pharmacyReturnRows,
} from "../../apps/care/web/src/features/pharmacy/queue-projection";
const scope = { organizationId: "savera", facilityId: "north" };
const prescription: PrescriptionView = {
  ...scope,
  publicId: "rx",
  patientId: "patient",
  authorId: "doctor",
  versions: [
    {
      version: 1,
      data: {
        authoredOn: "2026-12-04",
        items: [
          {
            lineId: "line",
            medicationText: "Source Item",
            quantity: "4",
            quantityUnit: "Unit",
            directionsText: "Source directions only",
          },
        ],
      },
      recordedAt: "2026-12-04T04:00:00Z",
      recordedBy: "doctor",
      issued: { at: "2026-12-04T04:00:00Z", actorId: "doctor" },
    },
  ],
};
const supply: SupplyView = {
  ...scope,
  publicId: "supply",
  patientId: "patient",
  prescriptionId: "rx",
  prescriptionVersion: 1,
  lineId: "line",
  suppliedDescription: "Source Product",
  quantity: "2",
  unitText: "Unit",
  sourceParty: "Source Pharmacy",
  sourceTimingText: "Earlier",
  sourceContext: "Preparation note",
  matchBasis: "Source exact item",
  recordedAt: "2026-12-04T05:00:00Z",
  recordedBy: "administrator",
};
const handover = {
  sourceParty: "Source Pharmacy",
  sourceTimingText: "Later",
  recipientContext: "Source recipient",
  evidence: "Collection note",
  recordedAt: "2026-12-04T06:00:00Z",
  recordedBy: "administrator",
};
const name = (id: string) => (id === "patient" ? "Sanjay Garg" : undefined);
it("keeps latest issued instruction distinct from a later draft and only counts its exact handed-over patient/item/version", () => {
  const rx = {
    ...prescription,
    versions: [
      ...prescription.versions,
      { ...prescription.versions[0]!, version: 2, issued: undefined },
    ],
  };
  const rows = dispensingRows(
    [rx],
    [
      supply,
      { ...supply, publicId: "handed", handover },
      { ...supply, publicId: "foreign", facilityId: "hospital", handover },
      {
        ...supply,
        publicId: "wrong-patient",
        patientId: "different",
        handover,
      },
      {
        ...supply,
        publicId: "wrong-version",
        prescriptionVersion: 2,
        handover,
      },
      { ...supply, publicId: "wrong-item", lineId: "different", handover },
    ],
    scope,
    name,
  );
  expect(rows.instructions).toHaveLength(1);
  expect(rows.instructions[0]?.version).toBe(1);
  expect(rows.instructions[0]?.sourceSupply).toBe("2 Unit");
  expect(rows.supplies.find((r) => r.id === supply.publicId)?.state).toBe(
    "Prepared",
  );
  expect(
    rows.supplies.some((r) => ["foreign", "wrong-patient"].includes(r.id)),
  ).toBe(false);
});
it("preserves exact decimal handover accounts without converting units or counting prepared stock as supplied", () => {
  const rows = dispensingRows(
    [prescription],
    [
      supply,
      { ...supply, publicId: "a", quantity: "0.1", handover },
      { ...supply, publicId: "b", quantity: "0.2", handover },
    ],
    scope,
    name,
  );
  expect(rows.instructions[0]?.sourceSupply).toBe("0.3 Unit");
  expect(
    dispensingRows(
      [prescription],
      [{ ...supply, unitText: "Pack", handover }],
      scope,
      name,
    ).instructions[0]?.sourceSupply,
  ).toBe("Unit Context Differs");
  expect(
    dispensingRows([prescription], [supply], scope, name).instructions[0]
      ?.sourceSupply,
  ).toBe("None Recorded");
});
it("retains readable historical supplies without inventing a live instruction or exposing an unavailable patient's name", () => {
  const before = structuredClone(supply),
    rows = dispensingRows([], [supply], scope, name);
  expect(rows.instructions).toEqual([]);
  expect(rows.supplies[0]?.patient).toBe("Sanjay Garg");
  expect(
    dispensingRows([prescription], [supply], scope, () => undefined),
  ).toEqual({ instructions: [], supplies: [] });
  expect(supply).toEqual(before);
});
const request: SupplyReturnView = {
  ...scope,
  publicId: "return",
  supplyId: supply.publicId,
  patientId: supply.patientId,
  requestedQuantity: "2",
  requestedUnit: "Unit",
  sourceParty: "Source Patient",
  sourceTimingText: "Later",
  reason: "Source request",
  sourceContext: "Supplied request",
  recordedAt: "2026-12-04T07:00:00Z",
  recordedBy: "administrator",
  receipt: {
    receivedQuantity: "1",
    receivedUnit: "Unit",
    sourceParty: "Receiving Desk",
    sourceTimingText: "Later receipt",
    conditionText: "Source condition only",
    custodyContext: "Source custody pending review",
    evidence: "Receipt account",
    recordedAt: "2026-12-04T08:00:00Z",
    recordedBy: "administrator",
  },
};
it("requires a return's exact readable supply/patient and preserves requested versus received quantities", () => {
  const before = structuredClone(request),
    rows = pharmacyReturnRows([request], [supply], scope, name);
  expect(rows[0]?.supply.suppliedDescription).toBe("Source Product");
  expect(rows[0]?.record.requestedQuantity).toBe("2");
  expect(rows[0]?.record.receipt?.receivedQuantity).toBe("1");
  expect(
    pharmacyReturnRows(
      [request],
      [{ ...supply, facilityId: "hospital" }],
      scope,
      name,
    ),
  ).toEqual([]);
  expect(
    pharmacyReturnRows(
      [request],
      [{ ...supply, patientId: "different" }],
      scope,
      name,
    ),
  ).toEqual([]);
  expect(
    pharmacyReturnRows([request], [supply], scope, () => undefined),
  ).toEqual([]);
  expect(request).toEqual(before);
});
