import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import {
  supplierReturnStore,
  supplierReturnRepository,
  supplierReturnExceptions,
} from "../../apps/care/web/src/features/purchasing/supplier-return-repository";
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
  supplierReturnStore,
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
  stores.forEach((store, index) =>
    store.write(structuredClone(initial[index]) as never),
  );
});
afterEach(() => vi.unstubAllGlobals());
const fact = {
  sourceName: "Supplied Source",
  sourceTimingText: "Source Afternoon",
  evidence: "Source Record A",
};
const event = {
  quantity: "2",
  unitText: "Sealed Pack",
  partyContext: "Supplier Receiving Counter",
  conditionContext: "Source Records Packaging Review",
  ...fact,
};
function setup() {
  const order = purchaseOrderRepository.save(
    {
      supplierName: "Aravali Supplies",
      deliveryLocation: "North Stores",
      items: [
        {
          description: "Gauze Pack",
          quantity: "10",
          unitText: "Sealed Pack",
          requestLinks: [],
        },
      ],
    },
    context,
    "order",
  );
  purchaseOrderRepository.recordSourceIssue(
    order.publicId,
    1,
    fact,
    context,
    "issue",
  );
  const receipt = goodsReceiptRepository.record(
    {
      orderId: order.publicId,
      orderVersion: 1,
      lineId: order.versions[0]!.items[0]!.lineId,
      deliveredDescription: "Gauze Pack",
      deliveredQuantity: "8",
      deliveredUnit: "Sealed Pack",
      associationBasis: "Exact Source Line",
      custodyContext: "North Stores",
      ...fact,
    },
    context,
    "delivery",
  );
  return {
    receipt,
    input: {
      receiptId: receipt.publicId,
      requestedQuantity: "2",
      requestedUnit: "Sealed Pack",
      requestedDestination: "Aravali Return Counter",
      reason: "Source Packaging Concern",
      ...fact,
    },
  };
}
it("keeps request, source handover and supplier receipt separate without changing stock, acceptance or money", () => {
  const { receipt, input } = setup();
  const stock = stockStore.read(),
    money = financeStore.read(),
    deliveries = goodsReceiptStore.read();
  const row = supplierReturnRepository.request(input, context, "return");
  expect(row.handover).toBeUndefined();
  expect(row.supplierReceipt).toBeUndefined();
  expect(supplierReturnRepository.request(input, context, "return")).toEqual(
    row,
  );
  const handed = supplierReturnRepository.recordEvent(
    row.publicId,
    "handover",
    event,
    context,
    "handover",
  );
  expect(handed.supplierReceipt).toBeUndefined();
  const received = supplierReturnRepository.recordEvent(
    row.publicId,
    "supplierReceipt",
    { ...event, evidence: "Independent Supplier Receipt Copy" },
    context,
    "receipt",
  );
  expect(received.handover).toEqual(handed.handover);
  expect(supplierReturnExceptions(received, receipt)).toEqual([]);
  expect(
    supplierReturnRepository.recordEvent(
      row.publicId,
      "supplierReceipt",
      { ...event, evidence: "Independent Supplier Receipt Copy" },
      context,
      "receipt",
    ),
  ).toEqual(received);
  expect(() =>
    supplierReturnRepository.recordEvent(
      row.publicId,
      "supplierReceipt",
      event,
      context,
      "overwrite",
    ),
  ).toThrow(/Already Recorded/);
  expect(stockStore.read()).toEqual(stock);
  expect(financeStore.read()).toEqual(money);
  expect(goodsReceiptStore.read()).toEqual(deliveries);
});
it("retains supplied receipt evidence when handover evidence is unavailable, and flags unlike or excess source quantities", () => {
  const { receipt, input } = setup();
  const row = supplierReturnRepository.request(
    { ...input, requestedQuantity: "9" },
    context,
    "return",
  );
  const received = supplierReturnRepository.recordEvent(
    row.publicId,
    "supplierReceipt",
    event,
    context,
    "receipt-first",
  );
  expect(received.handover).toBeUndefined();
  expect(supplierReturnExceptions(received, receipt)).toContain(
    "Supplier Receipt Has No Recorded Handover Source",
  );
  expect(supplierReturnExceptions(received, receipt)).toContain(
    "Requested Quantity Exceeds This Original Delivery",
  );
  const handed = supplierReturnRepository.recordEvent(
    row.publicId,
    "handover",
    { ...event, quantity: "1", unitText: "Carton" },
    context,
    "late-handover-evidence",
  );
  expect(handed.supplierReceipt).toEqual(received.supplierReceipt);
  expect(supplierReturnExceptions(handed, receipt)).toContain(
    "Handover And Request Units Differ; No Conversion Applied",
  );
  expect(supplierReturnExceptions(handed, receipt)).toContain(
    "Supplier Receipt And Handover Units Differ; No Conversion Applied",
  );
});
it("rejects missing evidence, cross-site receipt linking and changed retry payloads", () => {
  const { input } = setup();
  expect(() =>
    supplierReturnRepository.request(
      { ...input, evidence: "" },
      context,
      "missing",
    ),
  ).toThrow();
  expect(() =>
    supplierReturnRepository.request(
      input,
      { ...context, facilityId: "hospital" },
      "other-site",
    ),
  ).toThrow(/Not Available/);
  supplierReturnRepository.request(input, context, "return");
  expect(() =>
    supplierReturnRepository.request(
      { ...input, reason: "Different" },
      context,
      "return",
    ),
  ).toThrow(/Different Return/);
  expect(() =>
    supplierReturnRepository.recordEvent(
      "missing",
      "handover",
      event,
      context,
      "missing-return",
    ),
  ).toThrow(/Not Available/);
});

it("keeps supplier-return source context independent of current receipt availability but never crosses the operating scope", () => {
  const { input } = setup(),
    row = supplierReturnRepository.request(input, context, "context-return"),
    before = structuredClone(supplierReturnStore.read());
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "purchase.returnReceipt",
    { supplierReturn: row.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.headerTitle).toBe(
    "Supplier Returns > Aravali Return Counter > Supplier Receipt",
  );
  expect(nav.sections.map((s) => s.title)).toEqual([
    "Request",
    "Source Handover",
    "Supplier Receipt",
  ]);
  goodsReceiptStore.write({ ...goodsReceiptStore.read(), deliveries: [] });
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    "Aravali Return Counter",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
  ).toBeNull();
  expect(supplierReturnStore.read()).toEqual(before);
  expect(recordContextSources.supplier_return).toEqual([supplierReturnStore]);
});
it("attaches source handover and supplier receipt capture to the same return without adding capture tabs", () => {
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  for (const key of [
    "purchase.returnHandoverNew",
    "purchase.returnReceiptNew",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { supplierReturn: "SRT-1" },
      display,
    )!;
    expect(nav.family).toBe("supplier_return");
    expect(nav.recordId).toBe("SRT-1");
    expect(nav.sections).toHaveLength(3);
  }
  expect(
    pageRegistry.build("purchase.returnDetail", { supplierReturn: "SRT-1" }),
  ).toBe("/purchasing/returns/SRT-1");
});
