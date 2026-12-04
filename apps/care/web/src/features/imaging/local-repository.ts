"use client";
import {
  imagingReportSchema,
  type ImagingReportInput,
  type ImagingReportView,
  imagingRequestSchema,
  imagingStudySchema,
  imagingEventLabels,
  type ImagingRequestInput,
  type ImagingRequestView,
  type ImagingStudyInput,
  type ImagingStudyView,
  type ImagingRequestEvent,
} from "@rikuj/care-contracts/imaging-view";
import { diagnosticSubjectLabel } from "@rikuj/care-contracts/diagnostic-subject-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { getLocalDocument } from "../documents/local-repository";
import { patientRepository } from "../patients/local-repository";
type State = {
  version: 1;
  next: number;
  requests: ImagingRequestView[];
  studies: ImagingStudyView[];
  reports: ImagingReportView[];
  receipts: Record<
    string,
    {
      signature: string;
      publicId: string;
      kind: "request" | "study" | "report";
    }
  >;
};
const initial: State = {
  version: 1,
  next: 1,
  requests: [],
  studies: [],
  reports: [],
  receipts: {},
};
export const imagingStore = createBrowserStore(
  "rikuj.local.imaging.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.requests) &&
      Array.isArray(state.studies) &&
      state.receipts
      ? { ...state, reports: state.reports ?? [] }
      : initial;
  },
);
export function imagingInScope(
  row: ImagingRequestView,
  context: LocalActionContext,
) {
  return (
    inLocalScope(row, context) &&
    (row.subject.basis === "source_only" ||
      Boolean(patientRepository.get(context, row.subject.patientId)))
  );
}
export function imagingSubjectLabel(
  row: ImagingRequestView,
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
function getRequest(id: string, context: LocalActionContext) {
  const row = imagingStore
    .read()
    .requests.find(
      (row) => row.publicId === id && imagingInScope(row, context),
    );
  if (!row) throw new Error("Imaging Request Not Available In This Workspace");
  return row;
}
function replay(
  key: string,
  signature: string,
  kind: "request" | "study" | "report",
  context: LocalActionContext,
) {
  if (!key) throw new Error("A Save Reference Is Required");
  const state = imagingStore.read();
  const receipt = state.receipts[key];
  if (!receipt) return;
  if (receipt.signature !== signature || receipt.kind !== kind)
    throw new Error("Save Reference Was Used For Different Imaging Details");
  if (kind === "request") return getRequest(receipt.publicId, context);
  if (kind === "report") {
    const row = state.reports.find(
      (row) => row.publicId === receipt.publicId && inLocalScope(row, context),
    );
    if (!row) throw new Error("Report Not Available In This Workspace");
    const study = state.studies.find(
      (study) => study.publicId === row.studyId && inLocalScope(study, context),
    );
    if (!study) throw new Error("Study Not Available In This Workspace");
    getRequest(study.requestId, context);
    return row;
  }
  const row = state.studies.find(
    (row) => row.publicId === receipt.publicId && inLocalScope(row, context),
  );
  if (!row) throw new Error("Study Not Available In This Workspace");
  getRequest(row.requestId, context);
  return row;
}
export const imagingRepository = {
  report(input: ImagingReportInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = imagingReportSchema.parse(input);
    const signature = JSON.stringify({ action: "report", data, context });
    const prior = replay(key, signature, "report", context);
    if (prior) return prior as ImagingReportView;
    const state = imagingStore.read();
    const study = state.studies.find(
      (row) => row.publicId === data.studyId && inLocalScope(row, context),
    );
    if (!study) throw new Error("Study Not Available In This Workspace");
    const request = getRequest(study.requestId, context);
    if (data.documentId) {
      const document = getLocalDocument(data.documentId, context);
      if (
        request.subject.basis !== "local_patient" ||
        document.patientId !== request.subject.patientId
      )
        throw new Error(
          "The Report Document Does Not Belong To This Patient Context",
        );
    }
    if (
      data.replacesReportId &&
      !state.reports.some(
        (row) =>
          row.publicId === data.replacesReportId &&
          row.studyId === data.studyId &&
          inLocalScope(row, context),
      )
    )
      throw new Error("The Earlier Report Must Belong To This Study");
    if (
      data.replacesReportId &&
      state.reports.some(
        (row) => row.replacesReportId === data.replacesReportId,
      )
    )
      throw new Error("This Report Already Has A Replacement Artifact");
    const row: ImagingReportView = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-IRP-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    imagingStore.write({
      ...state,
      next: state.next + 1,
      reports: [...state.reports, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId, kind: "report" },
      },
    });
    return row;
  },
  intake(input: ImagingRequestInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = imagingRequestSchema.parse(input);
    const signature = JSON.stringify({ action: "intake", data, context });
    const prior = replay(key, signature, "request", context);
    if (prior) return prior as ImagingRequestView;
    if (
      data.subject.basis === "local_patient" &&
      !patientRepository.get(context, data.subject.patientId)
    )
      throw new Error("Patient Not Available In This Workspace");
    const state = imagingStore.read();
    const row: ImagingRequestView = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-IMR-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
      events: [],
    };
    imagingStore.write({
      ...state,
      next: state.next + 1,
      requests: [...state.requests, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId, kind: "request" },
      },
    });
    return row;
  },
  event(
    publicId: string,
    kind: ImagingRequestEvent["kind"],
    sourceParty: string,
    sourceTimingText: string,
    note: string,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    if (
      !Object.hasOwn(imagingEventLabels, kind) ||
      !sourceParty.trim() ||
      !sourceTimingText.trim() ||
      !note.trim()
    )
      throw new Error("Record The Source Party, Timing And Event Context");
    if (!key) throw new Error("A Save Reference Is Required");
    const signature = JSON.stringify({
      action: "event",
      publicId,
      kind,
      sourceParty: sourceParty.trim(),
      sourceTimingText: sourceTimingText.trim(),
      note: note.trim(),
      context,
    });
    const prior = replay(key, signature, "request", context);
    if (prior) return prior as ImagingRequestView;
    const request = getRequest(publicId, context);
    const state = imagingStore.read();
    const row = {
      ...request,
      events: [
        ...request.events,
        {
          kind,
          sourceParty: sourceParty.trim(),
          sourceTimingText: sourceTimingText.trim(),
          note: note.trim(),
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
        },
      ],
    };
    imagingStore.write({
      ...state,
      requests: state.requests.map((entry) =>
        entry.publicId === publicId ? row : entry,
      ),
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId, kind: "request" },
      },
    });
    return row;
  },
  study(input: ImagingStudyInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = imagingStudySchema.parse(input);
    const signature = JSON.stringify({ action: "study", data, context });
    const prior = replay(key, signature, "study", context);
    if (prior) return prior as ImagingStudyView;
    getRequest(data.requestId, context);
    const state = imagingStore.read();
    if (
      data.correctionOf &&
      !state.studies.some(
        (row) =>
          row.publicId === data.correctionOf &&
          row.requestId === data.requestId &&
          inLocalScope(row, context),
      )
    )
      throw new Error("The Corrected Study Must Belong To This Request");
    if (
      data.correctionOf &&
      state.studies.some((row) => row.correctionOf === data.correctionOf)
    )
      throw new Error("This Study Entry Already Has A Correction");
    const row: ImagingStudyView = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-IMG-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    imagingStore.write({
      ...state,
      next: state.next + 1,
      studies: [...state.studies, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId, kind: "study" },
      },
    });
    return row;
  },
};
