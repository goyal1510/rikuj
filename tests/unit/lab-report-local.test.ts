import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  laboratoryRepository,
  laboratoryStore,
} from "../../apps/care/web/src/features/laboratory/local-repository";
import {
  labReportRepository,
  labReportStore,
} from "../../apps/care/web/src/features/laboratory/report-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const initial = [laboratoryStore.read(), labReportStore.read()] as const;
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  laboratoryStore.write(structuredClone(initial[0]));
  labReportStore.write(structuredClone(initial[1]));
});
afterEach(() => vi.unstubAllGlobals());
function setup() {
  const request = laboratoryRepository.intake(
    {
      subject: {
        basis: "source_only",
        sourceName: "Leela",
        sourceIssuer: "Lakeside",
      },
      sourceDescription: "Source Request",
      items: [{ name: "Test A" }],
    },
    context,
    "intake",
  );
  const itemId = request.items[0]!.publicId;
  laboratoryRepository.decision(
    request.publicId,
    itemId,
    "accepted",
    "Source Decision",
    "Coordinator",
    context,
  );
  const specimen = laboratoryRepository.collect(
    {
      requestId: request.publicId,
      itemIds: [itemId],
      labelText: "Source Label",
      materialText: "Source Material",
      collectorUnknownReason: "Source Does Not Name Collector",
      collectionTimingText: "Morning Collection",
      sourceContext: "Source Note",
    },
    context,
    "collect",
  );
  const capture = {
    requestId: request.publicId,
    itemId,
    specimenIds: [specimen.publicId],
    sourcePerformer: "Source Analyst",
    sourceTimingText: "Source Morning Work",
    suitabilityBasis: "Suitability Decision Per Source Note",
    completion: "completed" as const,
    resultText: "Result Narrative As Supplied",
  };
  return { request, specimen, capture };
}
it("does not infer testing suitability from receipt and preserves not-performed and corrected work independently", () => {
  const { specimen, capture } = setup();
  expect(() =>
    laboratoryRepository.recordWork(capture, context, "before-receipt"),
  ).toThrow(/Received Material/);
  expect(() =>
    laboratoryRepository.recordWork(
      {
        ...capture,
        completion: "not_performed",
        specimenIds: [],
        sourcePerformer: "",
        suitabilityBasis: "",
        resultText: "Not Performed Per Source Note",
      },
      context,
      "no-work",
    ),
  ).not.toThrow();
  laboratoryRepository.disposition(
    specimen.publicId,
    "received",
    "Desk",
    "Source Noon",
    "",
    context,
  );
  expect(() =>
    laboratoryRepository.recordWork(
      { ...capture, suitabilityBasis: "" },
      context,
      "no-suitability",
    ),
  ).toThrow();
  const work = laboratoryRepository.recordWork(capture, context, "work");
  expect(
    laboratoryRepository.recordWork(capture, context, "work").publicId,
  ).toBe(work.publicId);
  const corrected = laboratoryRepository.recordWork(
    {
      ...capture,
      resultText: "Corrected Source Wording",
      correctionOf: work.publicId,
      correctionReason: "Source Correction Note",
    },
    context,
    "correct",
  );
  expect(corrected.correctionOf).toBe(work.publicId);
  expect(
    laboratoryStore.read().work.find((row) => row.publicId === work.publicId)!
      .resultText,
  ).toBe(capture.resultText);
  expect(() =>
    laboratoryRepository.recordWork(
      {
        ...capture,
        correctionOf: work.publicId,
        correctionReason: "Competing Correction",
      },
      context,
      "compete",
    ),
  ).toThrow(/Already Has A Correction/);
});
it("keeps verification and source issue exact-version, replay-safe, scoped and immutable across amendments", () => {
  const { request, specimen, capture } = setup();
  laboratoryRepository.disposition(
    specimen.publicId,
    "received",
    "Desk",
    "Source Noon",
    "",
    context,
  );
  const work = laboratoryRepository.recordWork(capture, context, "work");
  const input = {
    requestId: request.publicId,
    workIds: [work.publicId],
    title: "Source Report",
    content: "Original Source Content",
    sourceAuthor: "Source Reporting Doctor",
    sourceContext: "Source Version One",
  };
  const report = labReportRepository.save(input, context, "report");
  expect(labReportRepository.save(input, context, "report").publicId).toBe(
    report.publicId,
  );
  expect(() =>
    labReportRepository.recordSourceEvent(
      report.publicId,
      1,
      "issue",
      "Signatory",
      "Source Noon",
      "Issue Evidence",
      context,
      "early-issue",
    ),
  ).toThrow(/Verification/);
  expect(() =>
    labReportRepository.recordSourceEvent(
      report.publicId,
      1,
      "verification",
      "Verifier",
      "Source Noon",
      "",
      context,
      "no-evidence",
    ),
  ).toThrow(/Supporting Evidence/);
  labReportRepository.recordSourceEvent(
    report.publicId,
    1,
    "verification",
    "Verifier",
    "Source Noon",
    "Exact V1 Verification",
    context,
    "verify",
  );
  const issued = labReportRepository.recordSourceEvent(
    report.publicId,
    1,
    "issue",
    "Signatory",
    "Source Afternoon",
    "Exact V1 Issued Artifact",
    context,
    "issue",
  );
  expect(
    labReportRepository.recordSourceEvent(
      report.publicId,
      1,
      "issue",
      "Signatory",
      "Source Afternoon",
      "Exact V1 Issued Artifact",
      context,
      "issue",
    ).versions,
  ).toHaveLength(1);
  expect(() =>
    labReportRepository.save(
      { ...input, content: "Changed" },
      context,
      "no-reason",
      report.publicId,
      1,
    ),
  ).toThrow(/Why This Report Version Changes/);
  const next = labReportRepository.save(
    {
      ...input,
      content: "Amended Source Content",
      sourceContext: "Source Version Two",
      changeReason: "Amended Source Wording",
    },
    context,
    "amend",
    report.publicId,
    1,
  );
  expect(next.versions[0]).toEqual(issued.versions[0]);
  expect(next.versions[1]!.verification).toBeUndefined();
  expect(next.versions[1]!.issue).toBeUndefined();
  expect(() =>
    labReportRepository.recordSourceEvent(
      report.publicId,
      1,
      "issue",
      "Someone",
      "Later",
      "Old Version",
      context,
      "stale",
    ),
  ).toThrow(/Latest Version/);
  expect(() =>
    labReportRepository.recordSourceEvent(
      report.publicId,
      2,
      "issue",
      "Signatory",
      "Later",
      "V2 Issue",
      context,
      "unverified-amend",
    ),
  ).toThrow(/Verification/);
  expect(() =>
    labReportRepository.save(
      { ...input, changeReason: "Wrong Site" },
      { ...context, facilityId: "hospital" },
      "scope",
      report.publicId,
      2,
    ),
  ).toThrow(/Not Available/);
});
it("blocks a fresh report or issue using superseded work while leaving the historical report intact", () => {
  const { request, specimen, capture } = setup();
  laboratoryRepository.disposition(
    specimen.publicId,
    "received",
    "Desk",
    "Source Noon",
    "",
    context,
  );
  const work = laboratoryRepository.recordWork(capture, context, "work");
  const input = {
    requestId: request.publicId,
    workIds: [work.publicId],
    title: "Report",
    content: "Source Content",
    sourceAuthor: "Source Author",
    sourceContext: "Source Context",
  };
  const report = labReportRepository.save(input, context, "report");
  laboratoryRepository.recordWork(
    {
      ...capture,
      resultText: "Amended Source Work",
      correctionOf: work.publicId,
      correctionReason: "Source Amendment",
    },
    context,
    "correction",
  );
  expect(() =>
    labReportRepository.recordSourceEvent(
      report.publicId,
      1,
      "verification",
      "Verifier",
      "Later",
      "V1 Source Evidence",
      context,
      "verify",
    ),
  ).toThrow(/Correction/);
  expect(() => labReportRepository.save(input, context, "old-work")).toThrow(
    /Current Performed Source Work/,
  );
  expect(labReportStore.read().reports[0]!.versions[0]!.content).toBe(
    "Source Content",
  );
});
