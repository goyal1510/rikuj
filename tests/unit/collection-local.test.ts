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
  collectionStore,
  collectionsFor,
  collectionRepository,
  collectionContext,
  collectionReview,
} from "../../apps/care/web/src/features/finance/collection-repository";
import { collectionEvidenceSchema } from "../../packages/contracts/care/src/collection-view";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
import { billDraftStore } from "../../apps/care/web/src/features/finance/bill-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const stores = [
  collectionStore,
  financeStore,
  billDraftStore,
  patientStore,
] as const;
const initial = stores.map((store) => structuredClone(store.read()));
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  stores.forEach((store, index) =>
    store.write(structuredClone(initial[index]) as never),
  );
});
afterEach(() => vi.unstubAllGlobals());
const input = {
  patientId: "SVR-PAT-00000001",
  patientAssociationContext: "Supplied Report Names This Local Patient",
  payerContext: "Patient Relative As Reported",
  recipientContext: "Clinic Counter",
  reportedAmount: "5000",
  currency: "INR",
  purposeText: "Advance For Planned Care",
  modeText: "Source Card Payment",
  sourceName: "Payment Advice",
  sourceTimingText: "Source Morning",
  evidence: "Reported Advice Copy",
  transactionReference: "TX-A",
  referenceIssuer: "Source Provider",
};
const fact = {
  outcome: "received" as const,
  amount: "5000",
  currency: "INR",
  recipientContext: "Clinic Settlement Account",
  sourceName: "Source Settlement Statement",
  sourceTimingText: "Source Later Receipt",
  evidence: "Confirmed Receipt Entry A",
  reconciliationContext:
    "Source Establishes Receipt; No Bill Allocation Supplied",
};
it("keeps reported payment separate from confirmation and does not settle a bill or alter existing finance", () => {
  const beforeMoney = financeStore.read(),
    beforeBills = billDraftStore.read();
  const row = collectionRepository.record(input, context, "report");
  expect(row.events).toEqual([]);
  expect(collectionReview(row)).toContain("Receipt Of Money Not Confirmed");
  expect(collectionRepository.record(input, context, "report")).toEqual(row);
  const confirmed = collectionRepository.evidence(
    row.publicId,
    0,
    fact,
    context,
    "confirm",
  );
  expect(confirmed.reportedAmount).toBe("5000");
  expect(confirmed.events[0]!.amount).toBe("5000");
  expect(collectionReview(confirmed)).toEqual([]);
  expect(financeStore.read()).toEqual(beforeMoney);
  expect(billDraftStore.read()).toEqual(beforeBills);
});
it("appends differing receipt and later reversal evidence without rewriting or summing the reported amount", () => {
  const row = collectionRepository.record(input, context, "report");
  const received = collectionRepository.evidence(
    row.publicId,
    0,
    {
      ...fact,
      amount: "4500",
      reconciliationContext: "Only 4500 Evidenced; Difference Open",
    },
    context,
    "confirm",
  );
  expect(collectionReview(received)).toContain(
    "Evidenced Amount Or Currency Differs From The Original Report",
  );
  const event = received.events[0]!;
  const reversal = {
    outcome: "reversal_reported" as const,
    recipientContext: "Source Account Requires Reconciliation",
    sourceName: "Later Reversal Advice",
    sourceTimingText: "Later Source Date",
    evidence: "Source Reversal Advice A",
    reconciliationContext: "Exact Reversed Amount Not Yet Established",
  };
  const revised = collectionRepository.evidence(
    row.publicId,
    1,
    reversal,
    context,
    "reversal",
  );
  expect(revised.events[0]).toEqual(event);
  expect(revised.events[1]!.amount).toBeUndefined();
  expect(revised.reportedAmount).toBe("5000");
  expect(collectionContext(revised)).toBe("Reversal Reported");
  expect(
    collectionRepository.evidence(
      row.publicId,
      1,
      reversal,
      context,
      "reversal",
    ),
  ).toEqual(revised);
  expect(() =>
    collectionRepository.evidence(row.publicId, 1, fact, context, "stale"),
  ).toThrow(/Changed/);
});
it("retains unmatched collections without inventing a patient and prevents cross-site local patient associations", () => {
  const unmatched = collectionRepository.record(
    {
      ...input,
      patientId: undefined,
      patientAssociationContext:
        "Outside Advice Has No Established Local Patient Association",
    },
    context,
    "unmatched",
  );
  expect(unmatched.patientId).toBeUndefined();
  expect(collectionReview(unmatched)).toContain(
    "Patient Association Unmatched",
  );
  expect(() =>
    collectionRepository.record(
      input,
      { ...context, facilityId: "hospital" },
      "other-site",
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    collectionRepository.record(
      { ...input, patientId: "missing" },
      context,
      "wrong-patient",
    ),
  ).toThrow(/Not Available/);
});
it("preserves issuer-scoped duplicate reference warnings and requires actual received amount/currency/evidence", () => {
  expect(() =>
    collectionRepository.record(
      { ...input, referenceIssuer: undefined },
      context,
      "missing-issuer",
    ),
  ).toThrow();
  const first = collectionRepository.record(input, context, "first");
  collectionRepository.record(
    { ...input, purposeText: "Second Supplied Advice For Review" },
    context,
    "second",
  );
  expect(collectionReview(first)).toContain(
    "Another Collection Report Uses This Issuer And Transaction Reference",
  );
  expect(
    collectionEvidenceSchema.safeParse({
      ...fact,
      amount: undefined,
      currency: undefined,
    }).success,
  ).toBe(false);
  expect(
    collectionEvidenceSchema.safeParse({ ...fact, evidence: "" }).success,
  ).toBe(false);
  expect(
    collectionEvidenceSchema.safeParse({
      ...fact,
      outcome: "uncertain",
      amount: undefined,
      currency: undefined,
    }).success,
  ).toBe(true);
  expect(() =>
    collectionRepository.record(
      { ...input, reportedAmount: "6000" },
      context,
      "first",
    ),
  ).toThrow(/Different Collection Details/);
});

it("retains scoped patient or genuinely unmatched collection context and inherited evidence capture", () => {
  const row = collectionRepository.record(input, context, "context");
  const before = structuredClone(collectionStore.read());
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "finance.collectionHistory",
    { collection: row.publicId },
    display,
  )!;
  expect(nav.family).toBe("collection_source");
  expect(nav.sections.map((s) => s.key)).toEqual([
    "finance.collection",
    "finance.collectionOriginal",
    "finance.collectionHistory",
    "finance.collectionRefunds",
  ]);
  expect(resolveWorkspaceRecord(nav, context)).not.toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  patientStore.write({ ...patientStore.read(), patients: [] });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  expect(collectionStore.read()).toEqual(before);
  const unmatched = collectionRepository.record(
    { ...input, patientId: undefined, purposeText: "Unmatched Source Advance" },
    context,
    "unmatched",
  );
  const sourceNav = pageRegistry.recordNavigation(
    "finance.collectionEvidence",
    { collection: unmatched.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(sourceNav, context)?.name).toBe(
    "Unmatched Source Advance",
  );
  expect(sourceNav.sections.find((s) => s.active)?.key).toBe(
    "finance.collectionHistory",
  );
  expect(recordContextSources.collection_source).toEqual([
    collectionStore,
    patientStore,
  ]);
});
it("keeps receipt capture out of read-only collection navigation", () => {
  const read = {
    capabilities: new Set([
      "care.finance.collections.detail",
      "care.finance.collections.search",
    ]),
    modules: enabledModules(context.facilityId),
  };
  expect(
    pageRegistry.recordNavigation(
      "finance.collectionHistory",
      { collection: "COL-1" },
      read,
    )?.family,
  ).toBe("collection_source");
  expect(
    pageRegistry.recordNavigation(
      "finance.collectionEvidence",
      { collection: "COL-1" },
      read,
    ),
  ).toBeUndefined();
});

it("keeps allocation queues/counts and direct collections on the same patient scope without discarding source history", () => {
  const linked = collectionRepository.record(
    input,
    context,
    "allocation-linked",
  );
  const unmatched = collectionRepository.record(
    { ...input, patientId: undefined, purposeText: "Unmatched Source Advice" },
    context,
    "allocation-unmatched",
  );
  const state = structuredClone(collectionStore.read());
  const patients = patientStore.read().patients;
  expect(
    collectionsFor(state, patients, context).map((row) => row.publicId),
  ).toEqual([linked.publicId, unmatched.publicId]);
  const moved = patients.map((patient) =>
    patient.publicId === linked.patientId
      ? { ...patient, facilityIds: ["hospital"] }
      : patient,
  );
  expect(
    collectionsFor(state, moved, context).map((row) => row.publicId),
  ).toEqual([unmatched.publicId]);
  expect(
    collectionsFor(state, patients, { ...context, facilityId: "hospital" }),
  ).toEqual([]);
  expect(collectionStore.read()).toEqual(state);
});
