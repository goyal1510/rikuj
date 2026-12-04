import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  billDraftStore,
  billDraftRepository,
  billDraftReview,
  billReviewLabels,
  billDraftTotal,
} from "../../apps/care/web/src/features/finance/bill-repository";
import {
  chargeStore,
  chargeRepository,
} from "../../apps/care/web/src/features/finance/charge-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
import {
  performedWorkStore,
  savePerformedWork,
} from "../../apps/care/web/src/features/clinical/performed-work-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const doctor = { ...context, actorId: "doctor" };
const patientId = "SVR-PAT-00000001";
const stores = [
  billDraftStore,
  chargeStore,
  financeStore,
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
function setup(priced = true) {
  const work = savePerformedWork(
    {
      patientId,
      name: "Work A",
      completion: "complete",
      performerBasis: "unknown",
      performerUnknownReason: "Supplied Source Omits Person",
      actualScopeText: "Actual Part A",
      timingSourceText: "Source Morning",
      sourceContext: "Source Work Note",
      documentIds: [],
      planLinks: [],
    },
    doctor,
    "work",
  );
  const charge = chargeRepository.save(
    {
      patientId,
      workId: work.publicId,
      workVersion: 1,
      description: "Work A Charge",
      currency: "INR",
      workAssociationBasis: "Exact Completed Scope",
      pricingContext: "Source Charge Basis",
      ...(priced
        ? { lineAmount: "2000", amountBasis: "Stated Work A Amount" }
        : {}),
    },
    context,
    "charge",
  );
  const input = {
    patientId,
    title: "Work A Bill Draft",
    currency: "INR",
    scopeContext: "Completed Work A Only; Future Work Excluded",
    chargeLinks: [{ chargeId: charge.publicId, chargeVersion: 1 }],
  };
  return { work, charge, input };
}
it("freezes exact charge snapshots once without creating collections, liability or financial postings", () => {
  const { charge, input } = setup();
  const money = financeStore.read(),
    charges = chargeStore.read(),
    work = performedWorkStore.read();
  const row = billDraftRepository.save(input, context, "draft");
  expect(billDraftTotal(row.versions[0]!)).toBe("2000");
  expect(billDraftRepository.save(input, context, "draft")).toEqual(row);
  const frozen = billDraftRepository.freeze(row.publicId, 1, context, "freeze");
  expect(frozen.versions[0]!.frozen).toBeDefined();
  expect(
    billDraftRepository.freeze(row.publicId, 1, context, "freeze"),
  ).toEqual(frozen);
  expect(() =>
    billDraftRepository.freeze(row.publicId, 1, context, "other-freeze"),
  ).toThrow(/Already Recorded/);
  expect(frozen.versions[0]!.lines[0]!.chargeId).toBe(charge.publicId);
  expect(financeStore.read()).toEqual(money);
  expect(chargeStore.read()).toEqual(charges);
  expect(performedWorkStore.read()).toEqual(work);
});
it("blocks unknown prices and stale charge versions until an explicit new draft selects the corrected charge", () => {
  const { charge, input } = setup(false);
  const first = billDraftRepository.save(input, context, "draft");
  expect(billDraftTotal(first.versions[0]!)).toBeUndefined();
  expect(() =>
    billDraftRepository.freeze(first.publicId, 1, context, "missing-price"),
  ).toThrow(/Pricing Not Established/);
  const priced = chargeRepository.save(
    {
      ...charge.versions[0]!.data,
      lineAmount: "2000",
      amountBasis: "Reviewed Source Price",
      changeReason: "Pricing Supplied",
    },
    context,
    "priced",
    charge.publicId,
    1,
  );
  expect(billDraftReview(first, context)).toContain(
    `${charge.publicId}: Charge Has A Newer Version`,
  );
  expect(first.versions[0]!.lines[0]!.lineAmount).toBeUndefined();
  const revised = billDraftRepository.save(
    {
      ...input,
      changeReason: "Reviewed New Charge Version",
      chargeLinks: [{ chargeId: charge.publicId, chargeVersion: 2 }],
    },
    context,
    "revise",
    first.publicId,
    1,
  );
  expect(revised.versions[0]).toEqual(first.versions[0]);
  expect(billDraftReview(revised, context)).toEqual([]);
  const frozen = billDraftRepository.freeze(
    first.publicId,
    2,
    context,
    "freeze",
  );
  chargeRepository.save(
    {
      ...priced.versions[1]!.data,
      lineAmount: "2200",
      changeReason: "Later Charge Source Correction",
    },
    context,
    "later-price",
    charge.publicId,
    2,
  );
  expect(billDraftStore.read().bills[0]!.versions[1]).toEqual(
    frozen.versions[1],
  );
  expect(frozen.versions[1]!.lines[0]!.lineAmount).toBe("2000");
});
it("rejects duplicate lines, other-patient/site associations and another frozen draft using the same charge", () => {
  const { input } = setup();
  expect(() =>
    billDraftRepository.save(
      { ...input, chargeLinks: [...input.chargeLinks, ...input.chargeLinks] },
      context,
      "duplicate",
    ),
  ).toThrow(/Only Once/);
  expect(() =>
    billDraftRepository.save(
      { ...input, patientId: "SVR-PAT-00000002" },
      context,
      "other-patient",
    ),
  ).toThrow(/This Patient/);
  expect(() =>
    billDraftRepository.save(
      input,
      { ...context, facilityId: "hospital" },
      "other-site",
    ),
  ).toThrow();
  const first = billDraftRepository.save(input, context, "first");
  billDraftRepository.freeze(first.publicId, 1, context, "freeze-first");
  const second = billDraftRepository.save(
    { ...input, title: "Overlapping Draft" },
    context,
    "second",
  );
  expect(() =>
    billDraftRepository.freeze(second.publicId, 1, context, "freeze-second"),
  ).toThrow(/Another Frozen Review Draft/);
});
it("keeps currency differences and later nonperformed work corrections visible rather than silently freezing", () => {
  const { work, input } = setup();
  const row = billDraftRepository.save(
    { ...input, currency: "USD" },
    context,
    "currency",
  );
  expect(billDraftTotal(row.versions[0]!)).toBeUndefined();
  expect(() =>
    billDraftRepository.freeze(row.publicId, 1, context, "currency-freeze"),
  ).toThrow(/Currency Differs/);
  savePerformedWork(
    {
      ...work.versions[0]!.data,
      completion: "not_performed",
      actualScopeText: "Source Corrected To Not Performed",
      correctionReason: "New Clinical Source",
    },
    doctor,
    "work-correction",
    work.publicId,
    1,
  );
  expect(
    billDraftReview(row, context).some((note) =>
      note.includes("Work Has A Newer"),
    ),
  ).toBe(true);
  expect(
    billDraftStore.read().bills[0]!.versions[0]!.lines[0]!.workVersion,
  ).toBe(1);
});

it("resolves exact bill-version context without replacing historical titles or crossing patient/site scope", () => {
  const { input } = setup();
  const first = billDraftRepository.save(input, context, "first");
  billDraftRepository.save(
    {
      ...input,
      title: "Revised Review Draft",
      changeReason: "Changed scope wording",
    },
    context,
    "revision",
    first.publicId,
    1,
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "finance.billVersionItems",
    { bill: first.publicId, version: "1" },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    "Work A Bill Draft · Version 1",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(nav.sections.map((s) => s.key)).toEqual([
    "finance.billVersion",
    "finance.billVersionItems",
  ]);
  const invalid = pageRegistry.recordNavigation(
    "finance.billVersion",
    { bill: first.publicId, version: "01" },
    display,
  )!;
  expect(resolveWorkspaceRecord(invalid, context)).toBeNull();
  expect(recordContextSources.bill_version).toEqual([
    billDraftStore,
    patientStore,
  ]);
  const current = pageRegistry.recordNavigation(
    "finance.billEdit",
    { bill: first.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(current, context)?.name).toBe(
    "Revised Review Draft",
  );
  patientStore.write({
    ...patientStore.read(),
    patients: patientStore
      .read()
      .patients.filter((p) => p.publicId !== patientId),
  });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  expect(billDraftStore.read().bills[0]?.versions[0]).toEqual(
    first.versions[0],
  );
});

it("uses captured charge labels for review without changing exact source facts", () => {
  const { input, charge } = setup(false);
  const row = billDraftRepository.save(input, context, "draft");
  const notes = billDraftReview(row, context),
    before = structuredClone(row);
  const labels = billReviewLabels(row, notes);
  expect(notes.some((n) => n.includes(charge.publicId))).toBe(true);
  expect(labels.some((n) => n.includes(charge.publicId))).toBe(false);
  expect(
    labels.some((n) => n.includes("Work A Charge: Pricing Not Established")),
  ).toBe(true);
  expect(row).toEqual(before);
});
