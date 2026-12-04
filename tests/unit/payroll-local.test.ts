import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  payrollRepository as repository,
  payrollStore,
  payrollFor,
  payrollEngagement,
} from "../../apps/care/web/src/features/people/payroll-repository";
import {
  engagementRepository,
  engagementStore,
} from "../../apps/care/web/src/features/people/engagement-repository";
import { workforceAttendanceStore } from "../../apps/care/web/src/features/people/attendance-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
import {
  payrollReview,
  type PayrollInput,
  type PayrollAccountInput,
} from "../../packages/contracts/care/src/payroll-view";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const source = {
  sourceName: "External payroll source",
  sourceTimingText: "Source pay period, exact source event time unknown",
  evidence: "Fictional payroll evidence; no actual payee account",
};
const engagement = {
  personId: "SVR-PER-00000002",
  personRevision: 1,
  facilityIds: ["north", "hospital"],
  relationship: "Direct Engagement As Supplied",
  engagingParty: "Savera Health",
  designation: "Source Staff Designation",
  periodContext: "Applicable source period not independently verified",
  sourceEvidence: "Fictional engagement evidence",
};
const initial = structuredClone(payrollStore.read()),
  engagements = structuredClone(engagementStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  payrollStore.write(structuredClone(initial));
  engagementStore.write(structuredClone(engagements));
});
afterEach(() => vi.unstubAllGlobals());
function prepare() {
  const root = engagementRepository.save(engagement, context, "engagement");
  const input: PayrollInput = {
    ...source,
    engagementId: root.publicId,
    engagementVersion: 1,
    title: "Source Payroll Input",
    periodContext: "Source December period, cutoff uncertain",
    inputContext:
      "Proposed terms and attendance context only; no payable-day or tax computation",
    scopeText: "This employer and engagement only",
  };
  return { engagement: root, input };
}
function activity(kind: PayrollAccountInput["kind"]): PayrollAccountInput {
  return {
    ...source,
    kind,
    scopeText: "Exact source account only",
    payeeContext:
      "Source employer and worker account alias, not bank coordinates",
    remainingWork: "Verify actual authority and source evidence separately",
    documentIds: [],
    ...([
      "external_result",
      "instruction",
      "worker_credit",
      "employer_debit",
      "returned",
    ].includes(kind)
      ? {
          amount: "100",
          currency: "INR",
          amountContext: "Source net/result value; no statutory calculation",
        }
      : {}),
  };
}
it("captures exact engagement inputs without changing attendance, employment or financial balances", () => {
  const { input } = prepare(),
    attendance = structuredClone(workforceAttendanceStore.read()),
    staff = structuredClone(engagementStore.read()),
    finance = structuredClone(financeStore.read());
  const root = repository.save(input, context, "root");
  expect(root.versions[0]?.engagementSnapshot).toEqual(
    payrollEngagement(input.engagementId, 1, context),
  );
  expect(root.events).toEqual([]);
  expect(workforceAttendanceStore.read()).toEqual(attendance);
  expect(engagementStore.read()).toEqual(staff);
  expect(financeStore.read()).toEqual(finance);
});
it("requires a separate payroll duty, not directory or clinical access, and preserves clinic boundaries", () => {
  const { input } = prepare(),
    root = repository.save(input, context, "root");
  expect(
    payrollFor(payrollStore.read(), { ...context, actorId: "doctor" }),
  ).toEqual([]);
  expect(() =>
    repository.activity(
      root.publicId,
      activity("input_review"),
      1,
      0,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow();
  expect(
    payrollFor(payrollStore.read(), { ...context, facilityId: "hospital" }),
  ).toEqual([]);
  expect(displayCapabilities("reception").has("care.pay.propose_input")).toBe(
    false,
  );
});
it("keeps payroll result, instruction, employer debit and actual worker credit as distinct source accounts", () => {
  const { input } = prepare(),
    root = repository.save(input, context, "root"),
    result = repository.activity(
      root.publicId,
      activity("external_result"),
      1,
      0,
      context,
      "result",
    );
  const instructed = repository.activity(
    root.publicId,
    {
      ...activity("instruction"),
      relatedActivityId: result.events[0]!.publicId,
    },
    1,
    1,
    context,
    "instruction",
  );
  const debited = repository.activity(
    root.publicId,
    {
      ...activity("employer_debit"),
      relatedActivityId: instructed.events[1]!.publicId,
    },
    1,
    2,
    context,
    "debit",
  );
  expect(payrollReview(debited, 1)).toContain(
    "Employer Debit Does Not Establish Worker Credit",
  );
  const credited = repository.activity(
    root.publicId,
    {
      ...activity("worker_credit"),
      relatedActivityId: instructed.events[1]!.publicId,
      transactionReference: "SOURCE-CREDIT-A",
      transactionIssuer: "Source bank",
    },
    1,
    3,
    context,
    "credit",
  );
  expect(payrollReview(credited, 1)).toEqual([]);
  expect(credited).not.toHaveProperty("paid");
  expect(credited.events).toHaveLength(4);
});
it("preserves unlinked or incomplete money evidence without fabricating a payroll result, payment or zero amount", () => {
  const { input } = prepare(),
    root = repository.save(input, context, "root"),
    instruction = repository.activity(
      root.publicId,
      {
        ...activity("instruction"),
        amount: undefined,
        currency: "INR",
        amountContext: "Source currency known, amount not supplied",
      },
      1,
      0,
      context,
      "instruction",
    );
  expect(instruction.events[0]?.amount).toBeUndefined();
  expect(payrollReview(instruction, 1)).toContain(
    "Instruction Has No Linked External Payroll Result",
  );
  const credit = repository.activity(
    root.publicId,
    activity("worker_credit"),
    1,
    1,
    context,
    "credit",
  );
  expect(payrollReview(credit, 1)).toContain(
    "Money Evidence Has No Linked Payment Instruction",
  );
});
it("flags unlike amounts, credit-versus-return conflict and multiple credits without netting or summing them", () => {
  const { input } = prepare(),
    root = repository.save(input, context, "root"),
    instruction = repository.activity(
      root.publicId,
      activity("instruction"),
      1,
      0,
      context,
      "instruction",
    ),
    id = instruction.events[0]!.publicId;
  let row = repository.activity(
    root.publicId,
    { ...activity("worker_credit"), relatedActivityId: id, amount: "50" },
    1,
    1,
    context,
    "partial",
  );
  expect(payrollReview(row, 1)).toContain(
    "Source Amount Or Currency Needs Review",
  );
  row = repository.activity(
    root.publicId,
    { ...activity("returned"), relatedActivityId: id },
    1,
    2,
    context,
    "returned",
  );
  expect(payrollReview(row, 1)).toContain(
    "Credit And Returned-Payment Accounts Need Review",
  );
  row = repository.activity(
    root.publicId,
    { ...activity("worker_credit"), relatedActivityId: id, amount: "50" },
    1,
    3,
    context,
    "second-credit",
  );
  expect(payrollReview(row, 1)).toContain(
    "Multiple Worker Credit Accounts Need Portion Or Duplicate Review",
  );
});
it("keeps earlier approvals/results while accepting late credit evidence only against its exact older input version", () => {
  const { input } = prepare(),
    root = repository.save(input, context, "root"),
    approved = repository.activity(
      root.publicId,
      activity("input_approval"),
      1,
      0,
      context,
      "approval",
    );
  const instruction = repository.activity(
      root.publicId,
      activity("instruction"),
      1,
      1,
      context,
      "instruction",
    ),
    old = structuredClone(instruction.versions[0]);
  const revised = repository.save(
    {
      ...input,
      changeReason: "Source input correction; no automatic payment change",
    },
    context,
    "revision",
    { id: root.publicId, expectedVersion: 1 },
  );
  expect(revised.versions[0]).toEqual(old);
  expect(revised.events[0]).toEqual(approved.events[0]);
  expect(revised.events.filter((e) => e.inputVersion === 2)).toEqual([]);
  const late = repository.activity(
    root.publicId,
    {
      ...activity("worker_credit"),
      relatedActivityId: instruction.events[1]!.publicId,
    },
    1,
    2,
    context,
    "late",
  );
  expect(late.events[2]?.inputVersion).toBe(1);
  expect(() =>
    repository.activity(
      root.publicId,
      activity("input_approval"),
      1,
      3,
      context,
      "old-approval",
    ),
  ).toThrow("Latest Input Version");
  expect(() =>
    repository.activity(
      root.publicId,
      {
        ...activity("worker_credit"),
        relatedActivityId: instruction.events[1]!.publicId,
      },
      2,
      3,
      context,
      "wrong-version",
    ),
  ).toThrow("Input Version");
});
it("retains historical engagement versions and validates source pairs, file limits and wrong-kind references", () => {
  const { input, engagement: eng } = prepare();
  engagementRepository.save(
    { ...engagement, facilityIds: ["north"] },
    context,
    "eng-revise",
    {
      id: eng.publicId,
      expectedVersion: 1,
      reason: "Hospital assignment context removed",
    },
  );
  const root = repository.save(input, context, "historical");
  expect(root.versions[0]?.engagementSnapshot.facilityIds).toEqual([
    "north",
    "hospital",
  ]);
  expect(() =>
    repository.save(
      { ...input, engagementVersion: 99 },
      context,
      "unavailable",
    ),
  ).toThrow("Exact Engagement");
  expect(() =>
    repository.save({ ...input, sourceReference: "RUN-A" }, context, "issuer"),
  ).toThrow("Reference And Issuer Together");
  const review = repository.activity(
    root.publicId,
    activity("input_review"),
    1,
    0,
    context,
    "review",
  );
  expect(() =>
    repository.activity(
      root.publicId,
      {
        ...activity("worker_credit"),
        relatedActivityId: review.events[0]!.publicId,
      },
      1,
      1,
      context,
      "kind",
    ),
  ).toThrow("Exact Payroll Result Or Instruction");
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("worker_credit"), transactionReference: "CREDIT" },
      1,
      1,
      context,
      "tx-issuer",
    ),
  ).toThrow("Transaction Reference And Issuer Together");
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("input_review"), documentIds: ["bankfile"] },
      1,
      1,
      context,
      "file",
    ),
  ).toThrow("Bank Instruction Upload");
});
it("guards explained revisions, same engagement, replay identity and stale source history", () => {
  const { input } = prepare(),
    root = repository.save(input, context, "root");
  expect(repository.save(input, context, "root").publicId).toBe(root.publicId);
  expect(() =>
    repository.save({ ...input, title: "Changed" }, context, "root"),
  ).toThrow("Different Changes");
  expect(() =>
    repository.save(input, context, "reason", {
      id: root.publicId,
      expectedVersion: 1,
    }),
  ).toThrow("Explain");
  const recorded = repository.activity(
    root.publicId,
    activity("input_review"),
    1,
    0,
    context,
    "review",
  );
  expect(
    repository.activity(
      root.publicId,
      activity("input_review"),
      1,
      0,
      context,
      "review",
    ).events,
  ).toEqual(recorded.events);
  expect(() =>
    repository.activity(
      root.publicId,
      activity("input_approval"),
      1,
      0,
      context,
      "stale",
    ),
  ).toThrow("History Changed");
});

it("retains exact payroll titles and restricted source context across later inputs", () => {
  const { input } = prepare();
  const first = repository.save(input, context, "first");
  repository.save(
    {
      ...input,
      title: "Revised Payroll Inputs",
      changeReason: "Clarified input source",
    },
    context,
    "later",
    { id: first.publicId, expectedVersion: 1 },
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "people.payrollVersionAccounts",
    { payroll: first.publicId, version: "1" },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    "Source Payroll Input · Input 1",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  engagementStore.write({ ...engagementStore.read(), rows: [] });
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    "Source Payroll Input · Input 1",
  );
  expect(payrollStore.read().rows[0]?.versions[0]).toEqual(first.versions[0]);
  expect(recordContextSources.payroll_version).toEqual([payrollStore]);
  const invalid = pageRegistry.recordNavigation(
    "people.payrollVersion",
    { payroll: first.publicId, version: "01" },
    display,
  )!;
  expect(resolveWorkspaceRecord(invalid, context)).toBeNull();
});
