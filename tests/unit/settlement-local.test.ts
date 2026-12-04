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
  settlementStore,
  settlementRepository,
  settlementReviewNotes,
} from "../../apps/care/web/src/features/finance/settlement-repository";
import {
  collectionStore,
  collectionRepository,
} from "../../apps/care/web/src/features/finance/collection-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
import { stockStore } from "../../apps/care/web/src/features/stock/local-repository";
import { settlementComparison } from "../../packages/contracts/care/src/settlement-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const stores = [
  settlementStore,
  collectionStore,
  financeStore,
  stockStore,
] as const;
const initial = stores.map((store) => structuredClone(store.read()));
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  stores.forEach((store, i) =>
    store.write(structuredClone(initial[i]) as never),
  );
});
afterEach(() => vi.unstubAllGlobals());
const source = {
  sourceName: "Supplied Provider Statement",
  sourceTimingText: "Source Day A",
  evidence: "Fictional Statement A",
};
const input = {
  ...source,
  sourceBatchReference: "BATCH-A",
  referenceIssuer: "Payment Provider",
  providerContext: "Card Provider As Supplied",
  accountContext: "Savera North Account A As Reported",
  periodContext: "Source Day A, Completeness Unverified",
  currency: "INR",
  grossAmount: "5000",
  feeAmount: "20",
  netAmount: "4980",
  amountContext:
    "Source Gross, Fee And Net As Supplied; Not New Patient Collections",
  collectionIds: [] as string[],
  associationBasis: "Source References This Collection; Other Items Unverified",
};
const bank = {
  ...source,
  kind: "bank_credit" as const,
  scopeText: "Statement Reports A Credit To Account A",
  amount: "4980",
  currency: "INR",
  amountContext: "Reported Bank Credit, Not A Second Patient Receipt",
  recipientContext: "Savera North Account A",
  documentIds: [],
};
const review = {
  ...source,
  conclusion: "linked_for_review" as const,
  basisText:
    "References, Currency, Account, Period And Amount Compared; Actual Source Authority Pending",
  openWork: "Bank Source And Purpose Remain For Independent Review",
};
function collection() {
  const row = collectionRepository.record(
    {
      ...source,
      patientAssociationContext: "No Patient Identified",
      payerContext: "Payer As Reported",
      recipientContext: "North Counter",
      reportedAmount: "5000",
      currency: "INR",
      purposeText: "Reported Advance",
      modeText: "Card",
    },
    context,
    "collection",
  );
  return collectionRepository.evidence(
    row.publicId,
    0,
    {
      ...source,
      outcome: "received",
      amount: "5000",
      currency: "INR",
      recipientContext: "Savera North Counter As Reported",
      reconciliationContext:
        "Receipt Evidence Only; Allocation Not Established",
    },
    context,
    "receipt",
  );
}
it("compares gross, fees and bank net without duplicating patient receipts or closing reconciliation", () => {
  const receipt = collection(),
    before = stores.slice(1).map((store) => structuredClone(store.read()));
  const row = settlementRepository.record(
    { ...input, collectionIds: [receipt.publicId, receipt.publicId] },
    context,
    "batch",
  );
  const credited = settlementRepository.evidence(
    row.publicId,
    0,
    bank,
    context,
    "bank",
  );
  expect(credited.collectionSnapshots).toHaveLength(1);
  expect(settlementComparison(credited)).toMatchObject({
    grossLessFees: "4980",
    netDifference: "0",
    linkedReceiptTotal: "5000",
  });
  expect(credited.reviews).toEqual([]);
  expect(settlementReviewNotes(credited)).toContain(
    "No Comparison Review Recorded",
  );
  stores
    .slice(1)
    .forEach((store, i) => expect(store.read()).toEqual(before[i]));
});
it("keeps mismatches and missing amounts explicit rather than inventing fees or zero", () => {
  const row = settlementRepository.record(
    { ...input, feeAmount: undefined },
    context,
    "batch",
  );
  expect(settlementComparison(row).grossLessFees).toBeUndefined();
  expect(settlementComparison(row).netDifference).toBeUndefined();
  const other = settlementRepository.record(
    { ...input, sourceBatchReference: "BATCH-B", netAmount: "4970" },
    context,
    "other",
  );
  const credit = settlementRepository.evidence(
    other.publicId,
    0,
    bank,
    context,
    "bank",
  );
  expect(settlementComparison(credit)).toMatchObject({
    grossLessFees: "4980",
    netDifference: "10",
  });
  expect(settlementComparison(credit).notes).toContain(
    "Supplied Gross Fees And Net Differ",
  );
});
it("retains review evidence versions and requires another review after later bank evidence", () => {
  const row = settlementRepository.record(input, context, "batch"),
    credited = settlementRepository.evidence(
      row.publicId,
      0,
      bank,
      context,
      "bank",
    ),
    reviewed = settlementRepository.review(
      row.publicId,
      1,
      0,
      review,
      context,
      "review",
    );
  expect(reviewed.reviews[0]?.basedOnEventIds).toEqual([
    credited.events[0]!.publicId,
  ]);
  const reversed = settlementRepository.evidence(
    row.publicId,
    1,
    {
      ...bank,
      kind: "bank_reversal",
      scopeText: "Later Statement Reports Reversal",
    },
    context,
    "reversal",
  );
  expect(settlementReviewNotes(reversed)).toContain(
    "Newer Evidence Requires Another Review",
  );
  expect(settlementComparison(reversed).netDifference).toBeUndefined();
  expect(settlementComparison(reversed).notes).toContain(
    "Later Source Reports A Bank Reversal",
  );
  expect(reversed.reviews[0]).toEqual(reviewed.reviews[0]);
});
it("preserves original collection snapshot and never claims review of an undisplayed later receipt source", () => {
  const receipt = collection(),
    row = settlementRepository.record(
      { ...input, collectionIds: [receipt.publicId] },
      context,
      "batch",
    );
  collectionRepository.evidence(
    receipt.publicId,
    1,
    {
      ...source,
      outcome: "uncertain",
      recipientContext: "Receiving Context Requires Clarification",
      reconciliationContext: "Later Source Questions The Earlier Receipt",
      evidence: "Later Receipt Source Uncertain",
    },
    context,
    "later",
  );
  const reviewed = settlementRepository.review(
    row.publicId,
    0,
    0,
    review,
    context,
    "review",
  );
  expect(reviewed.reviews[0]?.collectionEvidenceIds).toEqual([
    receipt.events[0]!.publicId,
  ]);
  expect(reviewed.collectionSnapshots[0]?.receiptOutcome).toBe("received");
  expect(settlementReviewNotes(reviewed)).toContain(
    "Newer Evidence Requires Another Review",
  );
});
it("requires source, account and recipient context and prevents cross-site or fixture-duty writes", () => {
  expect(() =>
    settlementRepository.record(
      { ...input, accountContext: "" },
      context,
      "account",
    ),
  ).toThrow(/Account/);
  const row = settlementRepository.record(input, context, "batch");
  expect(() =>
    settlementRepository.evidence(
      row.publicId,
      0,
      { ...bank, recipientContext: "" },
      context,
      "recipient",
    ),
  ).toThrow(/Beneficiary/);
  expect(() =>
    settlementRepository.evidence(
      row.publicId,
      0,
      bank,
      { ...context, facilityId: "hospital" },
      "other",
    ),
  ).toThrow(/Not Found/);
  expect(() =>
    settlementRepository.record(
      input,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow(/Not Available/);
});
it("blocks stale reviews and changed retries while replaying original commands once", () => {
  const row = settlementRepository.record(input, context, "batch");
  expect(settlementRepository.record(input, context, "batch")).toEqual(row);
  const credited = settlementRepository.evidence(
    row.publicId,
    0,
    bank,
    context,
    "bank",
  );
  expect(
    settlementRepository.evidence(row.publicId, 0, bank, context, "bank"),
  ).toEqual(credited);
  expect(() =>
    settlementRepository.review(row.publicId, 0, 0, review, context, "stale"),
  ).toThrow(/Changed/);
  expect(() =>
    settlementRepository.record(
      { ...input, netAmount: "4900" },
      context,
      "batch",
    ),
  ).toThrow(/Different/);
});
it("does not compare different currencies or silently reuse a collection across batches", () => {
  const receipt = collection(),
    row = settlementRepository.record(
      { ...input, collectionIds: [receipt.publicId] },
      context,
      "batch",
    );
  const changed = settlementRepository.evidence(
    row.publicId,
    0,
    { ...bank, currency: "USD" },
    context,
    "currency",
  );
  expect(settlementComparison(changed).netDifference).toBeUndefined();
  expect(settlementComparison(changed).notes).toContain(
    "Bank Evidence Currency Differs From Batch",
  );
  settlementRepository.record(
    {
      ...input,
      sourceBatchReference: "BATCH-B",
      collectionIds: [receipt.publicId],
    },
    context,
    "other",
  );
  expect(settlementReviewNotes(row)).toContain(
    "Another Batch Shares A Source Reference Or Collection; Review Association",
  );
});

it("keeps the settlement source context independent of collection availability and operating scope", () => {
  const row = settlementRepository.record(input, context, "record-context");
  const before = structuredClone(settlementStore.read());
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const navigation = pageRegistry.recordNavigation(
    "finance.settlementCollections",
    { settlement: row.publicId },
    display,
  )!;
  expect(navigation.family).toBe("settlement_source");
  expect(navigation.sections.map((s) => s.key)).toEqual([
    "finance.settlementDetail",
    "finance.settlementSource",
    "finance.settlementCollections",
    "finance.settlementHistory",
  ]);
  expect(resolveWorkspaceRecord(navigation, context)?.name).toBe("BATCH-A");
  expect(
    resolveWorkspaceRecord(navigation, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(navigation, {
      ...context,
      organizationId: "riverbend",
    }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(navigation, { ...context, actorId: "doctor" }),
  ).toBeNull();
  expect(recordContextSources.settlement_source).toEqual([settlementStore]);
  expect(settlementStore.read()).toEqual(before);
});
it("attaches separate bank evidence and comparison review capture to the same settlement history without extra sections", () => {
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  for (const key of [
    "finance.settlementActivity",
    "finance.settlementReview",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { settlement: "SET-1" },
      display,
    )!;
    expect(nav.family).toBe("settlement_source");
    expect(nav.ownerHref).toBe("/accounts/settlements/SET-1");
    expect(nav.sections.find((s) => s.active)?.key).toBe(
      "finance.settlementHistory",
    );
    expect(nav.sections).toHaveLength(4);
  }
});
