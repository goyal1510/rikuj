"use client";
import {
  stockHoldingSchema,
  stockMovementSchema,
  type StockConditionView,
  type StockHoldingInput,
  type StockHoldingView,
  type StockMovementInput,
  type StockMovementView,
} from "@rikuj/care-contracts/stock-view";
import {
  addDecimalAmounts,
  subtractDecimalAmounts,
} from "@rikuj/values/decimal";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { directoryRepository } from "../directories/local-repository";
type State = {
  version: 1;
  next: number;
  holdings: StockHoldingView[];
  movements: StockMovementView[];
  conditions: StockConditionView[];
  receipts: Record<
    string,
    {
      signature: string;
      publicId: string;
      kind: "holding" | "movement" | "condition";
    }
  >;
};
const initial: State = {
  version: 1,
  next: 1,
  holdings: [],
  movements: [],
  conditions: [],
  receipts: {},
};
export const stockStore = createBrowserStore(
  "rikuj.local.stock.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.holdings) &&
      Array.isArray(state.movements) &&
      state.receipts
      ? { ...state, conditions: state.conditions ?? [] }
      : initial;
  },
);
export function stockBalance(
  holding: StockHoldingView,
  movements: StockMovementView[],
) {
  return movements
    .filter(
      (row) =>
        row.holdingId === holding.publicId &&
        row.organizationId === holding.organizationId &&
        row.facilityId === holding.facilityId,
    )
    .reduce(
      (balance, row) =>
        row.direction === "in"
          ? addDecimalAmounts(balance, row.quantity)
          : subtractDecimalAmounts(balance, row.quantity),
      holding.openingQuantity,
    );
}
export function getStockHolding(publicId: string, context: LocalActionContext) {
  const row = stockStore
    .read()
    .holdings.find(
      (row) => row.publicId === publicId && inLocalScope(row, context),
    );
  if (!row) throw new Error("Stock Holding Not Available In This Workspace");
  return row;
}
function replay(
  key: string,
  signature: string,
  kind: "holding" | "movement" | "condition",
  context: LocalActionContext,
) {
  if (!key) throw new Error("A Save Reference Is Required");
  const state = stockStore.read();
  const receipt = state.receipts[key];
  if (!receipt) return;
  if (receipt.signature !== signature || receipt.kind !== kind)
    throw new Error("Save Reference Was Used For Different Stock Details");
  if (kind === "holding") return getStockHolding(receipt.publicId, context);
  if (kind === "condition") {
    const row = state.conditions.find(
      (row) => row.publicId === receipt.publicId && inLocalScope(row, context),
    );
    if (!row)
      throw new Error("Source Condition Not Available In This Workspace");
    getStockHolding(row.holdingId, context);
    return row;
  }
  const row = state.movements.find(
    (row) => row.publicId === receipt.publicId && inLocalScope(row, context),
  );
  if (!row) throw new Error("Stock Movement Not Available In This Workspace");
  getStockHolding(row.holdingId, context);
  return row;
}
export function stockAvailability(
  holding: StockHoldingView,
  conditions: StockConditionView[],
) {
  return (
    conditions
      .filter(
        (row) =>
          row.holdingId === holding.publicId &&
          row.organizationId === holding.organizationId &&
          row.facilityId === holding.facilityId,
      )
      .at(-1)?.availability ?? holding.availability
  );
}
export const stockRepository = {
  condition(
    holdingId: string,
    expectedCount: number,
    availability: StockHoldingInput["availability"],
    basis: string,
    sourceParty: string,
    sourceTimingText: string,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    if (
      !["available", "held", "not_recorded"].includes(availability) ||
      !basis.trim() ||
      !sourceParty.trim() ||
      !sourceTimingText.trim()
    )
      throw new Error(
        "Record The Source Availability, Basis, Party And Timing",
      );
    const signature = JSON.stringify({
      action: "condition",
      holdingId,
      expectedCount,
      availability,
      basis: basis.trim(),
      sourceParty: sourceParty.trim(),
      sourceTimingText: sourceTimingText.trim(),
      context,
    });
    const prior = replay(key, signature, "condition", context);
    if (prior) return prior as StockConditionView;
    getStockHolding(holdingId, context);
    const state = stockStore.read();
    if (
      state.conditions.filter((row) => row.holdingId === holdingId).length !==
      expectedCount
    )
      throw new Error(
        "Availability Changed; Reload Before Recording Another Source Condition",
      );
    const row: StockConditionView = {
      holdingId,
      availability,
      basis: basis.trim(),
      sourceParty: sourceParty.trim(),
      sourceTimingText: sourceTimingText.trim(),
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-STC-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    stockStore.write({
      ...state,
      next: state.next + 1,
      conditions: [...state.conditions, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId, kind: "condition" },
      },
    });
    return row;
  },
  open(input: StockHoldingInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = stockHoldingSchema.parse(input);
    const signature = JSON.stringify({ action: "opening", data, context });
    const prior = replay(key, signature, "holding", context);
    if (prior) return prior as StockHoldingView;
    if (
      data.productId &&
      !directoryRepository.get("products", data.productId, context)
    )
      throw new Error("Product Not Available In This Workspace");
    const state = stockStore.read();
    const row: StockHoldingView = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-STK-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    stockStore.write({
      ...state,
      next: state.next + 1,
      holdings: [...state.holdings, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId, kind: "holding" },
      },
    });
    return row;
  },
  movement(
    input: StockMovementInput,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = stockMovementSchema.parse(input);
    const signature = JSON.stringify({ action: "movement", data, context });
    const prior = replay(key, signature, "movement", context);
    if (prior) return prior as StockMovementView;
    const holding = getStockHolding(data.holdingId, context);
    if (data.unitText !== holding.unitText)
      throw new Error(
        "Source Movement Unit Must Match This Holding; No Pack Conversion Is Inferred",
      );
    const state = stockStore.read();
    const row: StockMovementView = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-STM-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    stockBalance(holding, [...state.movements, row]);
    stockStore.write({
      ...state,
      next: state.next + 1,
      movements: [...state.movements, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId, kind: "movement" },
      },
    });
    return row;
  },
  reverse(
    publicId: string,
    reason: string,
    sourceParty: string,
    sourceTimingText: string,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    if (!reason.trim() || !sourceParty.trim() || !sourceTimingText.trim())
      throw new Error("Record The Source Correction Reason, Party And Timing");
    const signature = JSON.stringify({
      action: "reverse",
      publicId,
      reason: reason.trim(),
      sourceParty: sourceParty.trim(),
      sourceTimingText: sourceTimingText.trim(),
      context,
    });
    const prior = replay(key, signature, "movement", context);
    if (prior) return prior as StockMovementView;
    const state = stockStore.read();
    const original = state.movements.find(
      (row) => row.publicId === publicId && inLocalScope(row, context),
    );
    if (!original) throw new Error("Movement Not Available In This Workspace");
    if (state.movements.some((row) => row.reversesId === publicId))
      throw new Error("This Source Movement Already Has A Reversal");
    const holding = getStockHolding(original.holdingId, context);
    const row: StockMovementView = {
      ...original,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-STM-${String(state.next).padStart(8, "0")}`,
      direction: original.direction === "in" ? "out" : "in",
      purpose: "count_correction",
      sourceParty: sourceParty.trim(),
      sourceTimingText: sourceTimingText.trim(),
      sourceContext: reason.trim(),
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
      reversesId: original.publicId,
    };
    stockBalance(holding, [...state.movements, row]);
    stockStore.write({
      ...state,
      next: state.next + 1,
      movements: [...state.movements, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId, kind: "movement" },
      },
    });
    return row;
  },
};
