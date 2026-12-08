import type { PatientScope } from "@rikuj/care-contracts/patient-view";
import type {
  LabRequestView,
  LabReportView,
} from "@rikuj/care-contracts/laboratory-view";
import { inLocalScope } from "../local/action-context";

/** Candidates only. A receiver must intentionally associate one exact version. */
export function laboratoryReceiptSources(
  patientId: string,
  requests: readonly LabRequestView[],
  reports: readonly LabReportView[],
  scope: PatientScope,
) {
  const sourceRequests = new Set(
    requests
      .filter(
        (row) =>
          inLocalScope(row, scope) &&
          row.subject.basis === "local_patient" &&
          row.subject.patientId === patientId,
      )
      .map((row) => row.publicId),
  );
  return reports.flatMap((report) =>
    inLocalScope(report, scope) && sourceRequests.has(report.requestId)
      ? report.versions
          .filter(
            (version) =>
              version.requestId === report.requestId &&
              Number.isSafeInteger(version.version) &&
              version.version > 0 &&
              Boolean(version.issue),
          )
          .map((version) => ({
            value: report.publicId + "/" + version.version,
            reportId: report.publicId,
            requestId: report.requestId,
            version,
          }))
      : [],
  );
}
