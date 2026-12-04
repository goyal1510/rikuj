"use client";
import {
  labWorkInputSchema,
  type LabWorkInput,
  type LabWorkView,
  labRequestInputSchema,
  specimenInputSchema,
  type LabRequestInput,
  type LabRequestView,
  type SpecimenInput,
  type SpecimenView,
} from "@rikuj/care-contracts/laboratory-view";
import { diagnosticSubjectLabel } from "@rikuj/care-contracts/diagnostic-subject-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { directoryRepository } from "../directories/local-repository";
const initial: {
  version: 1;
  requests: LabRequestView[];
  work: LabWorkView[];
  specimens: SpecimenView[];
  next: number;
  receipts: Record<
    string,
    {
      signature: string;
      publicId: string;
      kind: "request" | "specimen" | "work";
    }
  >;
} = {
  version: 1,
  requests: [],
  work: [],
  specimens: [],
  next: 1,
  receipts: {},
};
export const laboratoryStore = createBrowserStore(
  "rikuj.local.laboratory.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 &&
      Array.isArray(state.requests) &&
      Array.isArray(state.specimens) &&
      state.receipts
      ? { ...state, work: state.work ?? [] }
      : initial;
  },
);
export function labSubjectLabel(
  row: LabRequestView,
  context: LocalActionContext,
) {
  return diagnosticSubjectLabel(
    row.subject,
    row.subject.basis === "local_patient"
      ? patientDisplayName(
          patientRepository.get(context, row.subject.patientId) ?? {},
        )
      : undefined,
  );
}
export function labRequestInScope(
  row: LabRequestView,
  context: LocalActionContext,
) {
  return (
    inLocalScope(row, context) &&
    (row.subject.basis === "source_only" ||
      Boolean(patientRepository.get(context, row.subject.patientId)))
  );
}
function requestFor(id: string, context: LocalActionContext) {
  const row = laboratoryStore
    .read()
    .requests.find(
      (row) => row.publicId === id && labRequestInScope(row, context),
    );
  if (!row)
    throw new Error("Laboratory Request Not Available In This Workspace");
  return row;
}
function replay(
  key: string,
  signature: string,
  context: LocalActionContext,
  kind: "request" | "specimen" | "work",
) {
  if (!key) throw new Error("A Save Reference Is Required");
  const receipt = laboratoryStore.read().receipts[key];
  if (!receipt) return;
  if (receipt.signature !== signature || receipt.kind !== kind)
    throw new Error("Save Reference Was Used For Different Laboratory Details");
  const state = laboratoryStore.read();
  if (kind === "request") {
    const row = state.requests.find(
      (row) =>
        row.publicId === receipt.publicId && labRequestInScope(row, context),
    );
    if (!row) throw new Error("Saved Request Not Available");
    return row;
  }
  if (kind === "work") {
    const row = state.work.find(
      (row) => row.publicId === receipt.publicId && inLocalScope(row, context),
    );
    if (!row) throw new Error("Saved Work Not Available");
    requestFor(row.requestId, context);
    return row;
  }
  const row = state.specimens.find(
    (row) => row.publicId === receipt.publicId && inLocalScope(row, context),
  );
  if (!row) throw new Error("Saved Specimen Not Available");
  requestFor(row.requestId, context);
  return row;
}
export const laboratoryRepository = {
  recordWork(input: LabWorkInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = labWorkInputSchema.parse(input);
    const signature = JSON.stringify({ action: "work", data, context });
    const prior = replay(key, signature, context, "work");
    if (prior) return prior as LabWorkView;
    const request = requestFor(data.requestId, context);
    if (
      !request.items.some(
        (item) =>
          item.publicId === data.itemId &&
          item.decision?.disposition === "accepted",
      )
    )
      throw new Error("Work Needs An Accepted Requested Item");
    const state = laboratoryStore.read();
    for (const id of data.specimenIds) {
      const specimen = state.specimens.find(
        (row) =>
          row.publicId === id &&
          row.requestId === request.publicId &&
          row.itemIds.includes(data.itemId) &&
          inLocalScope(row, context),
      );
      if (
        !specimen ||
        (data.completion !== "not_performed" &&
          (!specimen.events.some((event) => event.kind === "received") ||
            specimen.events.some((event) => event.kind === "rejected")))
      )
        throw new Error(
          "Work Needs Received Material Without A Recorded Rejection",
        );
    }
    if (
      data.correctionOf &&
      !state.work.some(
        (row) =>
          row.publicId === data.correctionOf &&
          row.requestId === data.requestId &&
          row.itemId === data.itemId &&
          inLocalScope(row, context),
      )
    )
      throw new Error("The Corrected Entry Must Belong To This Test Item");
    if (
      data.correctionOf &&
      state.work.some((row) => row.correctionOf === data.correctionOf)
    )
      throw new Error("This Work Entry Already Has A Correction");
    const row: LabWorkView = {
      ...data,
      specimenIds: [...new Set(data.specimenIds)],
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-LBW-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    laboratoryStore.write({
      ...state,
      next: state.next + 1,
      work: [...state.work, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId, kind: "work" },
      },
    });
    return row;
  },
  intake(input: LabRequestInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = labRequestInputSchema.parse(input);
    const signature = JSON.stringify({ action: "intake", data, context });
    const prior = replay(key, signature, context, "request");
    if (prior) return prior as LabRequestView;
    if (
      data.subject.basis === "local_patient" &&
      !patientRepository.get(context, data.subject.patientId)
    )
      throw new Error("Patient Not Found In This Workspace");
    for (const item of data.items)
      if (
        item.testId &&
        !directoryRepository.get("tests", item.testId, context)
      )
        throw new Error(
          "A Requested Test Is Not In This Workspace's Catalogue",
        );
    const state = laboratoryStore.read();
    let next = state.next;
    const prefix = context.organizationId === "savera" ? "SVR" : "RVB";
    const ref = (kind: string) =>
      `${prefix}-${kind}-${String(next++).padStart(8, "0")}`;
    const at = new Date().toISOString();
    const row: LabRequestView = {
      ...data,
      publicId: ref("LAB"),
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: at,
      recordedBy: context.actorId,
      items: data.items.map((item) => ({ ...item, publicId: ref("LBI") })),
    };
    laboratoryStore.write({
      ...state,
      next,
      requests: [...state.requests, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId, kind: "request" },
      },
    });
    return row;
  },
  decision(
    requestId: string,
    itemId: string,
    disposition: "accepted" | "declined",
    reason: string,
    sourceDecisionBy: string,
    context: LocalActionContext,
  ) {
    assertLocalDuty(context, "operations");
    if (!["accepted", "declined"].includes(disposition))
      throw new Error("Record A Supported Disposition");
    if (!reason.trim() || !sourceDecisionBy.trim())
      throw new Error("Record The Decision Source And Reason");
    const row = requestFor(requestId, context);
    const item = row.items.find((item) => item.publicId === itemId);
    if (!item) throw new Error("Requested Test Item Not Found");
    if (item.decision) {
      if (
        item.decision.disposition === disposition &&
        item.decision.reason === reason.trim() &&
        item.decision.sourceDecisionBy === sourceDecisionBy.trim()
      )
        return;
      throw new Error(
        "The Acceptance Decision Is Already Recorded; Its Correction Needs Separate Review",
      );
    }
    const state = laboratoryStore.read();
    laboratoryStore.write({
      ...state,
      requests: state.requests.map((request) =>
        request.publicId === row.publicId
          ? {
              ...request,
              items: request.items.map((entry) =>
                entry.publicId === itemId
                  ? {
                      ...entry,
                      decision: {
                        disposition,
                        reason: reason.trim(),
                        sourceDecisionBy: sourceDecisionBy.trim(),
                        recordedAt: new Date().toISOString(),
                        recordedBy: context.actorId,
                      },
                    }
                  : entry,
              ),
            }
          : request,
      ),
    });
  },
  collect(input: SpecimenInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = specimenInputSchema.parse(input);
    const signature = JSON.stringify({ action: "collect", data, context });
    const prior = replay(key, signature, context, "specimen");
    if (prior) return prior as SpecimenView;
    const request = requestFor(data.requestId, context);
    for (const id of data.itemIds)
      if (
        !request.items.some(
          (item) =>
            item.publicId === id && item.decision?.disposition === "accepted",
        )
      )
        throw new Error(
          "Collection Needs An Accepted Test Item From This Request",
        );
    const state = laboratoryStore.read();
    if (
      data.replacementOf &&
      !state.specimens.some(
        (row) =>
          row.publicId === data.replacementOf &&
          row.requestId === request.publicId &&
          inLocalScope(row, context),
      )
    )
      throw new Error("The Prior Specimen Is Not Part Of This Request");
    const row: SpecimenView = {
      ...data,
      itemIds: [...new Set(data.itemIds)],
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-SPC-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
      events: [],
    };
    laboratoryStore.write({
      ...state,
      next: state.next + 1,
      specimens: [...state.specimens, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId, kind: "specimen" },
      },
    });
    return row;
  },
  disposition(
    publicId: string,
    kind: "received" | "rejected",
    sourceParty: string,
    sourceTimingText: string,
    reason: string,
    context: LocalActionContext,
  ) {
    assertLocalDuty(context, "operations");
    if (!["received", "rejected"].includes(kind))
      throw new Error("Choose A Supported Specimen Event");
    if (!sourceParty.trim() || !sourceTimingText.trim())
      throw new Error("Record The Receiving Source And Its Event Timing");
    if (kind === "rejected" && !reason.trim())
      throw new Error("Record The Source Rejection Reason");
    const state = laboratoryStore.read();
    const specimen = state.specimens.find(
      (row) => row.publicId === publicId && inLocalScope(row, context),
    );
    if (!specimen) throw new Error("Specimen Not Available In This Workspace");
    requestFor(specimen.requestId, context);
    const prior = specimen.events.find((event) => event.kind === kind);
    if (prior) {
      if (
        prior.sourceParty === sourceParty.trim() &&
        prior.sourceTimingText === sourceTimingText.trim() &&
        prior.reason === (kind === "rejected" ? reason.trim() : undefined)
      )
        return;
      throw new Error(
        "This Source Event Is Already Recorded; Correction Needs Separate Review",
      );
    }
    if (
      kind === "received" &&
      specimen.events.some((event) => event.kind === "rejected")
    )
      throw new Error(
        "A Rejected Specimen Cannot Be Restored By Recording Another Receipt",
      );
    laboratoryStore.write({
      ...state,
      specimens: state.specimens.map((row) =>
        row === specimen
          ? {
              ...row,
              events: [
                ...row.events,
                {
                  kind,
                  sourceParty: sourceParty.trim(),
                  sourceTimingText: sourceTimingText.trim(),
                  reason: kind === "rejected" ? reason.trim() : undefined,
                  recordedAt: new Date().toISOString(),
                  recordedBy: context.actorId,
                },
              ],
            }
          : row,
      ),
    });
  },
};
