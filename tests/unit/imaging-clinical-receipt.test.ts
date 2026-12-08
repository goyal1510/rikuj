import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { buildReviewData } from "../../apps/care/web/src/features/review-data";
import {
  diagnosticsStore,
  diagnosticsRepository as clinical,
} from "../../apps/care/web/src/features/diagnostics/local-repository";
import {
  imagingStore,
  imagingRepository,
} from "../../apps/care/web/src/features/imaging/local-repository";
import { imagingReceiptSources } from "../../apps/care/web/src/features/diagnostics/imaging-receipt-source";
import { investigationSourceLabel } from "../../apps/care/web/src/features/diagnostics/report-projection";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
const examples = buildReviewData();
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const doctor = { ...context, actorId: "doctor" };
const basis =
  "Same local patient; exact supplied imaging artifact intentionally associated to this requested item.";
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  diagnosticsStore.write(structuredClone(examples.diagnosticsStore));
  imagingStore.write(structuredClone(examples.imagingStore));
  patientStore.write(structuredClone(examples.patientStore));
  hospitalStore.write(structuredClone(examples.hospitalStore));
});
afterEach(() => vi.unstubAllGlobals());
function setup() {
  const state = imagingStore.read();
  const report = state.reports.find(
    (row) => row.organizationId === "savera" && row.facilityId === "north",
  )!;
  const study = state.studies.find((row) => row.publicId === report.studyId)!;
  const sourceRequest = state.requests.find(
    (row) => row.publicId === study.requestId,
  )!;
  if (sourceRequest.subject.basis !== "local_patient")
    throw new Error("Expected local patient fixture");
  const request = clinical.capture(
    {
      patientId: sourceRequest.subject.patientId,
      items: [{ label: "Supplied Imaging Review" }],
    },
    doctor,
    "imaging-clinical-target",
  );
  const item = request.items[0]!;
  const receive = (
    id = report.publicId,
    association = basis,
    scope = context,
  ) =>
    clinical.receiveImaging(request.publicId, item.id, id, association, scope);
  return { report, study, sourceRequest, request, item, receive };
}
it("receives exact supplied artifact once without altering the study or implying review", () => {
  const { report, request, receive } = setup();
  const sourceBefore = structuredClone(imagingStore.read());
  const first = receive();
  expect(first.review).toBeUndefined();
  expect(first.source).toMatchObject({
    kind: "imaging",
    reportId: report.publicId,
    studyId: report.studyId,
    associationBasis: basis,
    snapshot: {
      sourceVersionText: report.sourceVersionText,
      sourceIssuer: report.sourceIssuer,
      content: report.content,
    },
  });
  expect(first.source).not.toHaveProperty("sourceVersion");
  expect(investigationSourceLabel(first)).toContain(
    "Imaging Source Version Original Report",
  );
  const after = structuredClone(diagnosticsStore.read());
  expect(receive()).toEqual(first);
  expect(diagnosticsStore.read()).toEqual(after);
  expect(() => receive(report.publicId, "Changed basis")).toThrow(
    /Original Association Basis/,
  );
  expect(diagnosticsStore.read()).toEqual(after);
  expect(imagingStore.read()).toEqual(sourceBefore);
  expect(
    diagnosticsStore
      .read()
      .requests.find((row) => row.publicId === request.publicId)!.items[0]!
      .reports,
  ).toHaveLength(1);
});
it("preserves original review and requires independent receipt and review of a replacement artifact", () => {
  const { report, request, item, receive } = setup();
  const first = receive();
  clinical.review(
    request.publicId,
    item.id,
    first.version,
    "Original supplied artifact reviewed; documentary trace only.",
    doctor,
  );
  const original = structuredClone(
    diagnosticsStore
      .read()
      .requests.find((row) => row.publicId === request.publicId)!.items[0]!
      .reports[0],
  );
  const replacement = imagingRepository.report(
    {
      studyId: report.studyId,
      title: report.title,
      sourceIssuer: report.sourceIssuer,
      sourceVersionText: "Corrected Source Account B",
      sourceIssueContext: "Supplied replacement account; no new study asserted",
      content:
        "Corrected fictional documentary account. No clinical values or interpretation.",
      replacesReportId: report.publicId,
      changeReason: "Source narrative correction",
    },
    context,
    "replacement-artifact",
  );
  const second = receive(replacement.publicId);
  expect(second.version).toBe(2);
  expect(second.review).toBeUndefined();
  expect(second.source).toMatchObject({
    kind: "imaging",
    snapshot: {
      sourceVersionText: "Corrected Source Account B",
      replacesReportId: report.publicId,
      changeReason: "Source narrative correction",
    },
  });
  const records = diagnosticsStore
    .read()
    .requests.find((row) => row.publicId === request.publicId)!.items[0]!
    .reports;
  expect(records[0]).toEqual(original);
  clinical.review(
    request.publicId,
    item.id,
    second.version,
    "Replacement artifact reviewed separately; no clinical recommendation.",
    doctor,
  );
  expect(
    diagnosticsStore
      .read()
      .requests.find((row) => row.publicId === request.publicId)!
      .items[0]!.reports.every((row) => row.review),
  ).toBe(true);
});
it("rejects wrong subject, broken lineage, scope, duty, missing basis and cancelled item without mutation", () => {
  const { report, study, sourceRequest, request, item, receive } = setup();
  const state = structuredClone(imagingStore.read());
  const before = structuredClone(diagnosticsStore.read());
  for (const mutate of [
    () => {
      imagingStore.write({
        ...state,
        reports: state.reports.map((row) =>
          row.publicId === report.publicId
            ? { ...row, facilityId: "jaipur" }
            : row,
        ),
      });
    },
    () => {
      imagingStore.write({
        ...state,
        studies: state.studies.map((row) =>
          row.publicId === study.publicId
            ? { ...row, organizationId: "riverbend" }
            : row,
        ),
      });
    },
    () => {
      imagingStore.write({
        ...state,
        studies: state.studies.map((row) =>
          row.publicId === study.publicId
            ? { ...row, requestId: "missing" }
            : row,
        ),
      });
    },
    () => {
      imagingStore.write({
        ...state,
        requests: state.requests.map((row) =>
          row.publicId === sourceRequest.publicId
            ? {
                ...row,
                subject: {
                  basis: "source_only",
                  sourceName: "Same Supplied Name",
                  sourceIssuer: "Outside",
                },
              }
            : row,
        ),
      });
    },
    () => {
      imagingStore.write({
        ...state,
        requests: state.requests.map((row) =>
          row.publicId === sourceRequest.publicId
            ? {
                ...row,
                subject: {
                  basis: "local_patient",
                  patientId: "different-patient",
                },
              }
            : row,
        ),
      });
    },
  ]) {
    mutate();
    expect(() => receive()).toThrow();
    expect(diagnosticsStore.read()).toEqual(before);
  }
  imagingStore.write(state);
  expect(() => receive(report.publicId, "")).toThrow(/Association Basis/);
  expect(() => receive(report.publicId, basis, doctor)).toThrow();
  expect(() =>
    receive(report.publicId, basis, { ...context, facilityId: "jaipur" }),
  ).toThrow();
  expect(() =>
    clinical.receiveImaging(
      request.publicId,
      "missing-item",
      report.publicId,
      basis,
      context,
    ),
  ).toThrow();
  expect(diagnosticsStore.read()).toEqual(before);
  clinical.cancel(
    request.publicId,
    item.id,
    "Documented cancellation of this requested item",
    doctor,
  );
  const cancelled = structuredClone(diagnosticsStore.read());
  expect(() => receive()).toThrow(/Cancelled/);
  expect(diagnosticsStore.read()).toEqual(cancelled);
});
it("excludes source-only subjects and out-of-scope artifacts without name matching", () => {
  const { report, sourceRequest } = setup();
  const state = imagingStore.read();
  const list = imagingReceiptSources(
    sourceRequest.subject.basis === "local_patient"
      ? sourceRequest.subject.patientId
      : "",
    state.requests,
    state.studies,
    state.reports,
    context,
  );
  expect(list.some((row) => row.report.publicId === report.publicId)).toBe(
    true,
  );
  expect(
    imagingReceiptSources(
      "unknown-patient",
      state.requests,
      state.studies,
      state.reports,
      context,
    ),
  ).toEqual([]);
  expect(
    imagingReceiptSources(
      "unknown-patient",
      state.requests,
      state.studies,
      state.reports,
      { ...context, organizationId: "other" },
    ),
  ).toEqual([]);
});

it("does not convert report receipt into study completion or numerical version selection", () => {
  const { report, study, receive } = setup();
  const state = imagingStore.read();
  imagingStore.write({
    ...state,
    studies: state.studies.map((row) =>
      row.publicId === study.publicId
        ? {
            ...row,
            completion: "not_performed",
            sourceOutcome:
              "Source reports no performed study; supplied artifact remains documentary evidence",
          }
        : row,
    ),
    reports: state.reports.map((row) =>
      row.publicId === report.publicId
        ? {
            ...row,
            sourceVersionText:
              "Preliminary supplied account — timing uncertain",
          }
        : row,
    ),
  });
  const before = structuredClone(imagingStore.read());
  const receipt = receive();
  expect(receipt.source).toMatchObject({
    kind: "imaging",
    snapshot: {
      sourceVersionText: "Preliminary supplied account — timing uncertain",
    },
  });
  expect(receipt.review).toBeUndefined();
  expect(imagingStore.read()).toEqual(before);
});
