import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { allowedClaimSourceActivities } from "../../apps/care/web/src/config/claim-source-activity";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import {
  claimSourceStore,
  claimSourceRepository,
  claimSourceReview,
} from "../../apps/care/web/src/features/finance/claim-source-repository";
import {
  fundingCaseStore,
  fundingCaseRepository,
} from "../../apps/care/web/src/features/finance/funding-case-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
import { collectionStore } from "../../apps/care/web/src/features/finance/collection-repository";
import { billDraftStore } from "../../apps/care/web/src/features/finance/bill-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const stores = [
  claimSourceStore,
  fundingCaseStore,
  patientStore,
  financeStore,
  collectionStore,
  billDraftStore,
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
  scopeText: "Supplied Claim For Described Services Only",
  periodContext: "Source Service Dates Supplied As A Narrative",
  sourceReference: "EXT-CLAIM-A",
  referenceIssuer: "Source Insurer",
  amount: "12000",
  currency: "INR",
  amountContext: "Claimed Amount, Not Payment Or Patient Debt",
  sourceName: "Client Supplied Claim Copy",
  sourceTimingText: "Source Monday",
  evidence: "Fictional Claim Copy A",
  documentIds: [] as string[],
};
const input = {
  ...source,
  patientId: "SVR-PAT-00000001",
  claimRouteText: "Patient Reimbursement As Supplied",
  payerContext: "Supplied Insurer Desk",
  claimantContext: "Patient As Reported",
  recipientContext: "Patient Claimant; Hospital Bill Already Reported Paid",
};
const fact = {
  ...source,
  kind: "query" as const,
  sourceReference: undefined,
  referenceIssuer: undefined,
  amount: undefined,
  currency: undefined,
  amountContext: undefined,
  scopeText: "Supplied Payer Query Requests Supporting Evidence",
};
it("keeps the reported claim, source query, decision and payout independent from hospital financial posting", () => {
  const before = stores.slice(3).map((store) => structuredClone(store.read()));
  const row = claimSourceRepository.record(input, context, "claim");
  expect(row.events).toEqual([]);
  expect(claimSourceReview(row)).toContain(
    "Receiving Claim Acknowledgement Not Recorded",
  );
  const queried = claimSourceRepository.evidence(
    row.publicId,
    0,
    fact,
    context,
    "query",
  );
  const decision = claimSourceRepository.evidence(
    row.publicId,
    1,
    {
      ...fact,
      kind: "decision",
      amount: "8000",
      currency: "INR",
      amountContext:
        "Source Assessed Payable To Claimant; Not Hospital Receipt",
    },
    context,
    "decision",
  );
  const paid = claimSourceRepository.evidence(
    row.publicId,
    2,
    {
      ...fact,
      kind: "payout",
      amount: "8000",
      currency: "INR",
      amountContext:
        "Payer Reports Payment To Claimant; Not Another Hospital Collection",
      recipientContext: "Patient Claimant",
    },
    context,
    "payout",
  );
  expect(queried.events).toHaveLength(1);
  expect(decision.events[1]!.amount).toBe("8000");
  expect(paid.amount).toBe("12000");
  expect(paid.events.map((event) => event.kind)).toEqual([
    "query",
    "decision",
    "payout",
  ]);
  expect(stores.slice(3).map((store) => store.read())).toEqual(before);
});
it("captures the exact funding evidence references present at intake and does not relink when later source activity arrives", () => {
  const funding = fundingCaseRepository.record(
    {
      patientId: input.patientId,
      purpose: "Review Source Funding",
      routeText: "Reimbursement",
      serviceScope: "Described Services",
      coordinatingParty: "Supplied Insurer",
      periodContext: "Source Period Unknown",
      coordinationContext: "Funding Desk",
      sourceName: source.sourceName,
      sourceTimingText: source.sourceTimingText,
      evidence: source.evidence,
      documentIds: [],
    },
    context,
    "funding",
  );
  const row = claimSourceRepository.record(
    { ...input, fundingCaseId: funding.publicId },
    context,
    "claim",
  );
  expect(row.fundingSnapshot?.eventIds).toEqual([]);
  fundingCaseRepository.evidence(
    funding.publicId,
    0,
    { ...fact, kind: "decision" },
    context,
    "funding-decision",
  );
  expect(claimSourceStore.read().rows[0]!.fundingSnapshot?.eventIds).toEqual(
    [],
  );
  expect(row.fundingSnapshot?.serviceScope).toBe("Described Services");
  expect(claimSourceReview(row)).toContain(
    "Later Funding Evidence Needs Review; Captured Scope Retained",
  );
  expect(() =>
    claimSourceRepository.record(
      {
        ...input,
        patientId: "SVR-PAT-00000002",
        fundingCaseId: funding.publicId,
      },
      context,
      "other",
    ),
  ).toThrow(/Does Not Belong/);
});
it("retains duplicate-reference review rather than automatically merging patients or claims, and retries append no duplicate activity", () => {
  const row = claimSourceRepository.record(input, context, "claim");
  expect(claimSourceRepository.record(input, context, "claim")).toEqual(row);
  claimSourceRepository.record(
    { ...input, patientId: "SVR-PAT-00000002" },
    context,
    "different-patient",
  );
  expect(claimSourceReview(row)).toContain(
    "Another Record Uses This Source Claim Reference; Review The Association",
  );
  const result = claimSourceRepository.evidence(
    row.publicId,
    0,
    { ...fact, kind: "receipt" },
    context,
    "ack",
  );
  expect(
    claimSourceRepository.evidence(
      row.publicId,
      0,
      { ...fact, kind: "receipt" },
      context,
      "ack",
    ),
  ).toEqual(result);
  expect(() =>
    claimSourceRepository.evidence(row.publicId, 0, fact, context, "stale"),
  ).toThrow(/Changed/);
  expect(claimSourceStore.read().rows[0]!.events).toHaveLength(1);
});
it("requires an issued source claim reference, source evidence, amount context and payout recipient while enforcing local fixture scope", () => {
  expect(() =>
    claimSourceRepository.record(
      { ...input, sourceReference: "" },
      context,
      "ref",
    ),
  ).toThrow(/Claim Reference/);
  const row = claimSourceRepository.record(input, context, "claim");
  expect(() =>
    claimSourceRepository.evidence(
      row.publicId,
      0,
      { ...fact, kind: "payout" },
      context,
      "payee",
    ),
  ).toThrow(/Recipient/);
  expect(() =>
    claimSourceRepository.evidence(
      row.publicId,
      0,
      { ...fact, kind: "decision", amount: "8000" },
      context,
      "money",
    ),
  ).toThrow(/Currency/);
  expect(() =>
    claimSourceRepository.evidence(
      row.publicId,
      0,
      { ...fact, evidence: "" },
      context,
      "evidence",
    ),
  ).toThrow(/Supporting Evidence/);
  expect(() =>
    claimSourceRepository.evidence(
      row.publicId,
      0,
      fact,
      { ...context, facilityId: "hospital" },
      "site",
    ),
  ).toThrow(/Not Found/);
  expect(() =>
    claimSourceRepository.record(
      input,
      { ...context, actorId: "reception" },
      "role",
    ),
  ).toThrow(/Not Available/);
});

it("owns the source claim reference while requiring its exact patient and operating scope", () => {
  const row = claimSourceRepository.record(input, context, "context");
  const before = structuredClone(claimSourceStore.read());
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "finance.claimFunding",
    { claim: row.publicId },
    display,
  )!;
  expect(nav.family).toBe("claim_source");
  expect(nav.sections.map((s) => s.key)).toEqual([
    "finance.claim",
    "finance.claimOriginal",
    "finance.claimFunding",
    "finance.claimHistory",
  ]);
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    input.sourceReference,
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
  ).toBeNull();
  patientStore.write({ ...patientStore.read(), patients: [] });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  expect(recordContextSources.claim_source).toEqual([
    claimSourceStore,
    patientStore,
  ]);
  expect(claimSourceStore.read()).toEqual(before);
});
it("limits source activity choices to existing display capabilities and hides capture from read-only navigation", () => {
  expect(
    allowedClaimSourceActivities(new Set(["care.claim.respond_query"])).map(
      (o) => o.value,
    ),
  ).toEqual(["response"]);
  expect(
    allowedClaimSourceActivities(new Set(["care.claim.record_settlement"])).map(
      (o) => o.value,
    ),
  ).toEqual(["payout"]);
  expect(allowedClaimSourceActivities(new Set())).toEqual([]);
  const read = {
    capabilities: new Set([
      "care.funding.claims.detail",
      "care.funding.claims.search",
    ]),
    modules: enabledModules(context.facilityId),
  };
  expect(
    pageRegistry.recordNavigation(
      "finance.claimHistory",
      { claim: "CLM-1" },
      read,
    )?.family,
  ).toBe("claim_source");
  expect(
    pageRegistry.recordNavigation(
      "finance.claimActivity",
      { claim: "CLM-1" },
      read,
    ),
  ).toBeUndefined();
  const response = {
    ...read,
    capabilities: new Set([...read.capabilities, "care.claim.respond_query"]),
  };
  expect(
    pageRegistry
      .recordNavigation("finance.claimActivity", { claim: "CLM-1" }, response)
      ?.sections.find((s) => s.active)?.key,
  ).toBe("finance.claimHistory");
});
