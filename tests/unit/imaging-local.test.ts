import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  imagingRepository,
  imagingStore,
} from "../../apps/care/web/src/features/imaging/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const initial = imagingStore.read();
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  imagingStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
const input = {
  subject: {
    basis: "source_only" as const,
    sourceName: "Leela Desai",
    sourceIssuer: "Lakeside Clinic",
  },
  examination: "Source Examination Request",
  requestedAnatomy: "Requested Region",
  requestedSide: "Requested Side",
  sourceContext: "Source Paper Request",
};
it("keeps request, arrangement, arrival and actual study separate without creating a patient or report", () => {
  const patients = patientStore.read();
  const request = imagingRepository.intake(input, context, "intake");
  expect(imagingRepository.intake(input, context, "intake").publicId).toBe(
    request.publicId,
  );
  expect(patientStore.read()).toEqual(patients);
  imagingRepository.event(
    request.publicId,
    "arrangement_recorded",
    "Booking Desk",
    "Source Afternoon Session",
    "Arranged Per Source Note",
    context,
    "arrange",
  );
  imagingRepository.event(
    request.publicId,
    "arrival_recorded",
    "Receiving Desk",
    "Source Arrival",
    "Arrival Per Source Note",
    context,
    "arrive",
  );
  imagingRepository.event(
    request.publicId,
    "arrival_recorded",
    "Receiving Desk",
    "Source Arrival",
    "Arrival Per Source Note",
    context,
    "arrive",
  );
  expect(
    imagingStore.read().requests[0]!.events.map((event) => event.kind),
  ).toEqual(["arrangement_recorded", "arrival_recorded"]);
  expect(imagingStore.read().studies).toHaveLength(0);
  const study = imagingRepository.study(
    {
      requestId: request.publicId,
      examination: "Actual Source Examination",
      actualAnatomy: "Actual Region",
      performerUnknownReason: "Performer Not Named In Source",
      sourceTimingText: "Source Afternoon",
      completion: "partial",
      sourceOutcome: "Source Says Partly Completed",
      sourceContext: "Source Study Note",
    },
    context,
    "study",
  );
  expect(study.actualSide).toBeUndefined();
  expect(study.actualAnatomy).not.toBe(request.requestedAnatomy);
  expect(imagingStore.read().requests[0]!.requestedSide).toBe("Requested Side");
  expect(imagingStore.read().studies).toHaveLength(1);
});
it("preserves original study and source references through corrections and rejects fabricated or unrelated context", () => {
  const request = imagingRepository.intake(input, context, "intake");
  const capture = {
    requestId: request.publicId,
    examination: "Examination A",
    sourcePerformer: "Source Technologist",
    sourceTimingText: "Source Morning",
    completion: "completed" as const,
    sourceOutcome: "Source Outcome",
    sourceStudyReference: "External Study 203",
    sourceIssuer: "Lakeside Imaging",
    sourceContext: "Supplied Study Note",
  };
  expect(() =>
    imagingRepository.study(
      { ...capture, sourceIssuer: "" },
      context,
      "missing-issuer",
    ),
  ).toThrow();
  expect(() =>
    imagingRepository.study(
      { ...capture, performerUnknownReason: "Unknown" },
      context,
      "conflict",
    ),
  ).toThrow();
  const study = imagingRepository.study(capture, context, "study");
  expect(imagingRepository.study(capture, context, "study").publicId).toBe(
    study.publicId,
  );
  expect(() =>
    imagingRepository.study(
      { ...capture, correctionOf: study.publicId },
      context,
      "no-reason",
    ),
  ).toThrow();
  const corrected = imagingRepository.study(
    {
      ...capture,
      sourceOutcome: "Corrected Source Wording",
      correctionOf: study.publicId,
      correctionReason: "Source Correction",
    },
    context,
    "correction",
  );
  expect(corrected.correctionOf).toBe(study.publicId);
  expect(imagingStore.read().studies[0]!.sourceOutcome).toBe("Source Outcome");
  expect(() =>
    imagingRepository.study(
      {
        ...capture,
        correctionOf: study.publicId,
        correctionReason: "Competing Correction",
      },
      context,
      "other",
    ),
  ).toThrow(/Already Has A Correction/);
  const other = imagingRepository.intake(input, context, "other-request");
  expect(() =>
    imagingRepository.study(
      {
        ...capture,
        requestId: other.publicId,
        correctionOf: study.publicId,
        correctionReason: "Wrong Request",
      },
      context,
      "wrong-request",
    ),
  ).toThrow(/Belong To This Request/);
  expect(() =>
    imagingRepository.study(
      capture,
      { ...context, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    imagingRepository.event(
      request.publicId,
      "accepted",
      "Desk",
      "Now",
      "Source",
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow(/Not Available/);
});
it("allows source nonperformance without inventing an acquisition or performer and preserves repeated arrangement history", () => {
  const request = imagingRepository.intake(input, context, "intake");
  const study = imagingRepository.study(
    {
      requestId: request.publicId,
      examination: "Examination A",
      sourceTimingText: "Source Morning",
      completion: "not_performed",
      sourceOutcome: "Not Performed Per Source Note",
      sourceContext: "Source Decision Note",
    },
    context,
    "not-performed",
  );
  expect(study.sourcePerformer).toBeUndefined();
  expect(study.archiveReference).toBeUndefined();
  imagingRepository.event(
    request.publicId,
    "arrangement_recorded",
    "Desk",
    "Session One",
    "First Arrangement",
    context,
    "arrange-1",
  );
  imagingRepository.event(
    request.publicId,
    "arrangement_recorded",
    "Desk",
    "Session Two",
    "Revised Arrangement",
    context,
    "arrange-2",
  );
  expect(imagingStore.read().requests[0]!.events).toHaveLength(2);
  expect(() =>
    imagingRepository.event(
      request.publicId,
      "cancelled",
      "Desk",
      "Later",
      "Cancellation",
      context,
      "arrange-2",
    ),
  ).toThrow(/Different Imaging Details/);
  expect(imagingStore.read().studies[0]).toEqual(study);
});

it("links exact supplied report artifacts and preserves replacements without replacing the acquired study", () => {
  const request = imagingRepository.intake(input, context, "intake");
  const study = imagingRepository.study(
    {
      requestId: request.publicId,
      examination: "Examination A",
      performerUnknownReason: "Not Named",
      sourceTimingText: "Source Afternoon",
      completion: "completed",
      sourceOutcome: "Source Acquisition Recorded",
      sourceContext: "Source Study Note",
    },
    context,
    "study",
  );
  const source = {
    studyId: study.publicId,
    title: "Supplied Report",
    sourceIssuer: "Lakeside Imaging",
    sourceVersionText: "Source Version One",
    sourceIssueContext: "Issued Per Source Artifact",
    content: "Original Supplied Content",
  };
  expect(() =>
    imagingRepository.report(
      { ...source, sourceIssueContext: "" },
      context,
      "missing-issue",
    ),
  ).toThrow();
  const report = imagingRepository.report(source, context, "report");
  expect(imagingRepository.report(source, context, "report").publicId).toBe(
    report.publicId,
  );
  expect(() =>
    imagingRepository.report(
      { ...source, replacesReportId: report.publicId },
      context,
      "no-reason",
    ),
  ).toThrow();
  const amended = imagingRepository.report(
    {
      ...source,
      content: "Amended Supplied Content",
      sourceVersionText: "Source Version Two",
      replacesReportId: report.publicId,
      changeReason: "Source Amendment",
    },
    context,
    "amended",
  );
  expect(amended.replacesReportId).toBe(report.publicId);
  expect(imagingStore.read().reports[0]!.content).toBe(
    "Original Supplied Content",
  );
  expect(imagingStore.read().studies[0]).toEqual(study);
  expect(() =>
    imagingRepository.report(
      {
        ...source,
        replacesReportId: report.publicId,
        changeReason: "Competing Replacement",
      },
      context,
      "conflict",
    ),
  ).toThrow(/Already Has A Replacement/);
  const other = imagingRepository.study(
    {
      requestId: request.publicId,
      examination: "Examination B",
      sourceTimingText: "Later Source Work",
      completion: "not_performed",
      sourceOutcome: "Source Work Not Performed",
      sourceContext: "Separate Source Note",
    },
    context,
    "other-study",
  );
  expect(() =>
    imagingRepository.report(
      {
        ...source,
        studyId: other.publicId,
        replacesReportId: amended.publicId,
        changeReason: "Wrong Study",
      },
      context,
      "wrong-study",
    ),
  ).toThrow(/Belong To This Study/);
  expect(() =>
    imagingRepository.report(
      source,
      { ...context, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow(/Not Available/);
});
