import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  dialysisRepository as repository,
  dialysisStore,
  dialysisFor,
  dialysisPlanOptions,
  dialysisWorkOptions,
} from "../../apps/care/web/src/features/dialysis/local-repository";
import {
  dialysisReview,
  type DialysisInput,
  type DialysisAccountInput,
} from "../../packages/contracts/care/src/dialysis-view";
import {
  planStore,
  savePlan,
} from "../../apps/care/web/src/features/clinical/plan-repository";
import {
  performedWorkStore,
  savePerformedWork,
} from "../../apps/care/web/src/features/clinical/performed-work-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import { schedulingStore } from "../../apps/care/web/src/features/scheduling/local-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  source = {
    sourceName: "Source Session Team",
    sourceTimingText: "Source session time uncertain",
    evidence: "Supplied source account only",
  };
const input: DialysisInput = {
  ...source,
  patientId: "SVR-PAT-00000001",
  title: "Source Session Review",
  courseContext:
    "Standalone session proposal; no completed-course count inferred",
  sessionContext:
    "Source session only; prescription parameters not established",
  slotContext: "Source slot request only",
  teamContext: "Source team authority not verified",
  pendingContext: "Clarify source evidence",
};
const initial = structuredClone(dialysisStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  dialysisStore.write(structuredClone(initial));
  planStore.write({ version: 1, next: 1, plans: [], receipts: {} });
  performedWorkStore.write({ version: 1, next: 1, records: [], receipts: {} });
});
afterEach(() => vi.unstubAllGlobals());
const account = (
  kind: DialysisAccountInput["kind"],
  relatedActivityId?: string,
): DialysisAccountInput => ({
  ...source,
  kind,
  relatedActivityId,
  scopeText: "Exact source event scope",
  responsibleContext:
    "Source clinician/nurse/technician roles not interchangeable",
  remainingWork: "Remaining source work",
  documentIds: [],
});
it("allows outpatient coordination without an admission, appointment, completed session or payment", () => {
  const before = [
    structuredClone(hospitalStore.read()),
    structuredClone(schedulingStore.read()),
    structuredClone(financeStore.read()),
  ];
  const row = repository.record(input, context, "root");
  expect(row.patientId).toBe(input.patientId);
  expect(row.events).toEqual([]);
  expect([
    hospitalStore.read(),
    schedulingStore.read(),
    financeStore.read(),
  ]).toEqual(before);
});
it("retains interrupted and ended source durations separately without summing or billing a full session", () => {
  let row = repository.record(input, context, "root");
  row = repository.activity(
    row.publicId,
    account("session_start"),
    0,
    context,
    "start",
  );
  expect(dialysisReview(row)).toContain("Source Session End Not Recorded");
  row = repository.activity(
    row.publicId,
    {
      ...account("interruption"),
      durationQuantity: "30",
      durationUnitText: "Source Minutes",
      durationContext: "Reported duration up to this interruption only",
    },
    1,
    context,
    "interrupt",
  );
  const interruption = row.events[1]!.publicId;
  expect(dialysisReview(row)).toContain("Interruption Follow-Up Not Linked");
  row = repository.activity(
    row.publicId,
    {
      ...account("session_end", interruption),
      durationQuantity: "35",
      durationUnitText: "Source Minutes",
      durationContext:
        "Separate source end statement; not another 35 minutes or a full session",
    },
    2,
    context,
    "end",
  );
  expect(dialysisReview(row)).not.toContain(
    "Interruption Follow-Up Not Linked",
  );
  expect(dialysisReview(row)).toContain(
    "Existing Clinical Work Not Referenced",
  );
  expect(row.events[1]?.durationQuantity).toBe("30");
  expect(row.events[2]?.durationQuantity).toBe("35");
});
it("preserves zero and unknown-duration units, while rejecting negative or unrelated duration fields", () => {
  let row = repository.record(input, context, "root");
  row = repository.activity(
    row.publicId,
    {
      ...account("session_end"),
      durationQuantity: "0",
      durationContext:
        "Source explicitly reports zero; duration unit not supplied",
    },
    0,
    context,
    "zero",
  );
  expect(row.events[0]?.durationQuantity).toBe("0");
  expect(dialysisReview(row)).toContain(
    "Source Duration Value Or Unit Missing",
  );
  expect(dialysisReview(row)).toContain("Source Session Start Not Recorded");
  expect(() =>
    repository.activity(
      row.publicId,
      {
        ...account("session_end"),
        durationQuantity: "-1",
        durationContext: "Invalid",
      },
      1,
      context,
      "negative",
    ),
  ).toThrow();
  expect(() =>
    repository.activity(
      row.publicId,
      {
        ...account("slot"),
        durationQuantity: "1",
        durationContext: "Not an actual duration account",
      },
      1,
      context,
      "wrong-kind",
    ),
  ).toThrow();
});
it("requires exact interruption/resumption and follow-up acceptance within the same session", () => {
  let row = repository.record(input, context, "one");
  const other = repository.record(input, context, "two");
  row = repository.activity(
    row.publicId,
    account("interruption"),
    0,
    context,
    "interrupt",
  );
  expect(() =>
    repository.activity(row.publicId, account("resume"), 1, context, "missing"),
  ).toThrow(/Exact Interruption/);
  expect(() =>
    repository.activity(
      other.publicId,
      account("resume", row.events[0]!.publicId),
      0,
      context,
      "foreign",
    ),
  ).toThrow(/Does Not Belong/);
  row = repository.activity(
    row.publicId,
    account("resume", row.events[0]!.publicId),
    1,
    context,
    "resume",
  );
  expect(dialysisReview(row)).not.toContain(
    "Interruption Follow-Up Not Linked",
  );
  row = repository.activity(
    row.publicId,
    account("handoff"),
    2,
    context,
    "handoff",
  );
  expect(dialysisReview(row)).toContain("Follow-Up Acceptance Not Linked");
  row = repository.activity(
    row.publicId,
    account("receipt", row.events[2]!.publicId),
    3,
    context,
    "receipt",
  );
  expect(dialysisReview(row)).not.toContain("Follow-Up Acceptance Not Linked");
});
it("reuses exact historical plan and work selections without replacing their source ownership or nonperformance meaning", () => {
  const doctor = { ...context, actorId: "doctor" };
  const plan = savePlan(
    {
      patientId: input.patientId,
      title: "Source Session Proposal",
      items: [{ name: "Source Proposed Session" }],
    },
    doctor,
    "plan",
  );
  let row = repository.record(
    {
      ...input,
      planItemKey: dialysisPlanOptions(input.patientId, context)[0]!.key,
    },
    context,
    "root",
  );
  const work = savePerformedWork(
    {
      patientId: input.patientId,
      name: "Source Session Not Performed",
      completion: "not_performed",
      performerBasis: "not_recorded",
      actualScopeText: "Proposed session did not occur",
      timingSourceText: "Source timing unknown",
      sourceContext: "Supplied source account",
      documentIds: [],
      planLinks: [],
    },
    doctor,
    "work",
  );
  row = repository.activity(
    row.publicId,
    {
      ...account("work_reference"),
      workKey: dialysisWorkOptions(input.patientId, context)[0]!.key,
    },
    0,
    context,
    "link",
  );
  expect(row.planSnapshot?.planId).toBe(plan.publicId);
  expect(row.events[0]?.workSnapshot?.workId).toBe(work.publicId);
  expect(dialysisReview(row)).toContain(
    "Referenced Work Is Partial, Not Performed Or Uncertain",
  );
  expect(dialysisPlanOptions("missing", context)).toEqual([]);
  expect(() =>
    repository.record(
      { ...input, planItemKey: "foreign" },
      context,
      "wrong-plan",
    ),
  ).toThrow(/Does Not Belong/);
});
it("rejects foreign work and missing source relationships without guessing a match", () => {
  const row = repository.record(input, context, "root");
  expect(() =>
    repository.activity(
      row.publicId,
      account("work_reference"),
      0,
      context,
      "missing",
    ),
  ).toThrow();
  expect(() =>
    repository.activity(
      row.publicId,
      { ...account("work_reference"), workKey: "foreign" },
      0,
      context,
      "foreign",
    ),
  ).toThrow(/Does Not Belong/);
  expect(() =>
    repository.record({ ...input, patientId: "missing" }, context, "patient"),
  ).toThrow(/Not Found/);
});
it("preserves site/duty scope and exact retry/stale history", () => {
  const row = repository.record(input, context, "root");
  expect(
    dialysisFor(dialysisStore.read(), { ...context, actorId: "reception" }),
  ).toEqual([]);
  expect(
    dialysisFor(dialysisStore.read(), { ...context, facilityId: "hospital" }),
  ).toEqual([]);
  repository.activity(row.publicId, account("slot"), 0, context, "slot");
  expect(
    repository.activity(row.publicId, account("slot"), 0, context, "slot")
      .events,
  ).toHaveLength(1);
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

it("keeps dialysis context/history/action/related routes separate and retains legacy URLs", () => {
  const row = repository.record(input, context, "navigation"),
    display = {
      capabilities: displayCapabilities(context.actorId),
      modules: enabledModules(context.facilityId),
    };
  const nav = pageRegistry.recordNavigation(
    "specialty.dialysisAccounts",
    { session: row.publicId },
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
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(pageRegistry.match(`/care/dialysis/${row.publicId}/detail`)?.key).toBe(
    "specialty.dialysisLegacy",
  );
  expect(dialysisStore.read().rows[0]!.events).toEqual([]);
});
