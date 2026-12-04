"use client";
import {
  supplierReturnSchema,
  supplierReturnEventSchema,
  type SupplierReturnInput,
  type SupplierReturnEventInput,
  type SupplierReturnView,
} from "@rikuj/care-contracts/purchasing-return-view";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { getGoodsReceipt } from "./receipt-repository";
type State = {
  version: 1;
  next: number;
  returns: SupplierReturnView[];
  receipts: Record<string, { signature: string; publicId: string }>;
};
const initial: State = { version: 1, next: 1, returns: [], receipts: {} };
export const supplierReturnStore = createBrowserStore(
  "rikuj.local.supplier-returns.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.returns) &&
      state.receipts
      ? state
      : initial;
  },
);
export function getSupplierReturn(
  publicId: string,
  context: LocalActionContext,
) {
  const row = supplierReturnStore
    .read()
    .returns.find(
      (row) => row.publicId === publicId && inLocalScope(row, context),
    );
  if (!row) throw new Error("Supplier Return Not Available In This Workspace");
  getGoodsReceipt(row.receiptId, context);
  return row;
}
export function supplierReturnContext(row: SupplierReturnView) {
  return row.supplierReceipt
    ? "Supplier Receipt Recorded"
    : row.handover
      ? "Source Handover Recorded"
      : "Return Requested";
}
export function supplierReturnExceptions(
  row: SupplierReturnView,
  delivered?: { deliveredQuantity: string; deliveredUnit: string },
) {
  const notes: string[] = [];
  if (row.supplierReceipt && !row.handover)
    notes.push("Supplier Receipt Has No Recorded Handover Source");
  if (delivered) {
    if (row.requestedUnit !== delivered.deliveredUnit)
      notes.push(
        "Requested And Original Delivery Units Differ; No Conversion Applied",
      );
    else if (
      compareDecimalAmounts(
        row.requestedQuantity,
        delivered.deliveredQuantity,
      ) > 0
    )
      notes.push("Requested Quantity Exceeds This Original Delivery");
  }
  if (row.handover) {
    if (row.handover.unitText !== row.requestedUnit)
      notes.push("Handover And Request Units Differ; No Conversion Applied");
    else if (
      compareDecimalAmounts(row.handover.quantity, row.requestedQuantity) > 0
    )
      notes.push("Source Handover Exceeds Requested Quantity");
  }
  if (row.supplierReceipt && row.handover) {
    if (row.supplierReceipt.unitText !== row.handover.unitText)
      notes.push(
        "Supplier Receipt And Handover Units Differ; No Conversion Applied",
      );
    else if (
      compareDecimalAmounts(
        row.supplierReceipt.quantity,
        row.handover.quantity,
      ) > 0
    )
      notes.push("Supplier Source Receipt Exceeds Recorded Handover");
  }
  return notes;
}
export const supplierReturnRepository = {
  request(
    input: SupplierReturnInput,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = supplierReturnSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = supplierReturnStore.read();
    const signature = JSON.stringify({ action: "request", data, context });
    const prior = state.receipts[key];
    if (prior) {
      if (prior.signature !== signature)
        throw new Error("Save Reference Was Used For Different Return Details");
      return getSupplierReturn(prior.publicId, context);
    }
    getGoodsReceipt(data.receiptId, context);
    const row: SupplierReturnView = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-SRT-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    supplierReturnStore.write({
      ...state,
      next: state.next + 1,
      returns: [...state.returns, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId },
      },
    });
    return row;
  },
  recordEvent(
    publicId: string,
    kind: "handover" | "supplierReceipt",
    input: SupplierReturnEventInput,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    if (kind !== "handover" && kind !== "supplierReceipt")
      throw new Error("Unsupported Supplier Return Event");
    const data = supplierReturnEventSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = supplierReturnStore.read();
    const signature = JSON.stringify({ action: kind, publicId, data, context });
    const prior = state.receipts[key];
    if (prior) {
      if (prior.signature !== signature)
        throw new Error("Save Reference Was Used For A Different Return Event");
      return getSupplierReturn(prior.publicId, context);
    }
    const row = getSupplierReturn(publicId, context);
    if (row[kind]) throw new Error("This Source Event Is Already Recorded");
    const saved = {
      ...row,
      [kind]: {
        ...data,
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
      },
    };
    supplierReturnStore.write({
      ...state,
      returns: state.returns.map((item) =>
        item.publicId === publicId ? saved : item,
      ),
      receipts: { ...state.receipts, [key]: { signature, publicId } },
    });
    return saved;
  },
};
