import { purchaseRequestLabel } from "../../apps/care/web/src/features/purchasing/request-presentation";
import {
  goodsReceiptStore,
  goodsReceiptRepository,
  receiptExceptions,
} from "../../apps/care/web/src/features/purchasing/receipt-repository";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { requestOrderVersions } from "../../apps/care/web/src/features/purchasing/request-order-projection";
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
  purchaseRequestStore,
  purchaseRequestRepository,
} from "../../apps/care/web/src/features/purchasing/request-repository";
import {
  purchaseOrderStore,
  purchaseOrderRepository,
} from "../../apps/care/web/src/features/purchasing/order-repository";
import { stockStore } from "../../apps/care/web/src/features/stock/local-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
import { purchaseOrderSchema } from "../../packages/contracts/care/src/purchasing-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const stores = [
  purchaseRequestStore,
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
function setup() {
  const request = purchaseRequestRepository.create(
    {
      requestingFunction: "Clinic Stores",
      destinationText: "North Counter",
      reason: "Source Request",
      items: [
        { description: "Gauze Pack", quantity: "10", unitText: "Sealed Pack" },
      ],
    },
    context,
    "request",
  );
  return {
    request,
    input: {
      supplierName: "Aravali Supplies",
      deliveryLocation: "North Counter",
      items: [
        {
          description: "Gauze Pack",
          quantity: "10",
          unitText: "Sealed Pack",
          requestLinks: [
            { requestId: request.publicId, itemId: request.items[0]!.publicId },
          ],
          associationBasis: "Specific Request Line Reference",
        },
      ],
    },
  };
}
const fact = {
  sourceName: "Supplier Copy",
  sourceTimingText: "Source Morning",
  evidence: "Source Issued Copy A",
};
it("replays requests and orders without stock or financial side effects", () => {
  const beforeStock = stockStore.read(),
    beforeMoney = financeStore.read();
  const { request, input } = setup();
  const order = purchaseOrderRepository.save(input, context, "order");
  expect(purchaseOrderRepository.save(input, context, "order")).toEqual(order);
  expect(purchaseRequestStore.read().requests).toHaveLength(1);
  expect(request.items).toHaveLength(1);
  expect(order.versions[0]!.sourceIssue).toBeUndefined();
  expect(() =>
    purchaseOrderRepository.save(
      { ...input, supplierName: "Changed" },
      context,
      "order",
    ),
  ).toThrow(/Different Order/);
  expect(stockStore.read()).toEqual(beforeStock);
  expect(financeStore.read()).toEqual(beforeMoney);
});
it("retains exact issued history while revisions require a reason and stale writers fail", () => {
  const { input } = setup();
  const order = purchaseOrderRepository.save(input, context, "order");
  const issued = purchaseOrderRepository.recordSourceIssue(
    order.publicId,
    1,
    fact,
    context,
    "issue",
  );
  expect(
    purchaseOrderRepository.recordSourceIssue(
      order.publicId,
      1,
      fact,
      context,
      "issue",
    ),
  ).toEqual(issued);
  expect(() =>
    purchaseOrderRepository.recordSourceIssue(
      order.publicId,
      1,
      fact,
      context,
      "issue-again",
    ),
  ).toThrow(/Already Recorded/);
  expect(() =>
    purchaseOrderRepository.save(
      input,
      context,
      "no-reason",
      order.publicId,
      1,
    ),
  ).toThrow(/Why/);
  const revised = purchaseOrderRepository.save(
    {
      ...input,
      changeReason: "Quantity Revised",
      items: issued.versions[0]!.items.map((item) => ({
        ...item,
        quantity: "12",
      })),
    },
    context,
    "revise",
    order.publicId,
    1,
  );
  expect(revised.versions[0]).toEqual(issued.versions[0]);
  expect(revised.versions[1]!.items[0]!.lineId).toBe(
    issued.versions[0]!.items[0]!.lineId,
  );
  expect(revised.versions[1]!.sourceIssue).toBeUndefined();
  expect(() =>
    purchaseOrderRepository.recordSourceIssue(
      order.publicId,
      1,
      fact,
      context,
      "old-issue",
    ),
  ).toThrow(/Latest Version/);
  expect(() =>
    purchaseOrderRepository.save(
      { ...input, changeReason: "Stale" },
      context,
      "stale",
      order.publicId,
      1,
    ),
  ).toThrow(/Changed/);
});
it("requires scoped request-item associations and independently attributed nonnegative prices", () => {
  const { input } = setup();
  expect(() =>
    purchaseOrderRepository.save(
      {
        ...input,
        items: [
          {
            ...input.items[0]!,
            requestLinks: [
              {
                requestId: input.items[0]!.requestLinks[0]!.requestId,
                itemId: "wrong",
              },
            ],
          },
        ],
      },
      context,
      "wrong",
    ),
  ).toThrow(/Does Not Belong/);
  expect(() =>
    purchaseOrderRepository.save(
      input,
      { ...context, facilityId: "hospital" },
      "other-site",
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    purchaseOrderRepository.save(
      { ...input, items: [{ ...input.items[0]!, lineId: "forged" }] },
      context,
      "forged",
    ),
  ).toThrow(/Prior Version/);
  expect(
    purchaseOrderSchema.safeParse({
      ...input,
      items: [{ ...input.items[0]!, unitPrice: "0" }],
    }).success,
  ).toBe(false);
  expect(
    purchaseOrderSchema.safeParse({
      ...input,
      items: [
        {
          ...input.items[0]!,
          unitPrice: "-1",
          unitPriceCurrency: "INR",
          unitPriceBasis: "Per Pack",
        },
      ],
    }).success,
  ).toBe(false);
  const priced = purchaseOrderRepository.save(
    {
      ...input,
      items: [
        {
          ...input.items[0]!,
          unitPrice: "0",
          unitPriceCurrency: "INR",
          unitPriceBasis: "Per Sealed Pack As Supplied",
        },
      ],
    },
    context,
    "priced",
  );
  expect(priced.versions[0]!.items[0]!.unitPrice).toBe("0");
});

function delivery(orderId: string, orderVersion: number, lineId: string) {
  return {
    orderId,
    orderVersion,
    lineId,
    deliveredDescription: "Source Gauze Pack",
    deliveredQuantity: "8",
    deliveredUnit: "Sealed Pack",
    associationBasis: "Delivery Copy Cites Exact Order Line",
    custodyContext: "Receiving Counter Separate Holding",
    sourceName: "Stores Receiving Note",
    sourceTimingText: "Source Afternoon",
    evidence: "Delivery Acknowledgement A",
  };
}
it("binds deliveries to an exact source-issued version even after a later draft and does not receive stock or post money", () => {
  const { input } = setup();
  const order = purchaseOrderRepository.save(input, context, "order");
  const lineId = order.versions[0]!.items[0]!.lineId;
  const data = delivery(order.publicId, 1, lineId);
  expect(() =>
    goodsReceiptRepository.record(data, context, "draft-delivery"),
  ).toThrow(/Recorded Source Issue/);
  purchaseOrderRepository.recordSourceIssue(
    order.publicId,
    1,
    fact,
    context,
    "issue",
  );
  const revised = purchaseOrderRepository.save(
    {
      ...input,
      changeReason: "Revised Quantity",
      items: order.versions[0]!.items.map((item) => ({
        ...item,
        quantity: "12",
      })),
    },
    context,
    "revise",
    order.publicId,
    1,
  );
  const beforeStock = stockStore.read(),
    beforeMoney = financeStore.read();
  const row = goodsReceiptRepository.record(data, context, "delivery");
  expect(goodsReceiptRepository.record(data, context, "delivery")).toEqual(row);
  expect(goodsReceiptStore.read().deliveries).toHaveLength(1);
  expect(row.orderVersion).toBe(1);
  expect(revised.versions[1]!.items[0]!.quantity).toBe("12");
  expect(row.acceptance).toBeUndefined();
  expect(() =>
    goodsReceiptRepository.record(
      { ...data, orderVersion: 2 },
      context,
      "unissued-v2",
    ),
  ).toThrow(/Recorded Source Issue/);
  expect(() =>
    goodsReceiptRepository.record(
      { ...data, lineId: "unrelated" },
      context,
      "unrelated",
    ),
  ).toThrow(/Exact Version/);
  expect(stockStore.read()).toEqual(beforeStock);
  expect(financeStore.read()).toEqual(beforeMoney);
});
it("records acceptance independently and keeps inconsistent or unlike source quantities as review facts without conversions", () => {
  const { input } = setup();
  const order = purchaseOrderRepository.save(input, context, "order");
  purchaseOrderRepository.recordSourceIssue(
    order.publicId,
    1,
    fact,
    context,
    "issue",
  );
  const row = goodsReceiptRepository.record(
    delivery(order.publicId, 1, order.versions[0]!.items[0]!.lineId),
    context,
    "delivery",
  );
  expect(() =>
    goodsReceiptRepository.recordAcceptance(
      row.publicId,
      { unitText: "Sealed Pack", ...fact },
      context,
      "empty",
    ),
  ).toThrow();
  const beforeStock = stockStore.read(),
    beforeMoney = financeStore.read();
  const accepted = goodsReceiptRepository.recordAcceptance(
    row.publicId,
    {
      acceptedQuantity: "6",
      heldQuantity: "2",
      unitText: "Sealed Pack",
      ...fact,
    },
    context,
    "acceptance",
  );
  expect(receiptExceptions(accepted)).toEqual([]);
  expect(
    goodsReceiptRepository.recordAcceptance(
      row.publicId,
      {
        acceptedQuantity: "6",
        heldQuantity: "2",
        unitText: "Sealed Pack",
        ...fact,
      },
      context,
      "acceptance",
    ),
  ).toEqual(accepted);
  expect(() =>
    goodsReceiptRepository.recordAcceptance(
      row.publicId,
      { acceptedQuantity: "8", unitText: "Sealed Pack", ...fact },
      context,
      "again",
    ),
  ).toThrow(/Already Recorded/);
  expect(
    receiptExceptions({
      ...accepted,
      acceptance: { ...accepted.acceptance!, acceptedQuantity: "20" },
    }),
  ).toContain("Source Decision Quantities Exceed Delivered Quantity");
  expect(
    receiptExceptions({
      ...accepted,
      acceptance: { ...accepted.acceptance!, unitText: "Loose Piece" },
    }),
  ).toContain("Decision And Delivery Units Differ; No Conversion Applied");
  expect(stockStore.read()).toEqual(beforeStock);
  expect(financeStore.read()).toEqual(beforeMoney);
});

it("resolves a purchase request without inventing a patient and retains exact section/capture context", () => {
  const { request } = setup(),
    before = structuredClone(purchaseRequestStore.read());
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "purchase.forRequest",
    { request: request.publicId },
    display,
  )!;
  expect(nav.sections.map((r) => r.title)).toEqual([
    "Overview",
    "Requested Items",
    "Related Order Versions",
  ]);
  expect(resolveWorkspaceRecord(nav, context)?.headerTitle).toBe(
    "Purchase Requests > Gauze Pack · North Counter > Prepare Purchase Order",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
  ).toBeNull();
  expect(recordContextSources.purchase_request).toEqual([purchaseRequestStore]);
  expect(purchaseRequestStore.read()).toEqual(before);
});
it("links only exact order versions/items without substituting the latest supplier", () => {
  const { request, input } = setup(),
    order = purchaseOrderRepository.save(input, context, "linked-order");
  const later = {
    ...order,
    versions: [
      ...order.versions,
      {
        ...order.versions[0]!,
        version: 2,
        supplierName: "Different Later Supplier",
        items: order.versions[0]!.items.map((r) => ({
          ...r,
          requestLinks: [],
        })),
      },
    ],
  };
  const before = structuredClone(later),
    rows = requestOrderVersions(request, [later]);
  expect(rows).toHaveLength(1);
  expect(rows[0]?.version.version).toBe(1);
  expect(rows[0]?.version.supplierName).toBe("Aravali Supplies");
  expect(rows[0]?.items[0]?.description).toBe("Gauze Pack");
  expect(later).toEqual(before);
  expect(
    requestOrderVersions(request, [{ ...order, facilityId: "hospital" }]),
  ).toEqual([]);
  expect(
    requestOrderVersions(request, [
      {
        ...order,
        versions: order.versions.map((v) => ({
          ...v,
          items: v.items.map((i) => ({
            ...i,
            requestLinks: [
              { requestId: request.publicId, itemId: "wrong-item" },
            ],
          })),
        })),
      },
    ]),
  ).toEqual([]);
});

it("uses the selected version's supplier and facts while current order context follows the latest draft", () => {
  const { input } = setup(),
    order = purchaseOrderRepository.save(input, context, "version-context");
  const first = {
    ...order.versions[0]!,
    sourceIssue: {
      ...fact,
      recordedAt: "2026-12-04T02:00:00Z",
      recordedBy: context.actorId,
    },
  };
  const changed = {
    ...order,
    versions: [
      first,
      {
        ...order.versions[0]!,
        version: 2,
        supplierName: "Later Supplier Name",
        changeReason: "Corrected source name",
      },
    ],
  };
  purchaseOrderStore.write({ ...purchaseOrderStore.read(), orders: [changed] });
  const before = structuredClone(purchaseOrderStore.read()),
    display = {
      capabilities: displayCapabilities(context.actorId),
      modules: enabledModules(context.facilityId),
    };
  const exact = pageRegistry.recordNavigation(
    "purchase.versionIssue",
    { order: order.publicId, version: "1" },
    display,
  )!;
  const current = pageRegistry.recordNavigation(
    "purchase.order",
    { order: order.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(exact, context)?.headerTitle).toBe(
    "Purchase Orders > Aravali Supplies · Version 1 > Source Issue",
  );
  expect(resolveWorkspaceRecord(current, context)?.name).toBe(
    "Later Supplier Name",
  );
  const missing = pageRegistry.recordNavigation(
    "purchase.version",
    { order: order.publicId, version: "99" },
    display,
  )!;
  expect(resolveWorkspaceRecord(missing, context)).toBeNull();
  expect(
    resolveWorkspaceRecord(exact, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(purchaseOrderStore.read()).toEqual(before);
  expect(
    purchaseOrderStore.read().orders[0]?.versions[1]?.sourceIssue,
  ).toBeUndefined();
  expect(recordContextSources.purchase_order_version).toEqual([
    purchaseOrderStore,
  ]);
});

it("retains a scoped goods delivery's own history when its live order is unavailable", () => {
  const { input } = setup(),
    order = purchaseOrderRepository.save(
      input,
      context,
      "receipt-context-order",
    );
  purchaseOrderRepository.recordSourceIssue(
    order.publicId,
    1,
    fact,
    context,
    "receipt-context-issue",
  );
  const receipt = goodsReceiptRepository.record(
    delivery(order.publicId, 1, order.versions[0]!.items[0]!.lineId),
    context,
    "receipt-context",
  );
  const before = structuredClone(goodsReceiptStore.read()),
    display = {
      capabilities: displayCapabilities(context.actorId),
      modules: enabledModules(context.facilityId),
    };
  const nav = pageRegistry.recordNavigation(
    "purchase.receiptAcceptance",
    { receipt: receipt.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.headerTitle).toBe(
    "Goods Receipts > Source Gauze Pack > Source Acceptance",
  );
  expect(nav.sections.map((s) => s.title)).toEqual([
    "Delivery",
    "Source Acceptance",
    "Supplier Returns",
  ]);
  purchaseOrderStore.write({ ...purchaseOrderStore.read(), orders: [] });
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe("Source Gauze Pack");
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
  ).toBeNull();
  expect(goodsReceiptStore.read()).toEqual(before);
  expect(recordContextSources.purchase_receipt).toEqual([goodsReceiptStore]);
});
it("keeps goods acceptance and supplier-return capture on one receipt and delivery intake on the exact order version", () => {
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  for (const key of [
    "purchase.receiptAcceptanceNew",
    "purchase.returnForReceipt",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { receipt: "GRC-1" },
      display,
    )!;
    expect(nav.family).toBe("purchase_receipt");
    expect(nav.recordId).toBe("GRC-1");
  }
  const intake = pageRegistry.recordNavigation(
    "purchase.receiptForVersion",
    { order: "POR-1", version: "1" },
    display,
  )!;
  expect(intake.family).toBe("purchase_order_version");
  expect(intake.parameters).toEqual({ order: "POR-1", version: "1" });
  expect(
    pageRegistry.build("purchase.receiptDetail", { receipt: "GRC-1" }),
  ).toBe("/purchasing/receipts/GRC-1");
});

it("names purchase requests by their items while retaining repeated source lines and quantities", () => {
  const { request } = setup();
  const row = {
    ...request,
    items: [
      ...request.items,
      { ...request.items[0]!, publicId: "second-line", quantity: "5" },
      {
        ...request.items[0]!,
        publicId: "third-line",
        description: "Examination Gloves",
      },
      {
        ...request.items[0]!,
        publicId: "fourth-line",
        description: "Sample Containers",
      },
    ],
  };
  const before = structuredClone(row);
  expect(purchaseRequestLabel(request)).toBe("Gauze Pack");
  expect(purchaseRequestLabel(row)).toBe(
    "Gauze Pack · Examination Gloves +1 More",
  );
  expect(row).toEqual(before);
  expect(row.items).toHaveLength(4);
});
