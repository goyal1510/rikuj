import { expect, it } from "vitest";
import type {
  PurchaseRequestView,
  PurchaseOrderView,
  GoodsReceiptView,
} from "../../packages/contracts/care/src/purchasing-view";
import type { SupplierReturnView } from "../../packages/contracts/care/src/purchasing-return-view";
import {
  purchaseRequestRows,
  purchaseOrderRows,
  goodsReceiptRows,
  supplierReturnRows,
} from "../../apps/care/web/src/features/purchasing/queue-projection";
const scope = { organizationId: "savera", facilityId: "hospital" };
const recorded = {
  recordedAt: "2026-12-04T00:00:00Z",
  recordedBy: "administrator",
};
const request: PurchaseRequestView = {
  ...scope,
  ...recorded,
  publicId: "request",
  requestingFunction: "Stores",
  destinationText: "Main Store",
  reason: "Source request",
  items: [
    {
      publicId: "requested-item",
      description: "Gauze",
      quantity: "10",
      unitText: "Pack",
    },
  ],
};
const order: PurchaseOrderView = {
  ...scope,
  publicId: "order",
  versions: [
    {
      ...recorded,
      version: 1,
      supplierName: "Earlier Supplier",
      deliveryLocation: "Main Store",
      items: [
        {
          lineId: "line",
          description: "Gauze",
          quantity: "10",
          unitText: "Pack",
          requestLinks: [{ requestId: "request", itemId: "requested-item" }],
          associationBasis: "Source line reference",
        },
      ],
      sourceIssue: {
        ...recorded,
        sourceName: "Order Copy",
        sourceTimingText: "Earlier",
        evidence: "Version one source",
      },
    },
  ],
};
const receipt: GoodsReceiptView = {
  ...scope,
  ...recorded,
  publicId: "receipt",
  orderId: "order",
  orderVersion: 1,
  lineId: "line",
  deliveredDescription: "Source Gauze",
  deliveredQuantity: "6",
  deliveredUnit: "Pack",
  associationBasis: "Version one delivery",
  custodyContext: "Main Store",
  sourceName: "Delivery Note",
  sourceTimingText: "Earlier",
  evidence: "Six packs supplied",
};
const returned: SupplierReturnView = {
  ...scope,
  ...recorded,
  publicId: "return",
  receiptId: "receipt",
  requestedDestination: "Supplier Counter",
  requestedQuantity: "1",
  requestedUnit: "Pack",
  reason: "Packaging",
  sourceName: "Return Note",
  sourceTimingText: "Later",
  evidence: "One pack request",
};
const revised: PurchaseOrderView = {
  ...order,
  versions: [
    ...order.versions,
    {
      ...order.versions[0]!,
      version: 2,
      supplierName: "Revised Supplier",
      sourceIssue: undefined,
    },
  ],
};
it("summarises current versions without erasing historical source issue or changing source records", () => {
  const before = JSON.stringify(revised);
  const rows = purchaseOrderRows(
    [
      revised,
      { ...order, publicId: "foreign", organizationId: "other" },
      { ...order, publicId: "empty", versions: [] },
    ],
    scope,
  );
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({
    current: { version: 2, supplierName: "Revised Supplier" },
    context: "No Source Issue Recorded",
    sourceIssueVersions: 1,
  });
  expect(JSON.stringify(revised)).toBe(before);
});
it("keeps request-version links scoped and counts only actual requested item associations", () => {
  const wrongItem = {
    ...order,
    publicId: "wrong-item",
    versions: [
      {
        ...order.versions[0]!,
        items: [
          {
            ...order.versions[0]!.items[0]!,
            requestLinks: [{ requestId: "request", itemId: "missing" }],
          },
        ],
      },
    ],
  };
  const rows = purchaseRequestRows(
    [request, { ...request, facilityId: "other" }],
    [revised, wrongItem, { ...order, facilityId: "other" }],
    scope,
  );
  expect(rows).toHaveLength(1);
  expect(rows[0]?.linkedVersions).toBe(2);
  expect(rows[0]?.record.neededOn).toBeUndefined();
});
it("delivery source labels use the exact original version and line, never a later supplier or foreign lookup", () => {
  const before = JSON.stringify(receipt);
  expect(goodsReceiptRows([receipt], [revised], scope)[0]).toMatchObject({
    orderLabel: "Earlier Supplier · Version 1",
    context: "Awaiting Source Evidence",
    record: { deliveredQuantity: "6" },
  });
  for (const unavailable of [
    [{ ...order, facilityId: "other" }],
    [{ ...order, versions: [{ ...order.versions[0]!, items: [] }] }],
    [],
  ]) {
    const row = goodsReceiptRows([receipt], unavailable, scope)[0]!;
    expect(row.order).toBeUndefined();
    expect(row.orderLabel).toBe("Source Order Version Not Currently Available");
    expect(row.record.deliveredDescription).toBe("Source Gauze");
  }
  expect(
    goodsReceiptRows([{ ...receipt, organizationId: "other" }], [order], scope),
  ).toEqual([]);
  expect(JSON.stringify(receipt)).toBe(before);
});
it("return accounts retain their own facts when the original delivery is unavailable, without borrowing a foreign delivery", () => {
  expect(supplierReturnRows([returned], [receipt], scope)[0]?.delivery).toBe(
    "Source Gauze · 6 Pack",
  );
  const row = supplierReturnRows(
    [returned, { ...returned, facilityId: "other" }],
    [{ ...receipt, organizationId: "other" }],
    scope,
  );
  expect(row).toHaveLength(1);
  expect(row[0]).toMatchObject({
    receipt: undefined,
    delivery: "Original Delivery Not Currently Available",
    record: {
      requestedQuantity: "1",
      requestedDestination: "Supplier Counter",
    },
  });
  expect(returned.handover).toBeUndefined();
  expect(returned.supplierReceipt).toBeUndefined();
});
