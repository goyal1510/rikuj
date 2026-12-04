"use client";
import {
  stockCountSchema,
  type StockCountInput,
  type StockCountView,
} from "@rikuj/care-contracts/stock-view";
import { subtractDecimalAmounts } from "@rikuj/values/decimal";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { stockStore, getStockHolding, stockBalance } from "./local-repository";
type State = {
  version: 1;
  next: number;
  counts: StockCountView[];
  receipts: Record<string, { signature: string; publicId: string }>;
};
const initial: State = { version: 1, next: 1, counts: [], receipts: {} };
export const stockCountStore = createBrowserStore(
  "rikuj.local.stock-counts.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 && Array.isArray(state.counts) && state.receipts
      ? state
      : initial;
  },
);
export function countDifference(row: StockCountView) {
  if (row.countedUnit !== row.comparison.unitText)
    return { label: "Units Differ; No Conversion Applied" };
  if (row.comparison.quantity === undefined)
    return { label: "Recorded Comparison Unavailable" };
  try {
    const quantity = subtractDecimalAmounts(
      row.countedQuantity,
      row.comparison.quantity,
    );
    return { quantity, label: `${quantity} ${row.countedUnit}` };
  } catch {
    return { label: "Difference Exceeds Supported Precision" };
  }
}
export const stockCountRepository = {
  record(input: StockCountInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = stockCountSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = stockCountStore.read();
    const signature = JSON.stringify({ action: "count", data, context });
    const prior = state.receipts[key];
    if (prior) {
      if (prior.signature !== signature)
        throw new Error("Save Reference Was Used For A Different Stock Count");
      const row = state.counts.find(
        (row) => row.publicId === prior.publicId && inLocalScope(row, context),
      );
      if (!row) throw new Error("Count Not Available In This Workspace");
      return row;
    }
    const holding = getStockHolding(data.holdingId, context);
    let comparisonQuantity: string | undefined;
    let comparisonNote: string | undefined;
    const movements = stockStore
      .read()
      .movements.filter(
        (row) =>
          row.holdingId === holding.publicId && inLocalScope(row, context),
      );
    try {
      comparisonQuantity = stockBalance(holding, movements);
    } catch {
      comparisonNote =
        "Recorded Balance Exceeds Supported Precision; Count Preserved Without A Calculated Comparison";
    }
    if (data.correctionOf) {
      const original = state.counts.find(
        (row) =>
          row.publicId === data.correctionOf &&
          row.holdingId === holding.publicId &&
          inLocalScope(row, context),
      );
      if (!original)
        throw new Error("Original Count Does Not Belong To This Holding");
      if (!data.changeReason)
        throw new Error("Record Why This Count Evidence Changes");
      if (state.counts.some((row) => row.correctionOf === original.publicId))
        throw new Error(
          "This Count Already Has A Correction; Open Its Latest Source Record",
        );
    }
    const recordedAt = new Date().toISOString();
    const row: StockCountView = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-CNT-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt,
      recordedBy: context.actorId,
      comparison: {
        quantity: comparisonQuantity,
        unitText: holding.unitText,
        openingQuantity: holding.openingQuantity,
        movementIds: movements.map((row) => row.publicId),
        capturedAt: recordedAt,
        note: comparisonNote,
      },
    };
    stockCountStore.write({
      ...state,
      next: state.next + 1,
      counts: [...state.counts, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId },
      },
    });
    return row;
  },
};
