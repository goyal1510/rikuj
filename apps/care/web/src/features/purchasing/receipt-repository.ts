"use client";
import {
  goodsReceiptSchema,
  goodsAcceptanceSchema,
  type GoodsReceiptInput,
  type GoodsAcceptanceInput,
  type GoodsReceiptView,
} from "@rikuj/care-contracts/purchasing-view";
import {
  addDecimalAmounts,
  compareDecimalAmounts,
} from "@rikuj/values/decimal";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { getPurchaseOrder } from "./order-repository";
type State = {
  version: 1;
  next: number;
  deliveries: GoodsReceiptView[];
  receipts: Record<string, { signature: string; publicId: string }>;
};
const initial: State = { version: 1, next: 1, deliveries: [], receipts: {} };
export const goodsReceiptStore = createBrowserStore(
  "rikuj.local.goods-receipts.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.deliveries) &&
      state.receipts
      ? state
      : initial;
  },
);
export function getGoodsReceipt(publicId: string, context: LocalActionContext) {
  const row = goodsReceiptStore
    .read()
    .deliveries.find(
      (row) => row.publicId === publicId && inLocalScope(row, context),
    );
  if (!row) throw new Error("Goods Receipt Not Available In This Workspace");
  getPurchaseOrder(row.orderId, context);
  return row;
}
export function receiptExceptions(row: GoodsReceiptView) {
  const items: string[] = [];
  if (!row.acceptance) return ["Source Acceptance Not Recorded"];
  const decision = row.acceptance;
  if (decision.unitText !== row.deliveredUnit)
    items.push("Decision And Delivery Units Differ; No Conversion Applied");
  else {
    const stated = [
      decision.acceptedQuantity,
      decision.rejectedQuantity,
      decision.heldQuantity,
    ].filter((value): value is string => value !== undefined);
    try {
      const total = stated.reduce(
        (total, value) => addDecimalAmounts(total, value),
        "0",
      );
      const comparison = compareDecimalAmounts(total, row.deliveredQuantity);
      if (comparison > 0)
        items.push("Source Decision Quantities Exceed Delivered Quantity");
      else if (comparison < 0)
        items.push("Delivered Quantity Has Unclassified Or Unstated Portions");
    } catch {
      items.push("Source Decision Total Exceeds Supported Precision");
    }
  }
  return items;
}
export const goodsReceiptRepository = {
  record(input: GoodsReceiptInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = goodsReceiptSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = goodsReceiptStore.read();
    const signature = JSON.stringify({ action: "receive", data, context });
    const prior = state.receipts[key];
    if (prior) {
      if (prior.signature !== signature)
        throw new Error(
          "Save Reference Was Used For Different Delivery Details",
        );
      return getGoodsReceipt(prior.publicId, context);
    }
    const order = getPurchaseOrder(data.orderId, context);
    const version = order.versions.find(
      (row) => row.version === data.orderVersion,
    );
    if (!version?.sourceIssue)
      throw new Error(
        "Choose An Exact Order Version With Recorded Source Issue",
      );
    if (!version.items.some((item) => item.lineId === data.lineId))
      throw new Error("Order Line Does Not Belong To This Exact Version");
    const row: GoodsReceiptView = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-GRC-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    goodsReceiptStore.write({
      ...state,
      next: state.next + 1,
      deliveries: [...state.deliveries, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId },
      },
    });
    return row;
  },
  recordAcceptance(
    publicId: string,
    input: GoodsAcceptanceInput,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = goodsAcceptanceSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = goodsReceiptStore.read();
    const signature = JSON.stringify({
      action: "acceptance",
      publicId,
      data,
      context,
    });
    const prior = state.receipts[key];
    if (prior) {
      if (prior.signature !== signature)
        throw new Error(
          "Save Reference Was Used For A Different Source Decision",
        );
      return getGoodsReceipt(prior.publicId, context);
    }
    const row = getGoodsReceipt(publicId, context);
    if (row.acceptance)
      throw new Error("Source Acceptance Is Already Recorded");
    const saved = {
      ...row,
      acceptance: {
        ...data,
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
      },
    };
    goodsReceiptStore.write({
      ...state,
      deliveries: state.deliveries.map((item) =>
        item.publicId === publicId ? saved : item,
      ),
      receipts: { ...state.receipts, [key]: { signature, publicId } },
    });
    return saved;
  },
};
