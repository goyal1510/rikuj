"use client";
import {
  patientReferenceInputSchema,
  type PatientReferenceInput,
  type PatientReferenceView,
} from "@rikuj/care-contracts/patient-reference-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "./local-repository";
const initial: {
  version: 1;
  references: PatientReferenceView[];
  next: number;
  receipts: Record<string, { signature: string; publicId: string }>;
} = { version: 1, references: [], next: 1, receipts: {} };
export const referenceStore = createBrowserStore(
  "rikuj.local.patient-references.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 &&
      Array.isArray(state.references) &&
      state.receipts
      ? state
      : initial;
  },
);
export const referenceRepository = {
  record(
    patientId: string,
    input: PatientReferenceInput,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "registration");
    if (!patientRepository.get(context, patientId))
      throw new Error("Patient Not Found In This Workspace");
    const data = patientReferenceInputSchema.parse(input);
    const state = referenceStore.read();
    const signature = JSON.stringify({ patientId, data, context });
    if (!key) throw new Error("A Save Reference Is Required");
    const receipt = state.receipts[key];
    if (receipt) {
      if (receipt.signature !== signature)
        throw new Error("Save Reference Was Used For Different Details");
      const saved = state.references.find(
        (row) =>
          row.publicId === receipt.publicId && inLocalScope(row, context),
      );
      if (!saved) throw new Error("Saved Reference Not Available");
      return saved;
    }
    const existing = state.references.find(
      (row) =>
        row.patientId === patientId &&
        inLocalScope(row, context) &&
        row.issuerName === data.issuerName &&
        row.referenceValue === data.referenceValue &&
        row.referenceSystem === data.referenceSystem &&
        row.sourceContext === data.sourceContext,
    );
    if (existing) {
      referenceStore.write({
        ...state,
        receipts: {
          ...state.receipts,
          [key]: { signature, publicId: existing.publicId },
        },
      });
      return existing;
    }
    const row: PatientReferenceView = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-REF-${String(state.next).padStart(8, "0")}`,
      patientId,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
      reviewFlags: [],
    };
    referenceStore.write({
      ...state,
      next: state.next + 1,
      references: [...state.references, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId },
      },
    });
    return row;
  },
  flag(publicId: string, reason: string, context: LocalActionContext) {
    assertLocalDuty(context, "registration");
    if (!reason.trim()) throw new Error("Enter A Review Reason");
    if (reason.trim().length > 2000)
      throw new Error("Keep The Review Reason Within 2000 Characters");
    const state = referenceStore.read();
    const record = state.references.find(
      (row) => row.publicId === publicId && inLocalScope(row, context),
    );
    if (!record || !patientRepository.get(context, record.patientId))
      throw new Error("Source Reference Not Available In This Workspace");
    if (record.reviewFlags.at(-1)?.reason === reason.trim()) return;
    referenceStore.write({
      ...state,
      references: state.references.map((row) =>
        row === record
          ? {
              ...row,
              reviewFlags: [
                ...row.reviewFlags,
                {
                  at: new Date().toISOString(),
                  actorId: context.actorId,
                  reason: reason.trim(),
                },
              ],
            }
          : row,
      ),
    });
  },
};
