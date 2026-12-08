"use client";
import {
  investigationCaptureSchema,
  type InvestigationCaptureInput,
  type InvestigationItemView,
  type InvestigationRequestView,
} from "@rikuj/care-contracts/investigation-view";
import {
  replayLocalReceipt,
  type LocalSaveReceipt,
} from "../local/replay-receipt";
import { patientRepository } from "../patients/local-repository";
import { clinicalStore } from "../clinical/local-repository";
import { directoryRepository } from "../directories/local-repository";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { hospitalStore } from "../hospital/local-repository";
import { laboratoryStore } from "../laboratory/local-repository";
import { labReportStore } from "../laboratory/report-repository";
import { laboratoryReceiptSources } from "./laboratory-receipt-source";
export type InvestigationItem = InvestigationItemView;
export type InvestigationRequest = InvestigationRequestView;
const initial: {
  version: 1;
  requests: InvestigationRequest[];
  next: number;
  receipts?: Record<string, LocalSaveReceipt>;
} = { version: 1, requests: [], next: 1, receipts: {} };
export const diagnosticsStore = createBrowserStore(
  "rikuj.local.diagnostics.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 && Array.isArray(state.requests)
      ? state
      : initial;
  },
);
function findCase(caseId: string, context: LocalActionContext) {
  const record = hospitalStore
    .read()
    .cases.find(
      (item) => item.publicId === caseId && inLocalScope(item, context),
    );
  if (!record?.admission) throw new Error("Hospital Stay Not Found");
  return record;
}
/** Request IDs are canonical for new work; legacy stay-based callers retain their existing one-request lookup. */
function requestFor(
  requestOrStayId: string,
  context: LocalActionContext,
  state = diagnosticsStore.read(),
) {
  const request =
    state.requests.find(
      (row) => row.publicId === requestOrStayId && inLocalScope(row, context),
    ) ??
    state.requests.find(
      (row) => row.caseId === requestOrStayId && inLocalScope(row, context),
    );
  if (!request || !patientRepository.get(context, request.patientId))
    throw new Error("Investigation Request Not Found");
  if (
    request.caseId &&
    findCase(request.caseId, context).patientId !== request.patientId
  )
    throw new Error("Request Patient Does Not Match The Stay");
  return request;
}
function update(
  requestOrStayId: string,
  itemId: string,
  context: LocalActionContext,
  change: (item: InvestigationItem) => InvestigationItem,
) {
  const state = diagnosticsStore.read();
  const request = requestFor(requestOrStayId, context, state);
  if (!request.items.some((item) => item.id === itemId))
    throw new Error("Investigation Item Not Found");
  const next = {
    ...request,
    items: request.items.map((item) =>
      item.id === itemId ? change(item) : item,
    ),
  };
  diagnosticsStore.write({
    ...state,
    requests: state.requests.map((row) =>
      row.publicId === request.publicId ? next : row,
    ),
  });
}
export const diagnosticsRepository = {
  receiveLaboratory(
    requestId: string,
    itemId: string,
    reportId: string,
    sourceVersion: number,
    associationBasis: string,
    context: LocalActionContext,
  ) {
    assertLocalDuty(context, "hospital");
    const basis = associationBasis.trim();
    if (!basis || basis.length > 5000)
      throw new Error("Record The Report And Investigation Association Basis");
    const request = requestFor(requestId, context);
    const source = laboratoryReceiptSources(
      request.patientId,
      laboratoryStore.read().requests,
      labReportStore.read().reports,
      context,
    ).find(
      (row) =>
        row.reportId === reportId && row.version.version === sourceVersion,
    );
    if (!source || !source.version.issue)
      throw new Error(
        "Choose An Issued Laboratory Report For This Patient In This Clinic",
      );
    const version = source.version;
    let received: InvestigationItem["reports"][number] | undefined;
    update(request.publicId, itemId, context, (item) => {
      if (item.cancelledAt) throw new Error("Investigation Was Cancelled");
      const prior = item.reports.find(
        (report) =>
          report.source?.reportId === source.reportId &&
          report.source.sourceVersion === sourceVersion,
      );
      if (prior) {
        if (prior.source?.associationBasis !== basis)
          throw new Error(
            "This Report Version Is Already Received With Its Original Association Basis",
          );
        received = prior;
        return item;
      }
      received = {
        version: item.reports.length + 1,
        sourceReference: version.sourceReportReference?.trim() || version.title,
        receivedAt: new Date().toISOString(),
        recordedBy: context.actorId,
        source: {
          kind: "laboratory",
          reportId: source.reportId,
          requestId: source.requestId,
          sourceVersion,
          associationBasis: basis,
          snapshot: {
            title: version.title,
            content: version.content,
            sourceAuthor: version.sourceAuthor,
            sourceContext: version.sourceContext,
            sourceReportReference: version.sourceReportReference,
            workIds: [...version.workIds],
            recordedAt: version.recordedAt,
            recordedBy: version.recordedBy,
            verification: version.verification
              ? structuredClone(version.verification)
              : undefined,
            issue: structuredClone(version.issue!),
          },
        },
      };
      return { ...item, reports: [...item.reports, received] };
    });
    return received!;
  },
  capture(
    input: InvestigationCaptureInput,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "clinical");
    if (context.actorId !== "doctor")
      throw new Error("Investigation Requests Require The Doctor Account");
    if (!key) throw new Error("A Save Reference Is Required");
    const data = investigationCaptureSchema.parse(input),
      state = diagnosticsStore.read();
    const signature = JSON.stringify({ context, data });
    const prior = replayLocalReceipt(
      state.receipts?.[key],
      signature,
      (id) =>
        state.requests.find(
          (row) =>
            row.publicId === id &&
            inLocalScope(row, context) &&
            Boolean(patientRepository.get(context, row.patientId)),
        ),
      "Saved Request Is Unavailable",
    );
    if (prior) return prior;
    if (!patientRepository.get(context, data.patientId))
      throw new Error("Choose A Patient In This Workspace");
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
      throw new Error("Choose This Patient's Consultation In This Workspace");
    const items = data.items.map((item, index) => {
      if (item.catalogueEntryId) {
        const entry = directoryRepository.get(
          "tests",
          item.catalogueEntryId,
          context,
        );
        if (!entry || entry.status !== "active")
          throw new Error("Choose An Active Test In This Workspace");
        if (
          entry.revision !== item.catalogueRevision ||
          entry.name !== item.label
        )
          throw new Error("The Test Entry Changed. Reselect It Before Saving");
      }
      return { ...item, id: `item-${index + 1}`, reports: [] };
    });
    const request: InvestigationRequest = {
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-INV-${String(state.next).padStart(8, "0")}`,
      patientId: data.patientId,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      sourceKind: data.consultationId ? "consultation" : "patient",
      consultationId: data.consultationId,
      contextText: data.contextText,
      requestedAt: new Date().toISOString(),
      requestedBy: context.actorId,
      items,
    };
    diagnosticsStore.write({
      ...state,
      next: state.next + 1,
      requests: [...state.requests, request],
      receipts: {
        ...state.receipts,
        [key]: { signature, id: request.publicId },
      },
    });
    return request;
  },
  request(caseId: string, context: LocalActionContext) {
    assertLocalDuty(context, "hospital_clinical");
    const record = findCase(caseId, context);
    const state = diagnosticsStore.read();
    const existing = state.requests.find(
      (item) => item.caseId === caseId && inLocalScope(item, context),
    );
    if (existing) return existing;
    const request: InvestigationRequest = {
      publicId: `SVR-INV-${String(state.next).padStart(8, "0")}`,
      caseId,
      patientId: record.patientId,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      requestedAt: new Date().toISOString(),
      requestedBy: context.actorId,
      items: [
        { id: "item-a", label: "Investigation A", reports: [] },
        { id: "item-b", label: "Investigation B", reports: [] },
      ],
    };
    diagnosticsStore.write({
      ...state,
      next: state.next + 1,
      requests: [...state.requests, request],
    });
    return request;
  },
  cancel(
    caseId: string,
    itemId: string,
    reason: string,
    context: LocalActionContext,
  ) {
    assertLocalDuty(context, "hospital_clinical");
    if (!reason.trim()) throw new Error("Enter A Cancellation Reason");
    update(caseId, itemId, context, (item) => {
      if (item.reports.length) throw new Error("A Report Was Already Received");
      return item.cancelledAt
        ? item
        : {
            ...item,
            cancelledAt: new Date().toISOString(),
            cancelReason: reason,
          };
    });
  },
  receive(
    caseId: string,
    itemId: string,
    sourceReference: string,
    context: LocalActionContext,
  ) {
    assertLocalDuty(context, "hospital");
    if (!sourceReference.trim())
      throw new Error("Enter The Report Source Reference");
    update(caseId, itemId, context, (item) => {
      if (item.cancelledAt) throw new Error("Investigation Was Cancelled");
      if (
        item.reports.some(
          (report) => report.sourceReference === sourceReference.trim(),
        )
      )
        return item;
      return {
        ...item,
        reports: [
          ...item.reports,
          {
            version: item.reports.length + 1,
            sourceReference: sourceReference.trim(),
            receivedAt: new Date().toISOString(),
            recordedBy: context.actorId,
          },
        ],
      };
    });
  },
  review(
    caseId: string,
    itemId: string,
    version: number,
    note: string,
    context: LocalActionContext,
  ) {
    assertLocalDuty(context, "hospital_clinical");
    if (!note.trim()) throw new Error("Record The Review Action");
    update(caseId, itemId, context, (item) => {
      if (!item.reports.some((report) => report.version === version))
        throw new Error("Report Version Not Found");
      return {
        ...item,
        reports: item.reports.map((report) =>
          report.version === version && !report.review
            ? {
                ...report,
                review: {
                  at: new Date().toISOString(),
                  actorId: context.actorId,
                  note,
                },
              }
            : report,
        ),
      };
    });
  },
};
