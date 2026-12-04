import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import {
  payableSourceStore,
  payableSourceRepository,
  payableSourceReview,
} from "../../apps/care/web/src/features/finance/payable-source-repository";
import {
  purchaseOrderStore,
  purchaseOrderRepository,
} from "../../apps/care/web/src/features/purchasing/order-repository";
import {
  goodsReceiptStore,
  goodsReceiptRepository,
} from "../../apps/care/web/src/features/purchasing/receipt-repository";
import { stockStore } from "../../apps/care/web/src/features/stock/local-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const stores = [
  payableSourceStore,
  purchaseOrderStore,
  goodsReceiptStore,
  stockStore,
  financeStore,
] as const;
const initial = stores.map((store) => structuredClone(store.read()));
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  stores.forEach((store, i) =>
    store.write(structuredClone(initial[i]) as never),
  );
});
afterEach(() => vi.unstubAllGlobals());
const source = {
  sourceName: "Supplier Invoice Copy",
  sourceTimingText: "Source Morning",
  evidence: "Supplied Invoice A",
};
const input = {
  ...source,
  counterpartyName: "Aravali Supplies",
  purposeText: "Reported Gauze Invoice",
  responsiblePartyContext: "Savera As Reported",
  obligationContext: "Invoice Acceptance Not Yet Supplied",
  dueContext: "Not Supplied",
  amount: "1200",
  currency: "INR",
  amountContext: "Invoice Gross As Reported, Not A Verified Payable",
  sourceReference: "INV-A",
  referenceIssuer: "Aravali Supplies",
};
const event = {
  ...source,
  kind: "payment" as const,
  scopeText: "Reported Payment Relates To This Invoice",
  amount: "1000",
  currency: "INR",
  amountContext: "Reported Payment Not Bank Realisation",
  recipientContext: "Aravali Supplies As Reported",
  documentIds: [],
};
function order() {
  const row = purchaseOrderRepository.save(
    {
      supplierName: "Aravali Supplies",
      deliveryLocation: "North Receiving",
      items: [
        {
          description: "Gauze",
          quantity: "10",
          unitText: "Pack",
          requestLinks: [],
        },
      ],
    },
    context,
    "order",
  );
  return purchaseOrderRepository.recordSourceIssue(
    row.publicId,
    1,
    source,
    context,
    "issue",
  );
}
it("keeps original invoice, credits and payment evidence separate without financial or stock effects", () => {
  const before = stores.slice(1).map((store) => structuredClone(store.read()));
  const row = payableSourceRepository.record(input, context, "invoice");
  expect(payableSourceRepository.record(input, context, "invoice")).toEqual(
    row,
  );
  const paid = payableSourceRepository.evidence(
    row.publicId,
    0,
    event,
    context,
    "payment",
  );
  const credited = payableSourceRepository.evidence(
    row.publicId,
    1,
    {
      ...event,
      kind: "credit",
      amount: "200",
      amountContext: "Supplier Credit Not Additional Payment",
    },
    context,
    "credit",
  );
  expect(credited.amount).toBe("1200");
  expect(credited.events.map((row) => [row.kind, row.amount])).toEqual([
    ["payment", "1000"],
    ["credit", "200"],
  ]);
  expect(payableSourceReview(paid)).toContain(
    "Payable Balance And Bank Realisation Are Not Established By These Reports",
  );
  stores
    .slice(1)
    .forEach((store, i) => expect(store.read()).toEqual(before[i]));
});
it("snapshots an exact old order version and preserves it after revision", () => {
  const old = order(),
    row = payableSourceRepository.record(
      {
        ...input,
        orderId: old.publicId,
        orderVersion: 1,
        associationBasis: "Source Invoice Cites This Order",
      },
      context,
      "invoice",
    );
  purchaseOrderRepository.save(
    {
      supplierName: old.versions[0]!.supplierName,
      deliveryLocation: old.versions[0]!.deliveryLocation,
      changeReason: "Source Quantity Revised",
      items: old.versions[0]!.items.map((item) => ({
        ...item,
        quantity: "12",
      })),
    },
    context,
    "revision",
    old.publicId,
    1,
  );
  expect(
    payableSourceReview(row).some((note) => /Newer Order/.test(note)),
  ).toBe(true);
  expect(row.orderSnapshot?.items[0]?.quantity).toBe("10");
  expect(row.orderSnapshot?.sourceIssueRecorded).toBe(true);
});
it("keeps receipt acceptance distinct and flags later evidence without changing the snapshot", () => {
  const old = order(),
    receipt = goodsReceiptRepository.record(
      {
        ...source,
        orderId: old.publicId,
        orderVersion: 1,
        lineId: old.versions[0]!.items[0]!.lineId,
        deliveredDescription: "Gauze",
        deliveredQuantity: "8",
        deliveredUnit: "Pack",
        associationBasis: "Delivery Cites Order Line",
        custodyContext: "Receiving Counter",
      },
      context,
      "receipt",
    );
  const row = payableSourceRepository.record(
    {
      ...input,
      goodsReceiptId: receipt.publicId,
      associationBasis: "Invoice References Delivery",
    },
    context,
    "invoice",
  );
  expect(row.receiptSnapshot?.acceptedQuantity).toBeUndefined();
  goodsReceiptRepository.recordAcceptance(
    receipt.publicId,
    { ...source, acceptedQuantity: "6", heldQuantity: "2", unitText: "Pack" },
    context,
    "accept",
  );
  expect(
    payableSourceReview(row).some((note) =>
      /Later Goods Acceptance/.test(note),
    ),
  ).toBe(true);
  expect(row.receiptSnapshot?.acceptedQuantity).toBeUndefined();
});
it("rejects missing monetary context, unmatched reference pairs, fabricated order versions and missing recipients", () => {
  expect(() =>
    payableSourceRepository.record(
      { ...input, currency: "" },
      context,
      "currency",
    ),
  ).toThrow(/Currency/);
  expect(() =>
    payableSourceRepository.record(
      { ...input, referenceIssuer: "" },
      context,
      "issuer",
    ),
  ).toThrow(/Issuer/);
  const old = order();
  expect(() =>
    payableSourceRepository.record(
      {
        ...input,
        orderId: old.publicId,
        orderVersion: 9,
        associationBasis: "Source",
      },
      context,
      "version",
    ),
  ).toThrow(/Version/);
  const row = payableSourceRepository.record(input, context, "invoice");
  expect(() =>
    payableSourceRepository.evidence(
      row.publicId,
      0,
      { ...event, recipientContext: "" },
      context,
      "recipient",
    ),
  ).toThrow(/Recipient/);
});
it("rejects stale, cross-site and fixture-duty writes and changed retry payloads", () => {
  const row = payableSourceRepository.record(input, context, "invoice");
  const paid = payableSourceRepository.evidence(
    row.publicId,
    0,
    event,
    context,
    "payment",
  );
  expect(
    payableSourceRepository.evidence(
      row.publicId,
      0,
      event,
      context,
      "payment",
    ),
  ).toEqual(paid);
  expect(() =>
    payableSourceRepository.evidence(row.publicId, 0, event, context, "stale"),
  ).toThrow(/Changed/);
  expect(() =>
    payableSourceRepository.evidence(
      row.publicId,
      1,
      event,
      { ...context, facilityId: "hospital" },
      "other",
    ),
  ).toThrow(/Not Found/);
  expect(() =>
    payableSourceRepository.record(
      input,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    payableSourceRepository.record(
      { ...input, amount: "1400" },
      context,
      "invoice",
    ),
  ).toThrow(/Different/);
});
it("preserves currency-known amount-unknown without inventing zero or linking an unrelated patient document", () => {
  const row = payableSourceRepository.record(
    {
      ...input,
      amount: undefined,
      amountContext: "Currency Given But Invoice Total Not Supplied",
    },
    context,
    "unknown",
  );
  expect(row.amount).toBeUndefined();
  expect(row.currency).toBe("INR");
  expect(() =>
    payableSourceRepository.evidence(
      row.publicId,
      0,
      { ...event, documentIds: ["patient-file"] },
      context,
      "doc",
    ),
  ).toThrow(/Patient Document/);
});

it("owns supplier context and navigation independently of live purchasing records, preserving scope and source snapshots", () => {
  const row = payableSourceRepository.record(input, context, "context-record");
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const navigation = pageRegistry.recordNavigation(
    "finance.payableHistory",
    { payable: row.publicId },
    display,
  );
  expect(navigation?.family).toBe("payable_source");
  expect(navigation?.sections.map((s) => s.key)).toEqual([
    "finance.payable",
    "finance.payableOriginal",
    "finance.payablePurchasing",
    "finance.payableHistory",
  ]);
  expect(resolveWorkspaceRecord(navigation, context)?.name).toBe(
    row.counterpartyName,
  );
  expect(
    resolveWorkspaceRecord(navigation, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(navigation, { ...context, actorId: "doctor" }),
  ).toBeNull();
  expect(recordContextSources.payable_source).toEqual([payableSourceStore]);
  expect(
    pageRegistry.recordNavigation(
      "finance.payableActivity",
      { payable: row.publicId },
      display,
    )?.pageKey,
  ).toBe("finance.payableActivity");
  expect(payableSourceStore.read().rows[0]).toEqual(row);
});
