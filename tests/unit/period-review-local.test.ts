import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import {
  periodReviewRepository as repository,
  periodReviewStore,
  periodReviewsFor,
  periodSources,
} from "../../apps/care/web/src/features/finance/period-repository";
import {
  settlementRepository,
  settlementStore,
} from "../../apps/care/web/src/features/finance/settlement-repository";
import { collectionStore } from "../../apps/care/web/src/features/finance/collection-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
import {
  periodPositionComparison,
  type PeriodReviewInput,
  type PeriodAccountInput,
} from "../../packages/contracts/care/src/period-review-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const source = {
  sourceName: "Source finance statement",
  sourceTimingText: "Source period statement; exact review time uncertain",
  evidence: "Fictional supplied statement",
};
const initial = structuredClone(periodReviewStore.read()),
  settlements = structuredClone(settlementStore.read());
const input: PeriodReviewInput = {
  ...source,
  title: "North source position review",
  entityAccountContext: "North collection account A only",
  periodContext: "Supplied source day A; completeness unverified",
  currency: "INR",
  openingPosition: "1000",
  netMovement: "-200",
  closingPosition: "800",
  positionBasis:
    "Source positive means funds held; one same-scope signed net movement, not charges plus payments",
  unresolvedContext:
    "Nonzero source funds remain; no implication all patient balances are paid",
  settlementIds: [],
  expectedSourceStamp: "[]",
};
const account = (kind: PeriodAccountInput["kind"]): PeriodAccountInput => ({
  ...source,
  kind,
  scopeText: "Review of this exact supplied source snapshot",
  responsibleContext: "Source finance review function",
  remainingWork: "Unmatched item remains under source investigation",
  authorityContext: "Source-reported decision only; no posting or ledger lock",
  documentIds: [],
});
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  periodReviewStore.write(structuredClone(initial));
  settlementStore.write(structuredClone(settlements));
});
afterEach(() => vi.unstubAllGlobals());
it("compares exact signed positions without requiring zero closing balance or inferring a closed ledger", () => {
  const root = repository.record(input, context, "root"),
    latest = root.versions[0]!;
  expect(root.publicId).toMatch(/^SVR-FPR-/);
  expect(periodPositionComparison(latest)).toEqual({
    kind: "comparable",
    expectedClosing: "800",
    difference: "0",
  });
  const collections = structuredClone(collectionStore.read()),
    finance = structuredClone(financeStore.read());
  const reviewed = repository.activity(
    root.publicId,
    account("source_close"),
    1,
    0,
    context,
    "source-close",
  );
  expect(reviewed.events[0]?.kind).toBe("source_close");
  expect(reviewed).not.toHaveProperty("closed");
  expect(collectionStore.read()).toEqual(collections);
  expect(financeStore.read()).toEqual(finance);
});
it("retains negative and incomplete source positions without converting missing values into zero", () => {
  const root = repository.record(
    {
      ...input,
      openingPosition: "-100",
      netMovement: "20",
      closingPosition: "-80",
    },
    context,
    "negative",
  );
  expect(periodPositionComparison(root.versions[0]!)).toEqual({
    kind: "comparable",
    expectedClosing: "-80",
    difference: "0",
  });
  expect(
    periodPositionComparison({
      openingPosition: undefined,
      netMovement: "0",
      closingPosition: "0",
    }),
  ).toEqual({ kind: "unknown" });
  expect(
    periodPositionComparison({
      openingPosition: "999999999999999999",
      netMovement: "1",
      closingPosition: "0",
    }),
  ).toEqual({ kind: "precision" });
});
it("preserves a source difference rather than manufacturing a balancing receipt", () => {
  const before = structuredClone(collectionStore.read()),
    root = repository.record(
      { ...input, closingPosition: "900" },
      context,
      "difference",
    );
  expect(periodPositionComparison(root.versions[0]!)).toEqual({
    kind: "comparable",
    expectedClosing: "800",
    difference: "100",
  });
  repository.activity(
    root.publicId,
    account("difference"),
    1,
    0,
    context,
    "follow-up",
  );
  expect(collectionStore.read()).toEqual(before);
});
it("versions snapshots without inheriting prior review or close and binds stale editors to the version opened", () => {
  const root = repository.record(input, context, "root"),
    closed = repository.activity(
      root.publicId,
      account("source_close"),
      1,
      0,
      context,
      "close",
    ),
    prior = structuredClone(closed.versions[0]);
  const revised = repository.record(
    {
      ...input,
      netMovement: "-100",
      closingPosition: "900",
      changeReason: "Source clarified later movement scope",
    },
    context,
    "revise",
    { id: root.publicId, expectedVersion: 1 },
  );
  expect(revised.versions[0]).toEqual(prior);
  expect(revised.events[0]?.snapshotVersion).toBe(1);
  expect(revised.events.filter((e) => e.snapshotVersion === 2)).toEqual([]);
  expect(() =>
    repository.activity(
      root.publicId,
      account("review"),
      1,
      1,
      context,
      "old-editor",
    ),
  ).toThrow("Snapshot Or History Changed");
  const reopened = repository.activity(
    root.publicId,
    account("source_reopen"),
    2,
    1,
    context,
    "reopen",
  );
  expect(reopened.events[1]?.snapshotVersion).toBe(2);
  expect(reopened.events[0]).toEqual(closed.events[0]);
});
it("requires explained, current revisions and validates date ranges and currency independence", () => {
  const root = repository.record(input, context, "root");
  expect(() =>
    repository.record(input, context, "no-reason", {
      id: root.publicId,
      expectedVersion: 1,
    }),
  ).toThrow("Explain");
  expect(() =>
    repository.record(
      { ...input, changeReason: "Explained", currency: "USD" },
      context,
      "currency",
      { id: root.publicId, expectedVersion: 1 },
    ),
  ).toThrow("One Currency");
  expect(() =>
    repository.record(
      { ...input, fromDate: "2026-12-03", throughDate: "2026-12-02" },
      context,
      "dates",
    ),
  ).toThrow("Cannot Precede");
  expect(() =>
    repository.record(
      { ...input, changeReason: "Current reason" },
      context,
      "stale",
      { id: root.publicId, expectedVersion: 0 },
    ),
  ).toThrow();
});
function settlement() {
  return settlementRepository.record(
    {
      ...source,
      sourceBatchReference: "BATCH-A",
      referenceIssuer: "Source provider",
      providerContext: "Source custodian",
      accountContext: "North account A",
      periodContext: "Source day A",
      currency: "INR",
      grossAmount: "100",
      netAmount: "100",
      amountContext: "Source provider amounts only",
      collectionIds: [],
      associationBasis: "No individual collections verified",
    },
    context,
    "settlement",
  );
}
it("retains selected settlement snapshots and blocks stale source capture without rewriting settlement history", () => {
  const sourceRow = settlement(),
    basis = periodSources([sourceRow.publicId], context),
    data = {
      ...input,
      settlementIds: [sourceRow.publicId],
      expectedSourceStamp: basis.stamp,
    };
  const root = repository.record(data, context, "root");
  expect(root.versions[0]?.settlementSnapshots[0]).toEqual(sourceRow);
  settlementRepository.review(
    sourceRow.publicId,
    0,
    0,
    {
      ...source,
      conclusion: "unresolved",
      basisText: "Source inquiry still open",
      openWork: "Source bank account confirmation pending",
    },
    context,
    "settlement-review",
  );
  expect(() => repository.record(data, context, "stale-source")).toThrow(
    "Sources Changed",
  );
  expect(root.versions[0]?.settlementSnapshots[0]?.reviews).toEqual([]);
  const refreshed = periodSources([sourceRow.publicId], context);
  const revised = repository.record(
    {
      ...data,
      expectedSourceStamp: refreshed.stamp,
      changeReason: "Explicitly refreshed source review basis",
    },
    context,
    "refresh",
    { id: root.publicId, expectedVersion: 1 },
  );
  expect(revised.versions[1]?.settlementSnapshots[0]?.reviews).toHaveLength(1);
  expect(revised.versions[0]).toEqual(root.versions[0]);
});
it("blocks wrong-site/duty, unlike currency sources, duplicates and unavailable files", () => {
  const row = settlement(),
    basis = periodSources([row.publicId], context),
    data = {
      ...input,
      settlementIds: [row.publicId],
      expectedSourceStamp: basis.stamp,
    };
  expect(() =>
    repository.record(data, { ...context, facilityId: "hospital" }, "site"),
  ).toThrow();
  expect(() =>
    repository.record(input, { ...context, actorId: "doctor" }, "duty"),
  ).toThrow();
  expect(() =>
    repository.record({ ...data, currency: "USD" }, context, "currency"),
  ).toThrow("Exact Currency");
  expect(() =>
    repository.record(
      { ...data, settlementIds: [row.publicId, row.publicId] },
      context,
      "duplicate",
    ),
  ).toThrow("Each Source Settlement Once");
  const root = repository.record(input, context, "root");
  expect(
    periodReviewsFor(periodReviewStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(() =>
    repository.activity(
      root.publicId,
      { ...account("review"), documentIds: ["file"] },
      1,
      0,
      context,
      "files",
    ),
  ).toThrow("General Period Evidence");
});
it("replays exact commands and preserves append-only close/reopen accounts with stale history protection", () => {
  const root = repository.record(input, context, "root");
  expect(repository.record(input, context, "root").publicId).toBe(
    root.publicId,
  );
  expect(() =>
    repository.record({ ...input, title: "Other" }, context, "root"),
  ).toThrow("Different Changes");
  const closed = repository.activity(
    root.publicId,
    account("source_close"),
    1,
    0,
    context,
    "close",
  );
  expect(
    repository.activity(
      root.publicId,
      account("source_close"),
      1,
      0,
      context,
      "close",
    ).events,
  ).toHaveLength(1);
  expect(() =>
    repository.activity(
      root.publicId,
      account("review"),
      1,
      0,
      context,
      "stale",
    ),
  ).toThrow("History Changed");
  const reopened = repository.activity(
    root.publicId,
    account("source_reopen"),
    1,
    1,
    context,
    "reopen",
  );
  expect(reopened.events[0]).toEqual(closed.events[0]);
  expect(reopened.events[1]?.kind).toBe("source_reopen");
});

it("owns period snapshot context without a patient and attaches revision/capture to the same record", () => {
  const row = repository.record(input, context, "context");
  const before = structuredClone(periodReviewStore.read());
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const navigation = pageRegistry.recordNavigation(
    "finance.periodAccounts",
    { period: row.publicId },
    display,
  )!;
  expect(navigation.family).toBe("period_review");
  expect(navigation.sections.map((s) => s.key)).toEqual([
    "finance.period",
    "finance.periodAccounts",
    "finance.periodHistory",
  ]);
  expect(resolveWorkspaceRecord(navigation, context)?.name).toBe(input.title);
  expect(
    resolveWorkspaceRecord(navigation, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(navigation, { ...context, actorId: "doctor" }),
  ).toBeNull();
  for (const key of [
    "finance.periodEdit",
    "finance.periodAccountNew",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { period: row.publicId },
      display,
    )!;
    expect(nav.family).toBe("period_review");
    expect(nav.ownerHref).toBe(`/accounts/periods/${row.publicId}`);
    expect(nav.sections).toHaveLength(3);
  }
  expect(recordContextSources.period_review).toEqual([periodReviewStore]);
  expect(periodReviewStore.read()).toEqual(before);
});
