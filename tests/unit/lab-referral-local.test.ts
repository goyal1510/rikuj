import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  labReferralRepository as repository,
  labReferralStore,
  labReferralsFor,
  labReferralSource,
} from "../../apps/care/web/src/features/laboratory/referral-repository";
import {
  laboratoryRepository as lab,
  laboratoryStore,
} from "../../apps/care/web/src/features/laboratory/local-repository";
import { labReportStore } from "../../apps/care/web/src/features/laboratory/report-repository";
import { diagnosticsStore } from "../../apps/care/web/src/features/diagnostics/local-repository";
import {
  labReferralReview,
  type LabReferralInput,
  type LabReferralActivityInput,
} from "../../packages/contracts/care/src/lab-referral-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const source = {
  sourceName: "Outside laboratory source account",
  sourceTimingText: "Actual timing not independently established",
  evidence: "Fictional evidence description; no physical file",
};
const initial = structuredClone(labReferralStore.read()),
  labInitial = structuredClone(laboratoryStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  labReferralStore.write(structuredClone(initial));
  laboratoryStore.write(structuredClone(labInitial));
});
afterEach(() => vi.unstubAllGlobals());
function prepare() {
  const request = lab.intake(
    {
      subject: {
        basis: "source_only",
        sourceName: "Source-named person",
        sourceIssuer: "Outside clinic",
      },
      sourceDescription: "External paper request",
      items: [{ name: "Requested item A" }, { name: "Requested item B" }],
    },
    context,
    "request",
  );
  lab.decision(
    request.publicId,
    request.items[0]!.publicId,
    "accepted",
    "Documented local acceptance of coordination only",
    "Source desk",
    context,
  );
  const basis = labReferralSource(
    request.publicId,
    request.items[0]!.publicId,
    [],
    context,
  );
  const input: LabReferralInput = {
    ...source,
    requestId: request.publicId,
    itemId: request.items[0]!.publicId,
    title: "Outside Item A",
    destination: "Lakeside Laboratory",
    scopeText: "Single item; no local testing",
    materialContext: "Material association not yet established",
    specimenIds: [],
    expectedSourceStamp: basis.stamp,
  };
  return { request, input };
}
function activity(
  kind: LabReferralActivityInput["kind"],
): LabReferralActivityInput {
  return {
    ...source,
    kind,
    scopeText: "Supplied action only",
    responsibleContext: "Outside laboratory",
    documentIds: [],
    ...(kind === "report"
      ? {
          reportTitle: "External report",
          reportAuthor: "Outside signatory as supplied",
          reportVersionContext:
            "Version 1; patient/item association reported by source",
        }
      : {}),
  };
}
it("captures an accepted item with uncertain material without creating collection, testing, local report or clinical review", () => {
  const { input } = prepare(),
    before = structuredClone(laboratoryStore.read()),
    reports = structuredClone(labReportStore.read()),
    clinical = structuredClone(diagnosticsStore.read());
  const root = repository.record(input, context, "capture");
  expect(root.publicId).toMatch(/^SVR-LRF-/);
  expect(root.specimenSnapshots).toEqual([]);
  expect(root.itemName).toBe("Requested item A");
  expect(root.events).toEqual([]);
  repository.activity(
    root.publicId,
    activity("report"),
    0,
    context,
    "external-report",
  );
  expect(laboratoryStore.read()).toEqual(before);
  expect(labReportStore.read()).toEqual(reports);
  expect(diagnosticsStore.read()).toEqual(clinical);
});
it("rejects unaccepted items, wrong-site sources, unavailable actors and cross-item specimen associations", () => {
  const { request, input } = prepare();
  expect(() =>
    repository.record(
      { ...input, itemId: request.items[1]!.publicId },
      context,
      "wrong-item",
    ),
  ).toThrow("Accepted Test Item");
  expect(() =>
    repository.record(
      input,
      { ...context, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow();
  expect(() =>
    repository.record(input, { ...context, actorId: "doctor" }, "wrong-duty"),
  ).toThrow();
  expect(() =>
    repository.record(
      { ...input, specimenIds: ["unrelated"] },
      context,
      "wrong-specimen",
    ),
  ).toThrow("Material Does Not Belong");
  const root = repository.record(input, context, "root");
  expect(
    labReferralsFor(labReferralStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(root.itemId).toBe(input.itemId);
});
it("retains exact specimen context and blocks stale request or custody snapshots", () => {
  const { input } = prepare();
  const specimen = lab.collect(
    {
      requestId: input.requestId,
      itemIds: [input.itemId],
      labelText: "Tube A",
      materialText: "Source-labelled material",
      collectorUnknownReason: "Collector not named",
      collectionTimingText: "Morning source entry",
      sourceContext: "Paper specimen note",
    },
    context,
    "specimen",
  );
  const basis = labReferralSource(
    input.requestId,
    input.itemId,
    [specimen.publicId],
    context,
  );
  const data = {
    ...input,
    specimenIds: [specimen.publicId],
    expectedSourceStamp: basis.stamp,
  };
  lab.disposition(
    specimen.publicId,
    "received",
    "Source receiver",
    "Source morning",
    "",
    context,
  );
  expect(() => repository.record(data, context, "stale")).toThrow("Changed");
  const root = repository.record(
    {
      ...data,
      expectedSourceStamp: labReferralSource(
        input.requestId,
        input.itemId,
        [specimen.publicId],
        context,
      ).stamp,
    },
    context,
    "current",
  );
  expect(root.specimenSnapshots[0]?.eventCount).toBe(1);
});
it("clears only an explicitly linked dispatch evidence gap and preserves unlinked outside receipt", () => {
  const { input } = prepare(),
    root = repository.record(input, context, "root");
  let row = repository.activity(
    root.publicId,
    activity("dispatch"),
    0,
    context,
    "dispatch",
  );
  const dispatch = row.events[0]!;
  row = repository.activity(
    root.publicId,
    activity("receipt"),
    1,
    context,
    "unlinked",
  );
  expect(labReferralReview(row)).toEqual([
    "Dispatch Awaiting Linked Outside Receipt",
    "Outside Receipt Has No Linked Dispatch Account",
  ]);
  row = repository.activity(
    root.publicId,
    { ...activity("receipt"), relatedActivityId: dispatch.publicId },
    2,
    context,
    "linked",
  );
  expect(labReferralReview(row)).toEqual([
    "Outside Receipt Has No Linked Dispatch Account",
  ]);
  expect(row.events).toHaveLength(3);
});
it("keeps report and amendment authorship and original history without inventing material receipt or clinical review", () => {
  const { input } = prepare(),
    root = repository.record(input, context, "root");
  const first = repository.activity(
    root.publicId,
    activity("report"),
    0,
    context,
    "report",
  );
  const report = first.events[0]!;
  const amended = repository.activity(
    root.publicId,
    {
      ...activity("report"),
      relatedActivityId: report.publicId,
      reportTitle: "Amended outside report",
      reportVersionContext:
        "Version 2 replaces original wording; receiving clinician review unrecorded",
    },
    1,
    context,
    "amend",
  );
  expect(amended.events[0]).toEqual(report);
  expect(amended.events[1]?.relatedActivityId).toBe(report.publicId);
  expect(labReferralReview(amended)).toContain(
    "Report Received Without Material Receipt Evidence",
  );
  expect(amended).not.toHaveProperty("clinicallyReviewed");
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("report"), relatedActivityId: report.publicId },
      2,
      context,
      "duplicate-branch",
    ),
  ).toThrow("Already Has An Amendment");
});
it("links replies to exact queries and rejects wrong-kind, cross-referral and empty report metadata", () => {
  const { input } = prepare(),
    root = repository.record(input, context, "root"),
    other = repository.record(
      { ...input, title: "Independent referral" },
      context,
      "other",
    );
  const queried = repository.activity(
      root.publicId,
      activity("query"),
      0,
      context,
      "query",
    ),
    query = queried.events[0]!;
  expect(labReferralReview(queried)).toContain("Query Awaiting Linked Reply");
  expect(() =>
    repository.activity(
      other.publicId,
      { ...activity("reply"), relatedActivityId: query.publicId },
      0,
      context,
      "foreign",
    ),
  ).toThrow("Does Not Belong");
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("receipt"), relatedActivityId: query.publicId },
      1,
      context,
      "wrong-kind",
    ),
  ).toThrow("Only Its Dispatch");
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("report"), reportAuthor: "" },
      1,
      context,
      "missing-author",
    ),
  ).toThrow();
  const replied = repository.activity(
    root.publicId,
    { ...activity("reply"), relatedActivityId: query.publicId },
    1,
    context,
    "reply",
  );
  expect(labReferralReview(replied)).toEqual([]);
});
it("rejects unavailable files, unmatched source reference pairs and duplicate specimen IDs", () => {
  const { input } = prepare(),
    root = repository.record(input, context, "root");
  expect(() =>
    repository.record(
      { ...input, sourceReference: "LAB-X" },
      context,
      "noissuer",
    ),
  ).toThrow();
  expect(() =>
    repository.record(
      { ...input, specimenIds: ["x", "x"] },
      context,
      "duplicate-material",
    ),
  ).toThrow();
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("report"), documentIds: ["unavailable"] },
      0,
      context,
      "file",
    ),
  ).toThrow("General Referral File Storage");
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("dispatch"), reportTitle: "Not a dispatch field" },
      0,
      context,
      "wrongmetadata",
    ),
  ).toThrow("Use Outside Report");
});
it("replays exact saves, rejects mismatched retries and stale history while leaving cancellation conflicts visible", () => {
  const { input } = prepare(),
    root = repository.record(input, context, "root");
  expect(repository.record(input, context, "root").publicId).toBe(
    root.publicId,
  );
  expect(() =>
    repository.record({ ...input, title: "Changed" }, context, "root"),
  ).toThrow("Different Changes");
  const dispatched = repository.activity(
    root.publicId,
    activity("dispatch"),
    0,
    context,
    "dispatch",
  );
  expect(
    repository.activity(
      root.publicId,
      activity("dispatch"),
      0,
      context,
      "dispatch",
    ).events,
  ).toHaveLength(1);
  expect(() =>
    repository.activity(
      root.publicId,
      activity("acceptance"),
      0,
      context,
      "stale",
    ),
  ).toThrow("History Changed");
  const cancelled = repository.activity(
    root.publicId,
    activity("cancellation"),
    1,
    context,
    "cancel",
  );
  expect(cancelled.events[0]).toEqual(dispatched.events[0]);
  expect(labReferralReview(cancelled)).toContain(
    "Cancellation And Movement Or Report Accounts Need Review",
  );
});
