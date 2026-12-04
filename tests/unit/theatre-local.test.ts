import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  theatreRepository as repository,
  theatreStore,
  theatreFor,
  theatrePlanOptions,
  theatreWorkOptions,
} from "../../apps/care/web/src/features/theatre/local-repository";
import {
  theatreReview,
  type TheatreInput,
  type TheatreAccountInput,
} from "../../packages/contracts/care/src/theatre-view";
import {
  planStore,
  savePlan,
} from "../../apps/care/web/src/features/clinical/plan-repository";
import {
  performedWorkStore,
  savePerformedWork,
} from "../../apps/care/web/src/features/clinical/performed-work-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
const context = {
    organizationId: "savera",
    facilityId: "hospital",
    actorId: "administrator",
  },
  doctor = { ...context, actorId: "doctor" };
const source = {
  sourceName: "Source OT Desk",
  sourceTimingText: "Source slot time unestablished",
  evidence: "Supplied source account only",
};
const initial = structuredClone(theatreStore.read());
const patient = patientStore
  .read()
  .patients.find(
    (p) => p.organizationId === "savera" && p.facilityIds.includes("hospital"),
  )!;
const input: TheatreInput = {
  ...source,
  patientId: patient.publicId,
  title: "Procedure Coordination",
  procedureContext: "Source proposed procedure, clinical scope unestablished",
  scheduleContext: "Source slot proposal only",
  teamContext: "Proposed source team",
  readinessContext: "Readiness and consent unestablished",
  pendingContext: "Clarify source evidence",
};
const peopleBaseline = structuredClone(patientStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  patientStore.write(structuredClone(peopleBaseline));
  theatreStore.write(structuredClone(initial));
  planStore.write({ version: 1, plans: [], next: 1, receipts: {} });
  performedWorkStore.write({ version: 1, records: [], next: 1, receipts: {} });
});
afterEach(() => vi.unstubAllGlobals());
const account = (
  kind: TheatreAccountInput["kind"],
  relatedActivityId?: string,
): TheatreAccountInput => ({
  ...source,
  kind,
  relatedActivityId,
  scopeText: "Source event scope only",
  responsibleContext: "Source team; actual authority unestablished",
  remainingWork: "Source evidence to clarify",
  documentIds: [],
});
function prepare() {
  const plan = savePlan(
    {
      patientId: patient.publicId,
      title: "Source Procedure Proposal",
      items: [
        { name: "Source Procedure A", targetText: "Source site as supplied" },
      ],
    },
    doctor,
    "plan",
  );
  const selection = theatrePlanOptions(patient.publicId, context)[0]!;
  return { plan, selection };
}
function work() {
  return savePerformedWork(
    {
      patientId: patient.publicId,
      name: "Reported Procedure Work",
      completion: "not_performed",
      performerBasis: "not_recorded",
      actualScopeText: "Source confirms proposed work did not occur",
      timingSourceText: "Source date unknown",
      sourceContext: "Source clinician account",
      documentIds: [],
      planLinks: [],
    },
    doctor,
    "work",
  );
}
it("captures exact old plan-item intent without creating actual work, stay or a charge", () => {
  const { plan, selection } = prepare(),
    stays = structuredClone(hospitalStore.read());
  const row = repository.record(
    { ...input, planItemKey: selection.key },
    context,
    "root",
  );
  expect(row.planSnapshot?.planVersion).toBe(1);
  expect(row.planSnapshot?.itemVersionId).toBe(
    plan.versions[0]?.items[0]?.versionId,
  );
  expect(performedWorkStore.read().records).toEqual([]);
  expect(hospitalStore.read()).toEqual(stays);
  expect(theatreReview(row)).toContain("Existing Clinical Work Not Referenced");
});
it("retains an earlier plan snapshot after later proposal changes", () => {
  const { plan, selection } = prepare();
  const row = repository.record(
    { ...input, planItemKey: selection.key },
    context,
    "root",
  );
  savePlan(
    {
      patientId: patient.publicId,
      title: "Revised Proposal",
      revisionReason: "Changed future scope",
      items: [{ name: "Changed Proposed Procedure" }],
    },
    doctor,
    "revision",
    plan.publicId,
    1,
  );
  expect(theatreFor(theatreStore.read(), context)[0]?.planSnapshot).toEqual(
    row.planSnapshot,
  );
  expect(theatrePlanOptions(patient.publicId, context)).toHaveLength(2);
});
it("validates exact patient/site links and specific hospital duty", () => {
  prepare();
  expect(theatrePlanOptions("missing", context)).toEqual([]);
  expect(() =>
    repository.record({ ...input, patientId: "missing" }, context, "missing"),
  ).toThrow(/Not Found/);
  expect(() =>
    repository.record({ ...input, planItemKey: "foreign" }, context, "foreign"),
  ).toThrow(/Does Not Belong/);
  expect(() =>
    repository.record(input, { ...context, facilityId: "north" }, "clinic"),
  ).toThrow(/Hospital/);
  repository.record(input, context, "root");
  expect(
    theatreFor(theatreStore.read(), { ...context, actorId: "reception" }),
  ).toEqual([]);
  expect(
    theatreFor(theatreStore.read(), { ...context, facilityId: "north" }),
  ).toEqual([]);
});
it("requires an actual existing work version, preserving not-performed meaning instead of inferring performance from a booking", () => {
  let row = repository.record(input, context, "root");
  expect(() =>
    repository.activity(
      row.publicId,
      account("performance_reference"),
      0,
      context,
      "missing",
    ),
  ).toThrow();
  const actual = work(),
    selection = theatreWorkOptions(patient.publicId, context)[0]!;
  row = repository.activity(
    row.publicId,
    { ...account("performance_reference"), workKey: selection.key },
    0,
    context,
    "link",
  );
  expect(row.events[0]?.workSnapshot?.workId).toBe(actual.publicId);
  expect(row.events[0]?.workSnapshot?.data.completion).toBe("not_performed");
  expect(theatreReview(row)).toContain(
    "Referenced Clinical Work Is Partial, Not Performed Or Uncertain",
  );
  expect(() =>
    repository.activity(
      row.publicId,
      { ...account("slot"), workKey: selection.key },
      1,
      context,
      "wrong-kind",
    ),
  ).toThrow();
});
it("retains an exact old clinical work snapshot after correction", () => {
  const actual = work();
  let row = repository.record(input, context, "root");
  row = repository.activity(
    row.publicId,
    {
      ...account("performance_reference"),
      workKey: theatreWorkOptions(patient.publicId, context)[0]!.key,
    },
    0,
    context,
    "link",
  );
  const old = structuredClone(row.events[0]?.workSnapshot);
  savePerformedWork(
    {
      ...actual.versions[0]!.data,
      correctionReason: "Clarify source nonperformance",
      actualScopeText: "Clarified nonperformance, still no procedure",
    },
    doctor,
    "correct",
    actual.publicId,
    1,
  );
  expect(
    theatreFor(theatreStore.read(), context)[0]?.events[0]?.workSnapshot,
  ).toEqual(old);
  expect(performedWorkStore.read().records[0]?.versions).toHaveLength(2);
});
it("requires exact same-case recovery acceptance and keeps paper questions independent", () => {
  let row = repository.record(input, context, "one");
  const other = repository.record(input, context, "two");
  row = repository.activity(
    row.publicId,
    account("recovery_handoff"),
    0,
    context,
    "handoff",
  );
  const handoff = row.events[0]!.publicId;
  expect(theatreReview(row)).toContain("Recovery Acceptance Not Linked");
  expect(() =>
    repository.activity(
      other.publicId,
      account("recovery_receipt", handoff),
      0,
      context,
      "foreign",
    ),
  ).toThrow(/Does Not Belong/);
  expect(() =>
    repository.activity(
      row.publicId,
      account("recovery_receipt"),
      1,
      context,
      "missing",
    ),
  ).toThrow(/Exact Recovery/);
  row = repository.activity(
    row.publicId,
    account("recovery_receipt", handoff),
    1,
    context,
    "accept",
  );
  expect(theatreReview(row)).not.toContain("Recovery Acceptance Not Linked");
  row = repository.activity(
    row.publicId,
    account("query"),
    2,
    context,
    "query",
  );
  expect(theatreReview(row)).toContain(
    "Information Request Awaiting Linked Reply",
  );
});
it("keeps schedule changes reviewable, preserves original proposal and rejects stale/replayed mutations", () => {
  const row = repository.record(input, context, "root");
  repository.activity(
    row.publicId,
    account("schedule_change"),
    0,
    context,
    "change",
  );
  const replay = repository.activity(
    row.publicId,
    account("schedule_change"),
    0,
    context,
    "change",
  );
  expect(replay.events).toHaveLength(1);
  expect(replay.scheduleContext).toBe(input.scheduleContext);
  expect(theatreReview(replay)).toContain(
    "Changed Slot Context Needs Source Review",
  );
  expect(() =>
    repository.activity(
      row.publicId,
      account("clarification"),
      0,
      context,
      "stale",
    ),
  ).toThrow(/History Changed/);
});

it("uses separate theatre source/history/action/related routes and retains old detail links", () => {
  const row = repository.record(input, context, "navigation"),
    display = {
      capabilities: displayCapabilities("administrator"),
      modules: enabledModules("hospital"),
    };
  const nav = pageRegistry.recordNavigation(
    "specialty.otAccounts",
    { work: row.publicId },
    display,
  )!;
  expect(nav.sections.map((section) => section.title)).toEqual([
    "Overview",
    "Source Accounts",
    "Record Account",
    "Related Records",
  ]);
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(row.title);
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "north" }),
  ).toBeNull();
  expect(
    pageRegistry.match(`/care/operation-theatre/${row.publicId}/detail`)?.key,
  ).toBe("specialty.otLegacy");
});
it("retains theatre history when the current patient is outside the active clinic", () => {
  const row = repository.record(input, context, "scoped"),
    history = structuredClone(theatreStore.read());
  patientStore.update((state) => ({
    ...state,
    patients: state.patients.map((patient) =>
      patient.publicId === row.patientId
        ? { ...patient, facilityIds: ["north"] }
        : patient,
    ),
  }));
  expect(theatreFor(theatreStore.read(), context)).toEqual([]);
  expect(theatreStore.read()).toEqual(history);
});
