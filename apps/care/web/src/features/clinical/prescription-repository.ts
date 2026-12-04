"use client";
import {
  prescriptionInputSchema,
  type PrescriptionInput,
  type PrescriptionView,
} from "@rikuj/care-contracts/prescription-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { directoryRepository } from "../directories/local-repository";
import { clinicalStore } from "./local-repository";
const initial: {
  version: 1;
  prescriptions: PrescriptionView[];
  next: number;
  receipts: Record<string, { signature: string; publicId: string }>;
} = { version: 1, prescriptions: [], next: 1, receipts: {} };
export const prescriptionStore = createBrowserStore(
  "rikuj.local.prescriptions.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 &&
      Array.isArray(state.prescriptions) &&
      state.receipts
      ? state
      : initial;
  },
);
function author(context: LocalActionContext) {
  assertLocalDuty(context, "clinical");
  if (context.actorId !== "doctor")
    throw new Error("This Action Requires The Authoring Doctor");
}
function replay(key: string, signature: string, context: LocalActionContext) {
  if (!key) throw new Error("A Save Reference Is Required");
  const receipt = prescriptionStore.read().receipts[key];
  if (!receipt) return;
  if (receipt.signature !== signature)
    throw new Error(
      "Save Reference Was Used For Different Prescription Details",
    );
  const record = prescriptionStore
    .read()
    .prescriptions.find(
      (row) =>
        row.publicId === receipt.publicId &&
        row.authorId === context.actorId &&
        inLocalScope(row, context),
    );
  if (!record || !patientRepository.get(context, record.patientId))
    throw new Error("Saved Prescription Not Available");
  return record;
}
export function prescriptionInput(record: PrescriptionView): PrescriptionInput {
  const latest = record.versions.at(-1)!;
  return {
    ...latest.data,
    patientId: record.patientId,
    revisionReason: undefined,
  };
}
export const prescriptionRepository = {
  save(
    input: PrescriptionInput,
    context: LocalActionContext,
    key: string,
    publicId?: string,
    expectedVersion = 0,
  ) {
    author(context);
    const data = prescriptionInputSchema.parse(input);
    if (!patientRepository.get(context, data.patientId))
      throw new Error("Patient Not Found In This Workspace");
    const signature = JSON.stringify({
      action: "save",
      data,
      context,
      publicId,
      expectedVersion,
    });
    const prior = replay(key, signature, context);
    if (prior) return prior;
    const state = prescriptionStore.read();
    const current = publicId
      ? state.prescriptions.find(
          (row) =>
            row.publicId === publicId &&
            row.authorId === context.actorId &&
            inLocalScope(row, context),
        )
      : undefined;
    if (publicId && !current)
      throw new Error(
        "Prescription Not Available For This Author And Workspace",
      );
    if (current && current.patientId !== data.patientId)
      throw new Error("A Prescription Cannot Be Moved To Another Patient");
    if ((current?.versions.at(-1)?.version ?? 0) !== expectedVersion)
      throw new Error(
        "Prescription Changed. Load The Current Version Before Saving",
      );
    if (expectedVersion && !data.revisionReason)
      throw new Error("Enter The Revision Reason");
    if (
      data.consultationId &&
      !clinicalStore
        .read()
        .consultations.some(
          (row) =>
            row.publicId === data.consultationId &&
            row.patientId === data.patientId &&
            row.clinicianId === context.actorId &&
            inLocalScope(row, context),
        )
    )
      throw new Error(
        "Consultation Does Not Match This Patient And Prescriber",
      );
    let next = state.next;
    const prefix = context.organizationId === "savera" ? "SVR" : "RVB";
    const ref = (type: string) =>
      `${prefix}-${type}-${String(next++).padStart(8, "0")}`;
    const root = current?.publicId ?? ref("RXP");
    const used = new Set<string>();
    const items = data.items.map((item) => {
      if (
        item.productId &&
        !directoryRepository.get("products", item.productId, context)
      )
        throw new Error("A Prescribed Product Is Not In This Workspace");
      if (
        item.lineId &&
        !current?.versions
          .at(-1)
          ?.data.items.some((line) => line.lineId === item.lineId)
      )
        throw new Error("A Prescription Line Is Not In The Current Version");
      const lineId = item.lineId ?? ref("RXL");
      if (used.has(lineId))
        throw new Error("The Same Prescription Line Is Repeated");
      used.add(lineId);
      return { ...item, lineId };
    });
    const version = {
      version: expectedVersion + 1,
      data: {
        consultationId: data.consultationId,
        authoredOn: data.authoredOn,
        revisionReason: data.revisionReason,
        items,
      },
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    const record: PrescriptionView = current
      ? { ...current, versions: [...current.versions, version] }
      : {
          publicId: root,
          patientId: data.patientId,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          authorId: context.actorId,
          versions: [version],
        };
    prescriptionStore.write({
      ...state,
      next,
      prescriptions: current
        ? state.prescriptions.map((row) => (row === current ? record : row))
        : [...state.prescriptions, record],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: record.publicId },
      },
    });
    return record;
  },
  issue(
    publicId: string,
    versionNumber: number,
    reviewed: boolean,
    context: LocalActionContext,
    key: string,
  ) {
    author(context);
    if (!reviewed) throw new Error("Review This Exact Draft Before Issuing");
    const signature = JSON.stringify({
      action: "issue",
      publicId,
      versionNumber,
      reviewed,
      context,
    });
    const prior = replay(key, signature, context);
    if (prior) return prior;
    const state = prescriptionStore.read();
    const current = state.prescriptions.find(
      (row) =>
        row.publicId === publicId &&
        row.authorId === context.actorId &&
        inLocalScope(row, context),
    );
    if (!current || !patientRepository.get(context, current.patientId))
      throw new Error(
        "Prescription Not Available For This Author And Workspace",
      );
    const version = current.versions.at(-1)!;
    if (version.version !== versionNumber)
      throw new Error(
        "A Newer Draft Exists. Review The Current Version Before Issuing",
      );
    if (version.issued) {
      prescriptionStore.write({
        ...state,
        receipts: { ...state.receipts, [key]: { signature, publicId } },
      });
      return current;
    }
    const record = {
      ...current,
      versions: current.versions.map((row) =>
        row === version
          ? {
              ...row,
              issued: {
                at: new Date().toISOString(),
                actorId: context.actorId,
              },
            }
          : row,
      ),
    };
    prescriptionStore.write({
      ...state,
      prescriptions: state.prescriptions.map((row) =>
        row === current ? record : row,
      ),
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: record.publicId },
      },
    });
    return record;
  },
};
