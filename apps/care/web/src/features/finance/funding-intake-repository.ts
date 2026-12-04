"use client";
import {
  fundingIntakeSchema,
  type FundingIntakeInput,
  type FundingIntakeView,
} from "@rikuj/care-contracts/funding-intake-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { directoryRepository } from "../directories/local-repository";
import { getLocalDocument } from "../documents/local-repository";
const initial: {
  version: 1;
  arrangements: FundingIntakeView[];
  next: number;
  receipts: Record<string, { signature: string; publicId: string }>;
} = { version: 1, arrangements: [], next: 1, receipts: {} };
export const fundingIntakeStore = createBrowserStore(
  "rikuj.local.funding-intake.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 &&
      Array.isArray(state.arrangements) &&
      state.receipts
      ? state
      : initial;
  },
);
export function saveFundingIntake(
  patientId: string,
  input: FundingIntakeInput,
  context: LocalActionContext,
  key: string,
  publicId?: string,
  expectedVersion = 0,
) {
  assertLocalDuty(context, "registration");
  if (!patientRepository.get(context, patientId))
    throw new Error("Patient Not Found In This Workspace");
  const data = fundingIntakeSchema.parse(input);
  const state = fundingIntakeStore.read();
  if (!key) throw new Error("A Save Reference Is Required");
  const signature = JSON.stringify({
    patientId,
    data,
    context,
    publicId,
    expectedVersion,
  });
  const receipt = state.receipts[key];
  if (receipt) {
    if (receipt.signature !== signature)
      throw new Error("Save Reference Was Used For Different Details");
    const saved = state.arrangements.find(
      (row) =>
        row.publicId === receipt.publicId &&
        row.patientId === patientId &&
        inLocalScope(row, context),
    );
    if (!saved) throw new Error("Saved Arrangement Not Available");
    return saved;
  }
  const record = publicId
    ? state.arrangements.find(
        (row) =>
          row.publicId === publicId &&
          row.patientId === patientId &&
          inLocalScope(row, context),
      )
    : undefined;
  if (publicId && !record)
    throw new Error("Arrangement Not Available In This Workspace");
  if ((record?.versions.at(-1)?.version ?? 0) !== expectedVersion)
    throw new Error(
      "Arrangement Changed. Load The Current Version Before Saving",
    );
  if (
    data.fundingPartyId &&
    !directoryRepository.get("funding-parties", data.fundingPartyId, context)
  )
    throw new Error("The Named Organisation Is Not In This Workspace");
  if (
    data.documentId &&
    getLocalDocument(data.documentId, context).patientId !== patientId
  )
    throw new Error("The Source Document Belongs To A Different Patient");
  const version = {
    version: expectedVersion + 1,
    data,
    recordedAt: new Date().toISOString(),
    recordedBy: context.actorId,
  };
  const saved: FundingIntakeView = record
    ? { ...record, versions: [...record.versions, version] }
    : {
        publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-FND-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        patientId,
        versions: [version],
      };
  fundingIntakeStore.write({
    ...state,
    next: record ? state.next : state.next + 1,
    arrangements: record
      ? state.arrangements.map((row) => (row === record ? saved : row))
      : [...state.arrangements, saved],
    receipts: {
      ...state.receipts,
      [key]: { signature, publicId: saved.publicId },
    },
  });
  return saved;
}
