import type { PatientScope } from "@rikuj/care-contracts/patient-view";
import type {
  ImagingRequestView,
  ImagingStudyView,
  ImagingReportView,
} from "@rikuj/care-contracts/imaging-view";
import { inLocalScope } from "../local/action-context";

/** Exact supplied artifacts only; never infer patient identity or study completion. */
export function imagingReceiptSources(
  patientId: string,
  requests: readonly ImagingRequestView[],
  studies: readonly ImagingStudyView[],
  reports: readonly ImagingReportView[],
  scope: PatientScope,
) {
  const patientRequests = new Set(
    requests
      .filter(
        (row) =>
          inLocalScope(row, scope) &&
          row.subject.basis === "local_patient" &&
          row.subject.patientId === patientId,
      )
      .map((row) => row.publicId),
  );
  const patientStudies = new Map(
    studies
      .filter(
        (row) => inLocalScope(row, scope) && patientRequests.has(row.requestId),
      )
      .map((row) => [row.publicId, row]),
  );
  return reports.flatMap((report) => {
    const study = patientStudies.get(report.studyId);
    return inLocalScope(report, scope) && study
      ? [
          {
            value: report.publicId,
            report,
            studyId: study.publicId,
            requestId: study.requestId,
          },
        ]
      : [];
  });
}
