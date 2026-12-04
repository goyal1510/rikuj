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
  fundingCaseStore,
  fundingCaseRepository,
  fundingCaseReview,
} from "../../apps/care/web/src/features/finance/funding-case-repository";
import {
  fundingIntakeStore,
  saveFundingIntake,
} from "../../apps/care/web/src/features/finance/funding-intake-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
import { collectionStore } from "../../apps/care/web/src/features/finance/collection-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const stores = [
  fundingCaseStore,
  fundingIntakeStore,
  patientStore,
  financeStore,
  collectionStore,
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
const arrangementInput = {
  name: "Supplied Family Arrangement",
  arrangementTypeText: "Private Cashless As Described",
  policyReference: "POL-A",
  sourceContext: "Supplied Policy Copy",
};
const input = {
  patientId: "SVR-PAT-00000001",
  purpose: "Review Supplied Authorisation",
  routeText: "Private Cashless As Supplied",
  serviceScope: "Requested Specialist Services Only",
  coordinatingParty: "Source Insurer Desk",
  sourceFrom: "2026-12-02",
  sourceThrough: "2026-12-05",
  periodContext:
    "Requested Service Window; No Internal Verification Validity Implied",
  coordinationContext:
    "Funding Desk To Obtain The Missing Source Clarification",
  sourceName: "Client Supplied Request",
  sourceTimingText: "Source Morning",
  evidence: "Fictional Request A",
  documentIds: [] as string[],
};
const fact = {
  kind: "decision" as const,
  scopeText:
    "Supplied Source Approves Only Described Services; Limits And Conditions Retained",
  sourceFrom: "2026-12-02",
  sourceThrough: "2026-12-05",
  periodContext: "Source Decision Window; No Automatic Eligibility Reuse",
  sourceReference: "AUTH-A",
  referenceIssuer: "Source Insurer",
  amount: "8000",
  currency: "INR",
  amountContext: "Stated Authorisation Ceiling, Not Receipt Or Final Liability",
  sourceName: "Supplied Insurer Decision",
  sourceTimingText: "Source Later Morning",
  evidence: "Fictional Decision B",
  documentIds: [] as string[],
};
it("retains an exact arrangement snapshot when the patient arrangement later changes", () => {
  const arrangement = saveFundingIntake(
    input.patientId,
    arrangementInput,
    context,
    "arrangement",
  );
  const row = fundingCaseRepository.record(
    { ...input, arrangementId: arrangement.publicId, arrangementVersion: 1 },
    context,
    "case",
  );
  expect(row.arrangementSnapshot?.policyReference).toBe("POL-A");
  saveFundingIntake(
    input.patientId,
    { ...arrangementInput, policyReference: "POL-B" },
    context,
    "revision",
    arrangement.publicId,
    1,
  );
  expect(
    fundingCaseStore.read().rows[0]!.arrangementSnapshot?.policyReference,
  ).toBe("POL-A");
  expect(fundingCaseReview(row)).toContain(
    "A Newer Or Unavailable Arrangement Needs Review; Original Snapshot Retained",
  );
});
it("preserves queries, source decisions and later clarification without posting money or rewriting supplied arrangement facts", () => {
  const beforeFinance = financeStore.read(),
    beforeCollections = collectionStore.read(),
    beforeArrangements = fundingIntakeStore.read();
  const row = fundingCaseRepository.record(input, context, "case");
  expect(fundingCaseRepository.record(input, context, "case")).toEqual(row);
  const query = fundingCaseRepository.evidence(
    row.publicId,
    0,
    {
      ...fact,
      kind: "query",
      amount: undefined,
      currency: undefined,
      amountContext: undefined,
      scopeText: "Supplied Payer Query Requests The Relevant Document",
    },
    context,
    "query",
  );
  expect(query.events[0]!.amount).toBeUndefined();
  const decided = fundingCaseRepository.evidence(
    row.publicId,
    1,
    fact,
    context,
    "decision",
  );
  expect(decided.events.map((event) => event.kind)).toEqual([
    "query",
    "decision",
  ]);
  expect(decided.events[1]!.amount).toBe("8000");
  expect(
    fundingCaseRepository.evidence(row.publicId, 1, fact, context, "decision"),
  ).toEqual(decided);
  expect(financeStore.read()).toEqual(beforeFinance);
  expect(collectionStore.read()).toEqual(beforeCollections);
  expect(fundingIntakeStore.read()).toEqual(beforeArrangements);
  expect(() =>
    fundingCaseRepository.evidence(row.publicId, 0, fact, context, "stale"),
  ).toThrow(/Changed/);
});
it("distinguishes unknown amount from explicit zero and requires actual currency, meaning, issuer and valid source window", () => {
  const row = fundingCaseRepository.record(input, context, "case");
  expect(() =>
    fundingCaseRepository.evidence(
      row.publicId,
      0,
      { ...fact, currency: undefined },
      context,
      "currency",
    ),
  ).toThrow(/Currency/);
  expect(() =>
    fundingCaseRepository.evidence(
      row.publicId,
      0,
      { ...fact, amountContext: undefined },
      context,
      "meaning",
    ),
  ).toThrow(/Meaning/);
  expect(() =>
    fundingCaseRepository.evidence(
      row.publicId,
      0,
      { ...fact, referenceIssuer: undefined },
      context,
      "issuer",
    ),
  ).toThrow(/Issuer/);
  expect(() =>
    fundingCaseRepository.evidence(
      row.publicId,
      0,
      { ...fact, sourceThrough: "2026-12-01" },
      context,
      "window",
    ),
  ).toThrow(/Precede/);
  const zero = fundingCaseRepository.evidence(
    row.publicId,
    0,
    {
      ...fact,
      amount: "0",
      amountContext:
        "Source Explicitly States Zero For This Scope; Not An Automatic Patient Debt",
    },
    context,
    "zero",
  );
  expect(zero.events[0]!.amount).toBe("0");
});
it("rejects another patient arrangement, missing exact version, other-site records and actors outside the fixture finance duty", () => {
  const arrangement = saveFundingIntake(
    input.patientId,
    arrangementInput,
    context,
    "arrangement",
  );
  expect(() =>
    fundingCaseRepository.record(
      {
        ...input,
        patientId: "SVR-PAT-00000002",
        arrangementId: arrangement.publicId,
        arrangementVersion: 1,
      },
      context,
      "other",
    ),
  ).toThrow(/Unavailable/);
  expect(() =>
    fundingCaseRepository.record(
      { ...input, arrangementId: arrangement.publicId },
      context,
      "version",
    ),
  ).toThrow(/Exact Version/);
  const row = fundingCaseRepository.record(input, context, "case");
  expect(() =>
    fundingCaseRepository.evidence(
      row.publicId,
      0,
      fact,
      { ...context, facilityId: "hospital" },
      "site",
    ),
  ).toThrow(/Not Found/);
  expect(() =>
    fundingCaseRepository.record(
      input,
      { ...context, actorId: "reception" },
      "reception",
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    fundingCaseRepository.evidence(
      row.publicId,
      0,
      { ...fact, evidence: "" },
      context,
      "evidence",
    ),
  ).toThrow(/Supporting Evidence/);
});

it("keeps funding work context tied to its readable patient and own scoped source record", () => {
  const row = fundingCaseRepository.record(input, context, "context");
  const before = structuredClone(fundingCaseStore.read());
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "finance.fundingArrangement",
    { case: row.publicId },
    display,
  )!;
  expect(nav.family).toBe("funding_work");
  expect(nav.sections.map((s) => s.key)).toEqual([
    "finance.fundingcase",
    "finance.fundingSource",
    "finance.fundingArrangement",
    "finance.fundingClaims",
    "finance.fundingHistory",
  ]);
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(input.purpose);
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
  ).toBeNull();
  const capture = pageRegistry.recordNavigation(
    "finance.fundingActivity",
    { case: row.publicId },
    display,
  )!;
  expect(capture.sections.find((s) => s.active)?.key).toBe(
    "finance.fundingHistory",
  );
  expect(capture.sections).toHaveLength(5);
  patientStore.write({ ...patientStore.read(), patients: [] });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  expect(recordContextSources.funding_work).toEqual([
    fundingCaseStore,
    patientStore,
  ]);
  expect(fundingCaseStore.read()).toEqual(before);
});
