"use client";
import {
  supplyReturnSchema,
  returnReceiptSchema,
  type SupplyReturnInput,
  type SupplyReturnView,
  type ReturnReceiptInput,
} from "@rikuj/care-contracts/dispensing-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { supplyStore, supplyInScope } from "./supply-repository";
type State = {
  version: 1;
  next: number;
  requests: SupplyReturnView[];
  receipts: Record<string, { signature: string; publicId: string }>;
};
const initial: State = { version: 1, next: 1, requests: [], receipts: {} };
export const supplyReturnStore = createBrowserStore(
  "rikuj.local.supply-returns.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.requests) &&
      state.receipts
      ? state
      : initial;
  },
);
export function returnInScope(
  row: SupplyReturnView,
  context: LocalActionContext,
) {
  return (
    inLocalScope(row, context) &&
    supplyStore
      .read()
      .supplies.some(
        (supply) =>
          supply.publicId === row.supplyId &&
          supplyInScope(supply, context) &&
          supply.patientId === row.patientId,
      )
  );
}
function replay(key: string, signature: string, context: LocalActionContext) {
  if (!key) throw new Error("A Save Reference Is Required");
  const receipt = supplyReturnStore.read().receipts[key];
  if (!receipt) return;
  if (receipt.signature !== signature)
    throw new Error("Save Reference Was Used For Different Return Details");
  const row = supplyReturnStore
    .read()
    .requests.find(
      (row) => row.publicId === receipt.publicId && returnInScope(row, context),
    );
  if (!row) throw new Error("Return Not Available In This Workspace");
  return row;
}
export const supplyReturnRepository = {
  request(input: SupplyReturnInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = supplyReturnSchema.parse(input);
    const signature = JSON.stringify({ action: "request", data, context });
    const prior = replay(key, signature, context);
    if (prior) return prior;
    const supply = supplyStore
      .read()
      .supplies.find(
        (row) => row.publicId === data.supplyId && supplyInScope(row, context),
      );
    if (!supply?.handover)
      throw new Error("A Return Request Needs Its Recorded Original Handover");
    const state = supplyReturnStore.read();
    const row: SupplyReturnView = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-RET-${String(state.next).padStart(8, "0")}`,
      patientId: supply.patientId,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    supplyReturnStore.write({
      ...state,
      next: state.next + 1,
      requests: [...state.requests, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId },
      },
    });
    return row;
  },
  receive(
    publicId: string,
    input: ReturnReceiptInput,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = returnReceiptSchema.parse(input);
    const signature = JSON.stringify({
      action: "receipt",
      publicId,
      data,
      context,
    });
    const prior = replay(key, signature, context);
    if (prior) return prior;
    const state = supplyReturnStore.read();
    const row = state.requests.find(
      (row) => row.publicId === publicId && returnInScope(row, context),
    );
    if (!row) throw new Error("Return Request Not Available In This Workspace");
    if (row.receipt)
      throw new Error(
        "Receipt Is Already Recorded; Corrections Need Separate Review",
      );
    const saved = {
      ...row,
      receipt: {
        ...data,
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
      },
    };
    supplyReturnStore.write({
      ...state,
      requests: state.requests.map((entry) =>
        entry.publicId === publicId ? saved : entry,
      ),
      receipts: { ...state.receipts, [key]: { signature, publicId } },
    });
    return saved;
  },
};
