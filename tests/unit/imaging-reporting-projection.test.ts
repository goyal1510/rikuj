import { expect, it } from "vitest";
import type {
  ImagingRequestView,
  ImagingStudyView,
  ImagingReportView,
} from "../../packages/contracts/care/src/imaging-view";
import { imagingReportingRows } from "../../apps/care/web/src/features/imaging/reporting-projection";
const scope = { organizationId: "savera", facilityId: "north" };
const request: ImagingRequestView = {
  publicId: "request",
  ...scope,
  subject: {
    basis: "source_only",
    sourceName: "Source Subject",
    sourceIssuer: "Lakeside",
  },
  examination: "Requested Examination",
  sourceContext: "Requisition",
  recordedAt: "2026-12-04T01:00:00Z",
  recordedBy: "administrator",
  events: [],
};
const study: ImagingStudyView = {
  publicId: "study",
  requestId: "request",
  ...scope,
  examination: "Supplied Study",
  completion: "partial",
  performerUnknownReason: "Not supplied",
  sourceTimingText: "Earlier",
  sourceOutcome: "Partial source account",
  sourceContext: "Source record",
  recordedAt: "2026-12-04T02:00:00Z",
  recordedBy: "administrator",
};
const report: ImagingReportView = {
  publicId: "report",
  studyId: "study",
  ...scope,
  title: "Supplied Report",
  sourceIssuer: "Lakeside",
  sourceVersionText: "Original source artifact",
  sourceIssueContext: "Supplied issue context",
  content: "Source content",
  recordedAt: "2026-12-04T03:00:00Z",
  recordedBy: "administrator",
};
it("requires the readable request scope and excludes same-reference reports/corrections from other scopes", () => {
  const rows = imagingReportingRows(
    [request],
    [study, { ...study, publicId: "other", facilityId: "hospital" }],
    [{ ...report, organizationId: "other" }],
    scope,
    () => "Source Subject",
  );
  expect(rows).toHaveLength(1);
  expect(rows[0]!.reports).toEqual([]);
  expect(rows[0]!.basis).toBe("Source Entry");
  expect(
    imagingReportingRows(
      [{ ...request, facilityId: "hospital" }],
      [study],
      [report],
      scope,
      () => {
        throw new Error("Must not read an inaccessible subject label");
      },
    ),
  ).toEqual([]);
});
it("preserves earlier and correction rows while keeping original/replacement artifacts on the exact original study", () => {
  const correction = {
    ...study,
    publicId: "correction",
    correctionOf: "study",
    correctionReason: "Source clarification",
  };
  const amended = {
    ...report,
    publicId: "amended",
    replacesReportId: "report",
    sourceVersionText: "Amended source artifact",
    changeReason: "Source amendment",
  };
  const before = structuredClone({
    request,
    studies: [study, correction],
    reports: [report, amended],
  });
  const rows = imagingReportingRows(
    [request],
    before.studies,
    before.reports,
    scope,
    () => "Source Subject",
  );
  expect(rows.map((r) => r.basis)).toEqual([
    "Correction Recorded",
    "Correction Entry",
  ]);
  expect(rows[0]!.reports.map((r) => r.id)).toEqual(["report", "amended"]);
  expect(rows[1]!.reports).toEqual([]);
  expect(rows.every((r) => r.outcome === "Partly Completed")).toBe(true);
  expect(before).toEqual({
    request,
    studies: [study, correction],
    reports: [report, amended],
  });
});
it("does not change a not-performed source account into completed when a supplied report exists", () => {
  const rows = imagingReportingRows(
    [request],
    [{ ...study, completion: "not_performed" }],
    [report],
    scope,
    () => "Source Subject",
  );
  expect(rows[0]!.outcome).toBe("Not Performed");
  expect(rows[0]!.reports).toHaveLength(1);
});
