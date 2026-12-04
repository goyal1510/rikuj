import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  supplyReturnStore,
  supplyReturnRepository,
} from "../../apps/care/web/src/features/pharmacy/return-repository";
import {
  supplyStore,
  supplyRepository,
} from "../../apps/care/web/src/features/pharmacy/supply-repository";
import {
  prescriptionStore,
  prescriptionRepository,
} from "../../apps/care/web/src/features/clinical/prescription-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { stockStore } from "../../apps/care/web/src/features/stock/local-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const doctor = { ...context, actorId: "doctor" };
const initial = [
  supplyReturnStore.read(),
  supplyStore.read(),
  prescriptionStore.read(),
  patientStore.read(),
  stockStore.read(),
  financeStore.read(),
] as const;
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  supplyReturnStore.write(structuredClone(initial[0]));
  supplyStore.write(structuredClone(initial[1]));
  prescriptionStore.write(structuredClone(initial[2]));
  patientStore.write(structuredClone(initial[3]));
  stockStore.write(structuredClone(initial[4]));
  financeStore.write(structuredClone(initial[5]));
});
afterEach(() => vi.unstubAllGlobals());
function setup() {
  const rx = prescriptionRepository.save(
    {
      patientId: "SVR-PAT-00000001",
      authoredOn: "2026-12-02",
      items: [
        {
          medicationText: "Source Item A",
          quantity: "4",
          quantityUnit: "Source Unit",
          directionsText: "Source Directions",
        },
      ],
    },
    doctor,
    "rx",
  );
  prescriptionRepository.issue(rx.publicId, 1, true, doctor, "issue");
  return supplyRepository.prepare(
    {
      prescriptionId: rx.publicId,
      prescriptionVersion: 1,
      lineId: rx.versions[0]!.data.items[0]!.lineId,
      suppliedDescription: "Source Item A",
      quantity: "2",
      unitText: "Source Unit",
      sourceParty: "Source Counter",
      sourceTimingText: "Source Afternoon",
      sourceContext: "Source Preparation Note",
      matchBasis: "Source Item Association",
    },
    context,
    "prepare",
  );
}
const receipt = {
  receivedQuantity: "1",
  receivedUnit: "Source Unit",
  sourceParty: "Source Counter",
  sourceTimingText: "Later Source Receipt",
  conditionText: "Condition Described In Source Note",
  custodyContext: "Source Records Separate Holding For Review",
  evidence: "Source Received-Return Acknowledgement",
};
it("requires the original recorded handover and keeps return request, receipt, stock and money independent", () => {
  const supply = setup();
  const request = {
    supplyId: supply.publicId,
    requestedQuantity: "1",
    requestedUnit: "Source Unit",
    sourceParty: "Source Patient Request",
    sourceTimingText: "Later Source Request",
    reason: "Reason As Supplied",
    sourceContext: "Source Return Request Note",
  };
  expect(() =>
    supplyReturnRepository.request(request, context, "before-handover"),
  ).toThrow(/Original Handover/);
  supplyRepository.handover(
    supply.publicId,
    "Source Counter",
    "Afternoon",
    "Source Recipient",
    "Source Handover Evidence",
    undefined,
    context,
    "handover",
  );
  const originalSupply = supplyStore.read(),
    stock = stockStore.read(),
    finance = financeStore.read();
  const row = supplyReturnRepository.request(request, context, "request");
  expect(
    supplyReturnRepository.request(request, context, "request").publicId,
  ).toBe(row.publicId);
  expect(row.receipt).toBeUndefined();
  expect(() =>
    supplyReturnRepository.receive(
      row.publicId,
      { ...receipt, evidence: "" },
      context,
      "no-evidence",
    ),
  ).toThrow();
  const received = supplyReturnRepository.receive(
    row.publicId,
    receipt,
    context,
    "receive",
  );
  expect(
    supplyReturnRepository.receive(row.publicId, receipt, context, "receive")
      .receipt,
  ).toEqual(received.receipt);
  expect(supplyReturnStore.read().requests).toHaveLength(1);
  expect(supplyStore.read()).toEqual(originalSupply);
  expect(stockStore.read()).toEqual(stock);
  expect(financeStore.read()).toEqual(finance);
  expect(() =>
    supplyReturnRepository.receive(
      row.publicId,
      { ...receipt, receivedQuantity: "2" },
      context,
      "competing",
    ),
  ).toThrow(/Already Recorded/);
});
it("preserves source-request and received quantities/units separately without inferred conversion or return entitlement", () => {
  const supply = setup();
  supplyRepository.handover(
    supply.publicId,
    "Source Counter",
    "Afternoon",
    "Source Recipient",
    "Source Evidence",
    undefined,
    context,
    "handover",
  );
  const row = supplyReturnRepository.request(
    {
      supplyId: supply.publicId,
      requestedQuantity: "3",
      requestedUnit: "Source Unit",
      sourceParty: "Source Requester",
      sourceTimingText: "Source Request Timing",
      reason: "Claimed Quantity As Supplied",
      sourceContext: "Source Request Claims More Than Recorded Handover",
    },
    context,
    "request",
  );
  const received = supplyReturnRepository.receive(
    row.publicId,
    { ...receipt, receivedQuantity: "1", receivedUnit: "Source Pack" },
    context,
    "receive",
  );
  expect(received.requestedQuantity).toBe("3");
  expect(received.receipt!.receivedQuantity).toBe("1");
  expect(received.requestedUnit).not.toBe(received.receipt!.receivedUnit);
  expect(supplyStore.read().supplies[0]!.quantity).toBe("2");
  expect(stockStore.read()).toEqual(initial[4]);
  expect(financeStore.read()).toEqual(initial[5]);
});
it("rejects unrelated scope/duty and duplicate keys with changed context without modifying the original", () => {
  const supply = setup();
  supplyRepository.handover(
    supply.publicId,
    "Source Counter",
    "Afternoon",
    "Source Recipient",
    "Source Evidence",
    undefined,
    context,
    "handover",
  );
  const request = {
    supplyId: supply.publicId,
    requestedQuantity: "1",
    requestedUnit: "Source Unit",
    sourceParty: "Source Requester",
    sourceTimingText: "Source Timing",
    reason: "Source Reason",
    sourceContext: "Source Request",
  };
  expect(() =>
    supplyReturnRepository.request(
      { ...request, requestedQuantity: "0" },
      context,
      "zero",
    ),
  ).toThrow();
  const row = supplyReturnRepository.request(request, context, "request");
  expect(() =>
    supplyReturnRepository.request(
      { ...request, reason: "Changed" },
      context,
      "request",
    ),
  ).toThrow(/Different Return Details/);
  expect(() =>
    supplyReturnRepository.receive(
      row.publicId,
      receipt,
      { ...context, facilityId: "hospital" },
      "site",
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    supplyReturnRepository.request(request, doctor, "actor"),
  ).toThrow(/Not Available/);
  expect(supplyReturnStore.read().requests[0]).toEqual(row);
});
