import { chargeBillVersions } from "../../apps/care/web/src/features/finance/charge-bill-projection";
import type { BillDraftView } from "../../packages/contracts/care/src/billing-preparation-view";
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
  estimateStore,
  estimateRepository,
  estimateLineTotal,
} from "../../apps/care/web/src/features/finance/estimate-repository";
import {
  chargeStore,
  chargeRepository,
  chargeReviewContext,
} from "../../apps/care/web/src/features/finance/charge-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
import {
  planStore,
  savePlan,
  planInput,
} from "../../apps/care/web/src/features/clinical/plan-repository";
import {
  performedWorkStore,
  savePerformedWork,
} from "../../apps/care/web/src/features/clinical/performed-work-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { estimateInputSchema } from "../../packages/contracts/care/src/billing-preparation-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const doctor = { ...context, actorId: "doctor" };
const stores = [
  estimateStore,
  chargeStore,
  financeStore,
  planStore,
  performedWorkStore,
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
const patientId = "SVR-PAT-00000001";
function proposal() {
  const plan = savePlan(
    {
      patientId,
      title: "Proposed Care",
      items: [{ name: "Proposed Work A" }, { name: "Future Work B" }],
    },
    doctor,
    "plan",
  );
  const first = plan.versions[0]!;
  return {
    plan,
    input: {
      patientId,
      title: "Care Estimate",
      currency: "INR",
      pricingContext: "Quoted Assumptions Only",
      items: first.items.map((item) => ({
        description: item.name,
        planLinks: [
          {
            planId: plan.publicId,
            planVersion: 1,
            itemVersionId: item.versionId,
            associationBasis: "Exact Proposed Item",
          },
        ],
      })),
    },
  };
}
function actual() {
  return savePerformedWork(
    {
      patientId,
      name: "Recorded Work A",
      completion: "partial",
      performerBasis: "unknown",
      performerUnknownReason: "Original Source Does Not Identify Performer",
      actualScopeText: "Part A Done; Other Work Pending",
      timingSourceText: "Source Monday",
      sourceContext: "Source Clinical Note",
      documentIds: [],
      planLinks: [],
    },
    doctor,
    "work",
  );
}
it("keeps estimate, actual work, charge and financial postings separate and retains exact historic planned items", () => {
  const { plan, input } = proposal();
  const money = financeStore.read();
  const estimate = estimateRepository.save(input, context, "estimate");
  expect(estimateLineTotal(estimate.versions[0]!)).toBeUndefined();
  expect(estimate.versions[0]!.data.statedTotal).toBeUndefined();
  expect(chargeStore.read().charges).toHaveLength(0);
  expect(performedWorkStore.read().records).toHaveLength(0);
  const revision = planInput(plan);
  revision.revisionReason = "Future Plan Changed";
  revision.items[1]!.name = "Changed Future B";
  savePlan(revision, doctor, "plan-revision", plan.publicId, 1);
  expect(
    estimateStore.read().estimates[0]!.versions[0]!.data.items[1]!.planLinks[0]!
      .planVersion,
  ).toBe(1);
  expect(estimateRepository.save(input, context, "estimate")).toEqual(estimate);
  expect(financeStore.read()).toEqual(money);
});
it("preserves estimate history, independent stated totals and zero prices without automatic multiplication or unknown-as-zero", () => {
  const { input } = proposal();
  const first = estimateRepository.save(input, context, "estimate");
  const data = first.versions[0]!.data;
  const next = estimateRepository.save(
    {
      ...data,
      changeReason: "Item Prices Supplied",
      statedTotal: "2500",
      totalBasis: "Source Package Total With Stated Inclusions",
      items: data.items.map((item, index) => ({
        ...item,
        lineAmount: index === 0 ? "1000" : "1000",
        amountBasis: "Stated Item Amount",
        quantity: "2",
        quantityUnit: "Source Unit",
        unitPrice: "0",
        priceBasis: "Source Quoted Basis",
      })),
    },
    context,
    "revise",
    first.publicId,
    1,
  );
  expect(next.versions[0]).toEqual(first.versions[0]);
  expect(estimateLineTotal(next.versions[1]!)).toBe("2000");
  expect(next.versions[1]!.data.statedTotal).toBe("2500");
  expect(() =>
    estimateRepository.save(
      { ...data, changeReason: "Stale" },
      context,
      "stale",
      first.publicId,
      1,
    ),
  ).toThrow(/Changed/);
  expect(
    estimateInputSchema.safeParse({
      ...input,
      items: [{ ...input.items[0]!, unitPrice: "0" }],
    }).success,
  ).toBe(false);
  expect(() =>
    estimateRepository.save(
      {
        ...input,
        items: [
          {
            ...input.items[0]!,
            planLinks: [
              { ...input.items[0]!.planLinks[0]!, itemVersionId: "wrong" },
            ],
          },
        ],
      },
      context,
      "wrong-item",
    ),
  ).toThrow(/Exact Version/);
});
it("prepares a review-only charge from partial work and flags newer work versions without rewriting old price history", () => {
  const work = actual();
  const money = financeStore.read();
  const input = {
    patientId,
    workId: work.publicId,
    workVersion: 1,
    description: "Part A Service Charge",
    currency: "INR",
    workAssociationBasis: "Only The Completed Part A Scope",
    pricingContext: "Price To Be Confirmed",
  };
  const first = chargeRepository.save(input, context, "charge");
  expect(chargeReviewContext(first)).toContain("Pricing Not Established");
  expect(chargeRepository.save(input, context, "charge")).toEqual(first);
  const corrected = savePerformedWork(
    {
      ...work.versions[0]!.data,
      correctionReason: "Source Scope Clarified",
      actualScopeText: "Part A Clarified; Future Work Still Pending",
    },
    doctor,
    "work-correction",
    work.publicId,
    1,
  );
  expect(chargeReviewContext(first)).toContain(
    "Work Has A Newer Or Unavailable Source Version",
  );
  expect(() => chargeRepository.save(input, context, "stale-source")).toThrow(
    /Current Source Work/,
  );
  const revised = chargeRepository.save(
    {
      ...input,
      workVersion: corrected.versions.at(-1)!.version,
      changeReason: "Reviewed Corrected Work And Stated Price",
      lineAmount: "1250.50",
      amountBasis: "Specific Source Priced Scope",
      pricingContext: "Stated Amount For Part A Only",
    },
    context,
    "charge-revision",
    first.publicId,
    1,
  );
  expect(chargeReviewContext(revised)).toEqual([]);
  expect(revised.versions[0]).toEqual(first.versions[0]);
  expect(financeStore.read()).toEqual(money);
});
it("flags overlapping charge drafts and rejects other patients, unperformed work and cross-site source associations", () => {
  const work = actual();
  const input = {
    patientId,
    workId: work.publicId,
    workVersion: 1,
    description: "Part A",
    currency: "INR",
    workAssociationBasis: "Source Part A",
    pricingContext: "Unpriced Review",
  };
  const first = chargeRepository.save(input, context, "first");
  chargeRepository.save(
    { ...input, description: "Additional Proposed Scope" },
    context,
    "second",
  );
  expect(chargeReviewContext(first)).toContain(
    "Other Charge Drafts Reference This Work; Review For Overlap",
  );
  expect(() =>
    chargeRepository.save(
      { ...input, patientId: "SVR-PAT-00000002" },
      context,
      "other-patient",
    ),
  ).toThrow(/Current Source Work/);
  expect(() =>
    chargeRepository.save(
      input,
      { ...context, facilityId: "hospital" },
      "other-site",
    ),
  ).toThrow();
  const cancelled = savePerformedWork(
    {
      ...work.versions[0]!.data,
      completion: "not_performed",
      actualScopeText: "Source Says Not Performed",
      correctionReason: "Source Corrected",
    },
    doctor,
    "cancelled-source",
    work.publicId,
    1,
  );
  expect(() =>
    chargeRepository.save(
      { ...input, workVersion: cancelled.versions.at(-1)!.version },
      context,
      "not-performed",
    ),
  ).toThrow(/Complete Or Partial/);
});

it("keeps an exact historical estimate title and scope when a later draft changes", () => {
  const { input: proposed } = proposal();
  const estimate = estimateRepository.save(
    proposed,
    context,
    "initial-context",
  );
  const before = structuredClone(estimate.versions[0]);
  estimateRepository.save(
    {
      ...proposed,
      title: "Revised Estimate",
      changeReason: "Later source pricing context",
    },
    context,
    "revision-context",
    estimate.publicId,
    1,
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const current = pageRegistry.recordNavigation(
    "finance.estimateItems",
    { estimate: estimate.publicId },
    display,
  )!;
  const historic = pageRegistry.recordNavigation(
    "finance.estimateVersionItems",
    { estimate: estimate.publicId, version: "1" },
    display,
  )!;
  expect(resolveWorkspaceRecord(current, context)?.name).toBe(
    "Revised Estimate",
  );
  expect(resolveWorkspaceRecord(historic, context)?.name).toBe(
    "Care Estimate · Version 1",
  );
  expect(historic.sections.map((s) => s.key)).toEqual([
    "finance.estimateVersion",
    "finance.estimateVersionItems",
  ]);
  expect(
    resolveWorkspaceRecord(
      { ...historic, parameters: { ...historic.parameters, version: "3" } },
      context,
    ),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(historic, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(estimateStore.read().estimates[0]?.versions[0]).toEqual(before);
  expect(recordContextSources.estimate_version).toEqual([
    estimateStore,
    patientStore,
  ]);
  const edit = pageRegistry.recordNavigation(
    "finance.estimateEdit",
    { estimate: estimate.publicId },
    display,
  )!;
  expect(edit.family).toBe("estimate");
  expect(edit.sections).toHaveLength(3);
});

it("keeps historical charge context and exact bill-version associations separate from later drafts", () => {
  const work = actual();
  const input = {
    patientId,
    workId: work.publicId,
    workVersion: 1,
    description: "Original Charge",
    currency: "INR",
    workAssociationBasis: "Exact recorded portion",
    pricingContext: "Source draft pricing",
    lineAmount: "100",
    amountBasis: "Stated source line",
  };
  const charge = chargeRepository.save(input, context, "first-charge");
  const before = structuredClone(charge.versions[0]);
  chargeRepository.save(
    {
      ...input,
      description: "Revised Charge",
      lineAmount: "120",
      changeReason: "Source revised price",
    },
    context,
    "charge-revision",
    charge.publicId,
    1,
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "finance.chargeVersionWork",
    { charge: charge.publicId, version: "1" },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    "Original Charge · Version 1",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(nav.sections.map((s) => s.key)).toEqual([
    "finance.chargeVersion",
    "finance.chargeVersionWork",
    "finance.chargeVersionBills",
  ]);
  expect(chargeStore.read().charges[0]?.versions[0]).toEqual(before);
  expect(recordContextSources.charge_version).toEqual([
    chargeStore,
    patientStore,
  ]);
  const version = (n: number, linked: number) => ({
    version: n,
    data: {
      patientId,
      title: `Bill Draft ${n}`,
      currency: "INR",
      scopeContext: "Exact charge snapshot",
      chargeLinks: [{ chargeId: charge.publicId, chargeVersion: linked }],
    },
    lines: [
      {
        chargeId: charge.publicId,
        chargeVersion: linked,
        description: `Captured Charge ${linked}`,
        currency: "INR",
        workId: work.publicId,
        workVersion: 1,
        workAssociationBasis: "Source portion",
      },
    ],
    recordedAt: "2026-12-04T00:00:00Z",
    recordedBy: "administrator",
  });
  const bill: BillDraftView = {
    ...context,
    publicId: "bill",
    patientId,
    versions: [version(1, 1), version(2, 2)],
  };
  const snapshots = JSON.stringify(bill);
  const rows = chargeBillVersions(charge, 1, [
    bill,
    { ...bill, publicId: "foreign", organizationId: "other" },
    { ...bill, publicId: "wrong-patient", patientId: "different" },
    {
      ...bill,
      publicId: "wrong-snapshot-patient",
      versions: [
        {
          ...version(1, 1),
          data: { ...version(1, 1).data, patientId: "different" },
        },
      ],
    },
  ]);
  expect(rows).toHaveLength(1);
  expect(rows[0]?.version.data.title).toBe("Bill Draft 1");
  expect(chargeBillVersions(charge, 2, [bill])[0]?.version.version).toBe(2);
  expect(JSON.stringify(bill)).toBe(snapshots);
});
