import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  supplyStore,
  supplyRepository,
} from "../../apps/care/web/src/features/pharmacy/supply-repository";
import {
  prescriptionStore,
  prescriptionRepository,
} from "../../apps/care/web/src/features/clinical/prescription-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import {
  stockStore,
  stockRepository,
  stockBalance,
} from "../../apps/care/web/src/features/stock/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const doctor = { ...context, actorId: "doctor" };
const initial = [
  supplyStore.read(),
  prescriptionStore.read(),
  patientStore.read(),
  stockStore.read(),
] as const;
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  supplyStore.write(structuredClone(initial[0]));
  prescriptionStore.write(structuredClone(initial[1]));
  patientStore.write(structuredClone(initial[2]));
  stockStore.write(structuredClone(initial[3]));
});
afterEach(() => vi.unstubAllGlobals());
const prescriptionInput = {
  patientId: "SVR-PAT-00000001",
  authoredOn: "2026-12-02",
  items: [
    {
      medicationText: "Source Item A",
      quantity: "4",
      quantityUnit: "Source Unit",
      directionsText: "Directions As Supplied; No Dose Generated",
    },
  ],
};
function setup() {
  const rx = prescriptionRepository.save(prescriptionInput, doctor, "rx");
  const lineId = rx.versions[0]!.data.items[0]!.lineId;
  const input = {
    prescriptionId: rx.publicId,
    prescriptionVersion: 1,
    lineId,
    suppliedDescription: "Source Item A",
    quantity: "2",
    unitText: "Source Unit",
    sourceParty: "Source Pharmacy",
    sourceTimingText: "Source Afternoon Preparation",
    sourceContext: "Source Preparation Note",
    matchBasis: "Source Links This Item To The Exact Instruction",
  };
  return { rx, input };
}
it("requires an issued exact instruction and keeps preparation/handover distinct, replay-safe and separate from stock or administration", () => {
  const { rx, input } = setup();
  expect(() =>
    supplyRepository.prepare(input, context, "before-issue"),
  ).toThrow(/Issued Instruction/);
  prescriptionRepository.issue(rx.publicId, 1, true, doctor, "issue");
  const stockBefore = stockStore.read();
  const sourceBefore = prescriptionStore.read();
  const prepared = supplyRepository.prepare(input, context, "prepare");
  expect(supplyRepository.prepare(input, context, "prepare").publicId).toBe(
    prepared.publicId,
  );
  expect(prepared.handover).toBeUndefined();
  expect(() =>
    supplyRepository.handover(
      prepared.publicId,
      "Source Pharmacist",
      "Source Afternoon",
      "Source Recipient",
      "",
      undefined,
      context,
      "no-evidence",
    ),
  ).toThrow(/Handover Evidence/);
  const handed = supplyRepository.handover(
    prepared.publicId,
    "Source Pharmacist",
    "Source Afternoon",
    "Patient Named On Source Receipt",
    "Source Handover Acknowledgement",
    undefined,
    context,
    "handover",
  );
  expect(
    supplyRepository.handover(
      prepared.publicId,
      "Source Pharmacist",
      "Source Afternoon",
      "Patient Named On Source Receipt",
      "Source Handover Acknowledgement",
      undefined,
      context,
      "handover",
    ).publicId,
  ).toBe(handed.publicId);
  expect(supplyStore.read().supplies).toHaveLength(1);
  expect(stockStore.read()).toEqual(stockBefore);
  expect(prescriptionStore.read()).toEqual(sourceBefore);
  expect(() =>
    supplyRepository.handover(
      prepared.publicId,
      "Someone",
      "Later",
      "Other Recipient",
      "Other Evidence",
      undefined,
      context,
      "competing",
    ),
  ).toThrow(/Already Recorded/);
});
it("links an existing same-unit outgoing movement once without deducting again or interpreting a later source reversal as a patient return", () => {
  const { rx, input } = setup();
  prescriptionRepository.issue(rx.publicId, 1, true, doctor, "issue");
  const holding = stockRepository.open(
    {
      productDescription: "Source Item A",
      locationText: "Counter A",
      unitText: "Source Unit",
      openingQuantity: "10",
      sourceTimingText: "Source Morning",
      sourceContext: "Opening Count Note",
      availability: "available",
      availabilityBasis: "Source Availability Note",
    },
    context,
    "stock",
  );
  const prepared = supplyRepository.prepare(
    { ...input, holdingId: holding.publicId },
    context,
    "prepare",
  );
  const movement = stockRepository.movement(
    {
      holdingId: holding.publicId,
      direction: "out",
      quantity: "2",
      unitText: "Source Unit",
      purpose: "other",
      sourceParty: "Source Counter",
      sourceTimingText: "Source Afternoon",
      sourceContext: "Source Outgoing Account",
    },
    context,
    "out",
  );
  const stockBefore = stockStore.read();
  supplyRepository.handover(
    prepared.publicId,
    "Source Pharmacy",
    "Source Afternoon",
    "Source Patient Receipt",
    "Source Acknowledgement",
    movement.publicId,
    context,
    "handover",
  );
  expect(stockStore.read()).toEqual(stockBefore);
  expect(stockBalance(holding, stockStore.read().movements)).toBe("8");
  const other = supplyRepository.prepare(
    { ...input, holdingId: holding.publicId },
    context,
    "other",
  );
  expect(() =>
    supplyRepository.handover(
      other.publicId,
      "Source Pharmacy",
      "Later",
      "Recipient",
      "Evidence",
      movement.publicId,
      context,
      "double-link",
    ),
  ).toThrow(/Already Linked/);
  stockRepository.reverse(
    movement.publicId,
    "Source Entry Correction",
    "Source Supervisor",
    "Source Evening",
    context,
    "reverse",
  );
  expect(stockBalance(holding, stockStore.read().movements)).toBe("10");
  expect(supplyStore.read().supplies[0]!.handover?.stockMovementId).toBe(
    movement.publicId,
  );
  expect(supplyStore.read().supplies[1]!.handover).toBeUndefined();
  expect(() =>
    supplyRepository.handover(
      other.publicId,
      "Source Pharmacy",
      "Later",
      "Recipient",
      "Evidence",
      movement.publicId,
      context,
      "reversed-link",
    ),
  ).toThrow(/Unreversed/);
});
it("preserves historical handover after instruction revision and rejects new preparation against an old issued version or wrong site/actor", () => {
  const { rx, input } = setup();
  prescriptionRepository.issue(rx.publicId, 1, true, doctor, "issue");
  const prepared = supplyRepository.prepare(input, context, "prepare");
  supplyRepository.handover(
    prepared.publicId,
    "Source Pharmacy",
    "Source Afternoon",
    "Source Recipient",
    "Source Evidence",
    undefined,
    context,
    "handover",
  );
  const original = supplyStore.read().supplies[0]!;
  const updated = prescriptionRepository.save(
    {
      ...prescriptionInput,
      revisionReason: "Source Instruction Amendment",
      items: [
        {
          ...prescriptionInput.items[0]!,
          lineId: input.lineId,
          directionsText: "Amended Source Directions",
        },
      ],
    },
    doctor,
    "revision",
    rx.publicId,
    1,
  );
  prescriptionRepository.issue(updated.publicId, 2, true, doctor, "issue2");
  expect(() => supplyRepository.prepare(input, context, "old")).toThrow(
    /Newer Issued/,
  );
  const next = supplyRepository.prepare(
    { ...input, prescriptionVersion: 2 },
    context,
    "new-version",
  );
  expect(next.prescriptionVersion).toBe(2);
  expect(supplyStore.read().supplies[0]).toEqual(original);
  expect(() =>
    supplyRepository.prepare(
      { ...input, prescriptionVersion: 2 },
      { ...context, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    supplyRepository.prepare(
      { ...input, prescriptionVersion: 2 },
      doctor,
      "wrong-duty",
    ),
  ).toThrow(/Not Available/);
});
