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
import { patientDisplayName } from "../../packages/contracts/care/src/patient-view";
import {
  refundSourceStore,
  refundSourceRepository,
  refundSourceReview,
} from "../../apps/care/web/src/features/finance/refund-source-repository";
import {
  collectionStore,
  collectionRepository,
} from "../../apps/care/web/src/features/finance/collection-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
import { stockStore } from "../../apps/care/web/src/features/stock/local-repository";
import { sourceFinancialObservationSchema } from "../../packages/contracts/care/src/source-financial-observation-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const stores = [
  refundSourceStore,
  collectionStore,
  patientStore,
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
  sourceName: "Client Supplied Refund Request",
  sourceTimingText: "Source Morning",
  evidence: "Fictional Request R1",
};
const input = {
  ...source,
  patientId: "SVR-PAT-00000001",
  requestKind: "refund" as const,
  associationContext:
    "Reported To Concern This Patient; Collection Match Pending",
  requestedByContext: "Patient Relative As Supplied",
  recipientContext: "Requested Patient Recipient; Authority Not Established",
  reason: "Reported Excess Advance; Refund Entitlement Not Verified",
  amount: "1000",
  currency: "INR",
  amountContext: "Requested Refund, Not An Approved Or Executed Amount",
  documentIds: [] as string[],
};
const fact = {
  ...source,
  kind: "decision" as const,
  scopeText: "Supplied Decision Concerns This Requested Portion Only",
  amount: "1000",
  currency: "INR",
  amountContext: "Source Decision Amount, Not Payout",
  documentIds: [] as string[],
};
function collection() {
  return collectionRepository.record(
    {
      patientId: input.patientId,
      patientAssociationContext: "Supplied Collection Names This Patient",
      payerContext: "Relative",
      recipientContext: "Clinic Counter",
      reportedAmount: "5000",
      currency: "INR",
      purposeText: "Advance",
      modeText: "Reported Bank Transfer",
      ...source,
    },
    context,
    "collection",
  );
}
it("preserves request, supplied decision, internal credit and reported payout without moving cash, money balances or stock", () => {
  const col = collection(),
    beforeCollection = collectionStore.read(),
    beforeFinance = financeStore.read(),
    beforeStock = stockStore.read();
  const row = refundSourceRepository.record(
    { ...input, collectionId: col.publicId },
    context,
    "request",
  );
  expect(row.collectionSnapshot?.reportedAmount).toBe("5000");
  const decided = refundSourceRepository.evidence(
    row.publicId,
    0,
    fact,
    context,
    "decision",
  );
  const credited = refundSourceRepository.evidence(
    row.publicId,
    1,
    {
      ...fact,
      kind: "internal_credit",
      scopeText:
        "Source Reports Internal Account Credit Only; No External Payout",
    },
    context,
    "credit",
  );
  const paid = refundSourceRepository.evidence(
    row.publicId,
    2,
    {
      ...fact,
      kind: "payout",
      scopeText:
        "Source Reports Conversion Of The Same Credit To Payout; Not An Additional Refund",
      recipientContext: "Source Names The Patient Recipient",
      amountContext: "Reported Payout, Not Verified Bank Realisation",
    },
    context,
    "payout",
  );
  expect(decided.events[0]!.kind).toBe("decision");
  expect(credited.events[1]!.kind).toBe("internal_credit");
  expect(paid.events.map((event) => event.kind)).toEqual([
    "decision",
    "internal_credit",
    "payout",
  ]);
  expect(paid.amount).toBe("1000");
  expect(collectionStore.read()).toEqual(beforeCollection);
  expect(financeStore.read()).toEqual(beforeFinance);
  expect(stockStore.read()).toEqual(beforeStock);
});
it("captures original receipt evidence, retains it after later clarification and flags the new source for review", () => {
  const col = collection();
  const row = refundSourceRepository.record(
    { ...input, collectionId: col.publicId },
    context,
    "request",
  );
  expect(refundSourceReview(row)).toContain(
    "Original Collection Receipt Was Not Established At Capture",
  );
  collectionRepository.evidence(
    col.publicId,
    0,
    {
      ...source,
      outcome: "received",
      amount: "5000",
      currency: "INR",
      recipientContext: "Clinic Account As Supplied",
      reconciliationContext: "Source Establishes Receipt; No Refund Allocation",
    },
    context,
    "receipt",
  );
  expect(
    refundSourceStore.read().rows[0]!.collectionSnapshot?.latestSourceEvidence,
  ).toBeUndefined();
  expect(refundSourceReview(row)).toContain(
    "Later Collection Evidence Needs Review; Original Snapshot Retained",
  );
});
it("supports unmatched source requests and a known currency with unknown amount without inventing a patient or zero", () => {
  const row = refundSourceRepository.record(
    {
      ...input,
      patientId: undefined,
      amount: undefined,
      currency: "INR",
      amountContext: "Currency Stated; Requested Amount Not Supplied",
      associationContext:
        "Patient And Original Collection Not Identified In Supplied Request",
    },
    context,
    "unmatched",
  );
  expect(row.patientId).toBeUndefined();
  expect(row.amount).toBeUndefined();
  expect(row.currency).toBe("INR");
  expect(refundSourceReview(row)).toContain("Patient Association Is Unmatched");
  const parsed = sourceFinancialObservationSchema.parse({
    ...source,
    scopeText: "Source Payer Advice",
    periodContext: "Source Period Not Supplied",
    currency: "INR",
    amountContext: "Currency Known; Amount Not Supplied",
    documentIds: [],
  });
  expect(parsed.amount).toBeUndefined();
  expect(parsed.currency).toBe("INR");
  expect(() =>
    refundSourceRepository.record(
      {
        ...input,
        amount: undefined,
        currency: "INR",
        amountContext: undefined,
      },
      context,
      "meaning",
    ),
  ).toThrow(/Currency Meaning/);
});
it("enforces source scope, recipient evidence, same-patient collection linkage and stale/retry guards", () => {
  const col = collection();
  expect(() =>
    refundSourceRepository.record(
      { ...input, patientId: "SVR-PAT-00000002", collectionId: col.publicId },
      context,
      "patient",
    ),
  ).toThrow(/Same Patient/);
  const row = refundSourceRepository.record(input, context, "request");
  expect(refundSourceRepository.record(input, context, "request")).toEqual(row);
  expect(() =>
    refundSourceRepository.evidence(
      row.publicId,
      0,
      { ...fact, kind: "payout" },
      context,
      "recipient",
    ),
  ).toThrow(/Recipient/);
  const first = refundSourceRepository.evidence(
    row.publicId,
    0,
    fact,
    context,
    "decision",
  );
  expect(
    refundSourceRepository.evidence(row.publicId, 0, fact, context, "decision"),
  ).toEqual(first);
  expect(() =>
    refundSourceRepository.evidence(row.publicId, 0, fact, context, "stale"),
  ).toThrow(/Changed/);
  expect(() =>
    refundSourceRepository.evidence(
      row.publicId,
      1,
      fact,
      { ...context, facilityId: "hospital" },
      "site",
    ),
  ).toThrow(/Not Found/);
  expect(() =>
    refundSourceRepository.record(
      input,
      { ...context, actorId: "reception" },
      "actor",
    ),
  ).toThrow(/Not Available/);
});

it("requires the linked patient to remain readable and keeps source-only requests distinct", () => {
  const row = refundSourceRepository.record(input, context, "context");
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "finance.refundHistory",
    { refund: row.publicId },
    display,
  )!;
  const patient = patientStore
    .read()
    .patients.find((p) => p.publicId === row.patientId)!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    patientDisplayName(patient),
  );
  expect(nav.sections.map((s) => s.key)).toEqual([
    "finance.refund",
    "finance.refundOriginal",
    "finance.refundCollection",
    "finance.refundHistory",
  ]);
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  patientStore.write({ ...patientStore.read(), patients: [] });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  const sourceOnly = refundSourceRepository.record(
    {
      ...input,
      patientId: undefined,
      sourceReference: "REQ-A",
      referenceIssuer: "Source Desk",
    },
    context,
    "source-only",
  );
  const sourceNav = pageRegistry.recordNavigation(
    "finance.refundActivity",
    { refund: sourceOnly.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(sourceNav, context)?.name).toBe("REQ-A");
  expect(sourceNav.sections.find((s) => s.active)?.key).toBe(
    "finance.refundHistory",
  );
  expect(recordContextSources.refund_source).toEqual([
    refundSourceStore,
    patientStore,
  ]);
});
it("preserves captured collection evidence when its live account is missing without claiming a newer event", () => {
  const original = collection();
  const row = refundSourceRepository.record(
    { ...input, collectionId: original.publicId },
    context,
    "linked",
  );
  const before = structuredClone(row);
  collectionStore.write({ ...collectionStore.read(), collections: [] });
  const notes = refundSourceReview(row);
  expect(notes).toContain(
    "Original Collection Is Unavailable; Captured Evidence Retained",
  );
  expect(notes.some((n) => n.startsWith("Later Collection Evidence"))).toBe(
    false,
  );
  expect(row).toEqual(before);
});
