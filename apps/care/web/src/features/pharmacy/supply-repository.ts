"use client";
import {
  supplyInputSchema,
  type SupplyInput,
  type SupplyView,
} from "@rikuj/care-contracts/dispensing-view";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { prescriptionStore } from "../clinical/prescription-repository";
import { patientRepository } from "../patients/local-repository";
import { stockStore, getStockHolding } from "../stock/local-repository";
type State = {
  version: 1;
  next: number;
  supplies: SupplyView[];
  receipts: Record<string, { signature: string; publicId: string }>;
};
const initial: State = { version: 1, next: 1, supplies: [], receipts: {} };
export const supplyStore = createBrowserStore(
  "rikuj.local.supplies.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.supplies) &&
      state.receipts
      ? state
      : initial;
  },
);
export function supplyInScope(row: SupplyView, context: LocalActionContext) {
  return (
    inLocalScope(row, context) &&
    Boolean(patientRepository.get(context, row.patientId))
  );
}
function exactInstruction(
  id: string,
  version: number,
  lineId: string,
  context: LocalActionContext,
) {
  const row = prescriptionStore
    .read()
    .prescriptions.find(
      (row) => row.publicId === id && inLocalScope(row, context),
    );
  const source = row?.versions.find(
    (row) => row.version === version && row.issued,
  );
  const line = source?.data.items.find((line) => line.lineId === lineId);
  if (
    !row ||
    !source ||
    !line ||
    !patientRepository.get(context, row.patientId)
  )
    throw new Error("Issued Instruction Not Available In This Workspace");
  return { record: row, version: source, line };
}
function replay(key: string, signature: string, context: LocalActionContext) {
  if (!key) throw new Error("A Save Reference Is Required");
  const receipt = supplyStore.read().receipts[key];
  if (!receipt) return;
  if (receipt.signature !== signature)
    throw new Error("Save Reference Was Used For Different Supply Details");
  const row = supplyStore
    .read()
    .supplies.find(
      (row) => row.publicId === receipt.publicId && supplyInScope(row, context),
    );
  if (!row) throw new Error("Saved Supply Not Available In This Workspace");
  return row;
}
export const supplyRepository = {
  prepare(input: SupplyInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = supplyInputSchema.parse(input);
    const signature = JSON.stringify({ action: "prepare", data, context });
    const prior = replay(key, signature, context);
    if (prior) return prior;
    const instruction = exactInstruction(
      data.prescriptionId,
      data.prescriptionVersion,
      data.lineId,
      context,
    );
    if (
      instruction.record.versions.filter((row) => row.issued).at(-1)
        ?.version !== data.prescriptionVersion
    )
      throw new Error(
        "A Newer Issued Instruction Is Available; Review That Exact Version",
      );
    if (data.holdingId) getStockHolding(data.holdingId, context);
    const state = supplyStore.read();
    const row: SupplyView = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-SUP-${String(state.next).padStart(8, "0")}`,
      patientId: instruction.record.patientId,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    supplyStore.write({
      ...state,
      next: state.next + 1,
      supplies: [...state.supplies, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId },
      },
    });
    return row;
  },
  handover(
    publicId: string,
    sourceParty: string,
    sourceTimingText: string,
    recipientContext: string,
    evidence: string,
    stockMovementId: string | undefined,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    if (
      !sourceParty.trim() ||
      !sourceTimingText.trim() ||
      !recipientContext.trim() ||
      !evidence.trim()
    )
      throw new Error(
        "Record The Source Party, Timing, Recipient Context And Handover Evidence",
      );
    const signature = JSON.stringify({
      action: "handover",
      publicId,
      sourceParty: sourceParty.trim(),
      sourceTimingText: sourceTimingText.trim(),
      recipientContext: recipientContext.trim(),
      evidence: evidence.trim(),
      stockMovementId,
      context,
    });
    const prior = replay(key, signature, context);
    if (prior) return prior;
    const state = supplyStore.read();
    const row = state.supplies.find(
      (row) => row.publicId === publicId && supplyInScope(row, context),
    );
    if (!row) throw new Error("Supply Not Available In This Workspace");
    if (row.handover)
      throw new Error(
        "Handover Is Already Recorded; Corrections Need Separate Review",
      );
    exactInstruction(
      row.prescriptionId,
      row.prescriptionVersion,
      row.lineId,
      context,
    );
    if (stockMovementId) {
      const stock = stockStore.read();
      const movement = stock.movements.find(
        (entry) =>
          entry.publicId === stockMovementId &&
          inLocalScope(entry, context) &&
          entry.holdingId === row.holdingId &&
          entry.direction === "out",
      );
      if (
        !movement ||
        movement.unitText !== row.unitText ||
        compareDecimalAmounts(movement.quantity, row.quantity) !== 0 ||
        stock.movements.some((entry) => entry.reversesId === stockMovementId)
      )
        throw new Error(
          "Choose An Unreversed Same-Unit Outgoing Movement For This Exact Holding And Quantity",
        );
      if (
        state.supplies.some(
          (entry) => entry.handover?.stockMovementId === stockMovementId,
        )
      )
        throw new Error(
          "That Source Movement Is Already Linked To Another Handover",
        );
    }
    const saved: SupplyView = {
      ...row,
      handover: {
        sourceParty: sourceParty.trim(),
        sourceTimingText: sourceTimingText.trim(),
        recipientContext: recipientContext.trim(),
        evidence: evidence.trim(),
        stockMovementId,
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
      },
    };
    supplyStore.write({
      ...state,
      supplies: state.supplies.map((entry) =>
        entry.publicId === publicId ? saved : entry,
      ),
      receipts: { ...state.receipts, [key]: { signature, publicId } },
    });
    return saved;
  },
};
