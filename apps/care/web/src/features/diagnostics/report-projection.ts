import {
  patientRecordsInScope,
  patientInScope,
  patientDisplayName,
  type PatientView,
  type PatientScope,
} from "@rikuj/care-contracts/patient-view";
import type { InvestigationRequest } from "./local-repository";
import {
  investigationReceiptLabels,
  type InvestigationItemView,
} from "@rikuj/care-contracts/investigation-view";
export function investigationSourceLabel(
  report: Pick<
    InvestigationItemView["reports"][number],
    "sourceReference" | "source"
  >,
) {
  return report.source
    ? report.sourceReference +
        " · " +
        (report.source.kind === "laboratory"
          ? investigationReceiptLabels.laboratoryVersion +
            " " +
            report.source.sourceVersion
          : investigationReceiptLabels.imagingVersion +
            " " +
            report.source.snapshot.sourceVersionText)
    : report.sourceReference;
}
/** Every retained report version remains addressable after review; pending work is a separate filter. */
export function investigationReportRows(
  requests: readonly InvestigationRequest[],
  patients: readonly PatientView[],
  scope: PatientScope,
) {
  return patientRecordsInScope(requests, patients, scope).flatMap((request) =>
    request.items.flatMap((item) =>
      item.reports.map((report) => ({
        ...report,
        id: `${request.publicId}/${item.id}/${report.version}`,
        requestId: request.publicId,
        itemId: item.id,
        item: item.label,
        patientId: request.patientId,
        patient: patientDisplayName(
          patientInScope(patients, request.patientId, scope)!,
        ),
        requestedBy: request.requestedBy,
      })),
    ),
  );
}
