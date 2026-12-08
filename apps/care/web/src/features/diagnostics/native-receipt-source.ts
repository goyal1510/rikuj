import type { ReceivedInvestigationSource } from "@rikuj/care-contracts/investigation-view";
import type { LocalActionContext } from "../local/action-context";
import { laboratoryStore } from "../laboratory/local-repository";
import { labReportStore } from "../laboratory/report-repository";
import { laboratoryReceiptSources } from "./laboratory-receipt-source";
import { imagingStore } from "../imaging/local-repository";
import { imagingReceiptSources } from "./imaging-receipt-source";
function nativeSource(
  sourceReference: string,
  source: ReceivedInvestigationSource,
) {
  return { sourceReference, source };
}
export function laboratoryReceiptSource(
  patientId: string,
  reportId: string,
  sourceVersion: number,
  basis: string,
  context: LocalActionContext,
) {
  const source = laboratoryReceiptSources(
    patientId,
    laboratoryStore.read().requests,
    labReportStore.read().reports,
    context,
  ).find(
    (row) => row.reportId === reportId && row.version.version === sourceVersion,
  );
  if (!source || !source.version.issue)
    throw new Error(
      "Choose An Issued Laboratory Report For This Patient In This Clinic",
    );
  const version = source.version;
  return nativeSource(version.sourceReportReference?.trim() || version.title, {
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
      verification: version.verification,
      issue: version.issue!,
    },
  });
}
export function imagingReceiptSource(
  patientId: string,
  reportId: string,
  basis: string,
  context: LocalActionContext,
) {
  const state = imagingStore.read();
  const source = imagingReceiptSources(
    patientId,
    state.requests,
    state.studies,
    state.reports,
    context,
  ).find((row) => row.report.publicId === reportId);
  if (!source)
    throw new Error("Choose An Imaging Report For This Patient In This Clinic");
  const r = source.report;
  const snapshot = {
    title: r.title,
    sourceReference: r.sourceReference,
    sourceIssuer: r.sourceIssuer,
    sourceVersionText: r.sourceVersionText,
    sourceAuthor: r.sourceAuthor,
    sourceIssueContext: r.sourceIssueContext,
    content: r.content,
    documentId: r.documentId,
    replacesReportId: r.replacesReportId,
    changeReason: r.changeReason,
    recordedAt: r.recordedAt,
    recordedBy: r.recordedBy,
  };
  return nativeSource(snapshot.sourceReference?.trim() || snapshot.title, {
    kind: "imaging",
    reportId: r.publicId,
    studyId: r.studyId,
    requestId: source.requestId,
    associationBasis: basis,
    snapshot,
  });
}
