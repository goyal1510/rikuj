"use client";
import {
  performedWorkInputSchema,
  type PerformedWorkInput,
  type PerformedWorkView,
} from "@rikuj/care-contracts/performed-work-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { getLocalDocument } from "../documents/local-repository";
import { profiles } from "../../config/workspace";
import { clinicalStore } from "./local-repository";
import { planStore } from "./plan-repository";
const initial: {
  version: 1;
  records: PerformedWorkView[];
  next: number;
  receipts: Record<string, { signature: string; publicId: string }>;
} = { version: 1, records: [], next: 1, receipts: {} };
export const performedWorkStore = createBrowserStore(
  "rikuj.local.performed-work.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 &&
      Array.isArray(state.records) &&
      state.receipts
      ? state
      : initial;
  },
);
export function savePerformedWork(
  input: PerformedWorkInput,
  context: LocalActionContext,
  key: string,
  publicId?: string,
  expectedVersion = 0,
) {
  assertLocalDuty(context, "clinical");
  if (context.actorId !== "doctor")
    throw new Error("Work Recording Requires The Authoring Doctor");
  const data = performedWorkInputSchema.parse(input);
  if (!patientRepository.get(context, data.patientId))
    throw new Error("Patient Not Found In This Workspace");
  if (!key) throw new Error("A Save Reference Is Required");
  const state = performedWorkStore.read();
  const signature = JSON.stringify({
    data,
    context,
    publicId,
    expectedVersion,
  });
  const receipt = state.receipts[key];
  if (receipt) {
    if (receipt.signature !== signature)
      throw new Error("Save Reference Was Used For Different Work Details");
    const saved = state.records.find(
      (row) =>
        row.publicId === receipt.publicId &&
        row.authorId === context.actorId &&
        inLocalScope(row, context),
    );
    if (!saved) throw new Error("Saved Work Record Not Available");
    return saved;
  }
  const current = publicId
    ? state.records.find(
        (row) =>
          row.publicId === publicId &&
          row.authorId === context.actorId &&
          inLocalScope(row, context),
      )
    : undefined;
  if (publicId && !current)
    throw new Error("Work Record Not Available For This Author And Workspace");
  if (current && current.patientId !== data.patientId)
    throw new Error("A Work Record Cannot Be Moved To Another Patient");
  if ((current?.versions.at(-1)?.version ?? 0) !== expectedVersion)
    throw new Error(
      "Work Record Changed. Load The Current Version Before Saving",
    );
  if (expectedVersion && !data.correctionReason)
    throw new Error("Enter The Correction Reason");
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
    throw new Error("Consultation Does Not Match This Patient And Author");
  if (
    data.performerId &&
    !profiles.some(
      (profile) =>
        profile.id === data.performerId &&
        (profile.facilities as readonly string[]).includes(context.facilityId),
    )
  )
    throw new Error("The Named Performer Is Not Available In This Site");
  for (const id of data.documentIds)
    if (getLocalDocument(id, context).patientId !== data.patientId)
      throw new Error("An Evidence Document Belongs To A Different Patient");
  for (const link of data.planLinks) {
    const plan = planStore
      .read()
      .plans.find(
        (row) =>
          row.publicId === link.planId &&
          row.patientId === data.patientId &&
          inLocalScope(row, context),
      );
    const version = plan?.versions.find(
      (version) => version.version === link.planVersion,
    );
    if (!version?.items.some((item) => item.versionId === link.itemVersionId))
      throw new Error(
        "A Plan Association Does Not Match The Exact Patient And Item Version",
      );
  }
  const version = {
    version: expectedVersion + 1,
    data,
    recordedAt: new Date().toISOString(),
    recordedBy: context.actorId,
  };
  const record: PerformedWorkView = current
    ? { ...current, versions: [...current.versions, version] }
    : {
        publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-WRK-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        patientId: data.patientId,
        authorId: context.actorId,
        versions: [version],
      };
  performedWorkStore.write({
    ...state,
    next: current ? state.next : state.next + 1,
    records: current
      ? state.records.map((row) => (row === current ? record : row))
      : [...state.records, record],
    receipts: {
      ...state.receipts,
      [key]: { signature, publicId: record.publicId },
    },
  });
  return record;
}
