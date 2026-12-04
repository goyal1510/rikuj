import type {
  ImagingRequestView,
  ImagingStudyView,
  ImagingReportView,
} from "@rikuj/care-contracts/imaging-view";
import type { PatientScope } from "@rikuj/care-contracts/patient-view";
import { sourceWorkOutcomeLabel } from "@rikuj/care-contracts/source-work-view";
export type ImagingReportingRow = {
  id: string;
  requestId: string;
  patient: string;
  examination: string;
  outcome: string;
  basis: string;
  reports: { id: string; title: string; version: string }[];
};
/** One source-study account per row, retaining corrections and report associations without inferring clinical completion. */
export function imagingReportingRows(
  requests: readonly ImagingRequestView[],
  studies: readonly ImagingStudyView[],
  reports: readonly ImagingReportView[],
  scope: PatientScope,
  subjectLabel: (request: ImagingRequestView) => string,
): ImagingReportingRow[] {
  const scoped = (r: PatientScope) =>
    r.organizationId === scope.organizationId &&
    r.facilityId === scope.facilityId;
  return studies.filter(scoped).flatMap((study) => {
    const request = requests.find(
      (r) => r.publicId === study.requestId && scoped(r),
    );
    if (!request) return [];
    const corrected = studies.some(
      (r) =>
        scoped(r) &&
        r.requestId === request.publicId &&
        r.correctionOf === study.publicId,
    );
    return [
      {
        id: study.publicId,
        requestId: request.publicId,
        patient: subjectLabel(request),
        examination: study.examination,
        outcome: sourceWorkOutcomeLabel(study.completion),
        basis: corrected
          ? "Correction Recorded"
          : study.correctionOf
            ? "Correction Entry"
            : "Source Entry",
        reports: reports
          .filter((r) => scoped(r) && r.studyId === study.publicId)
          .map((r) => ({
            id: r.publicId,
            title: r.title,
            version: r.sourceVersionText,
          })),
      },
    ];
  });
}
