import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  performedWorkStore,
  savePerformedWork,
} from "../../apps/care/web/src/features/clinical/performed-work-repository";
import {
  planStore,
  savePlan,
  planInput,
} from "../../apps/care/web/src/features/clinical/plan-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { documentStore } from "../../apps/care/web/src/features/documents/local-repository";
import {
  performedWorkInputSchema,
  type PerformedWorkInput,
} from "../../packages/contracts/care/src/performed-work-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "doctor",
};
const initial = [
  performedWorkStore.read(),
  planStore.read(),
  patientStore.read(),
] as const;
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  performedWorkStore.write(structuredClone(initial[0]));
  planStore.write(structuredClone(initial[1]));
  patientStore.write(structuredClone(initial[2]));
  documentStore.write({ version: 1, next: 1, documents: [] });
});
afterEach(() => vi.unstubAllGlobals());
const input: PerformedWorkInput = {
  patientId: "SVR-PAT-00000001",
  name: "Source Work Account",
  completion: "complete",
  actualScopeText: "Actual Source Scope A",
  performerBasis: "known_person",
  performerId: "doctor",
  occurredFrom: "2026-12-02",
  sourceContext: "Entered By The Performing Doctor",
  documentIds: [],
  planLinks: [],
};
it("keeps actual work attached to P1 after P2 replaces another future intent and replays without another work record", () => {
  const plan = savePlan(
    {
      patientId: input.patientId,
      title: "Proposed Work",
      items: [{ name: "Work A" }, { name: "Work B" }],
    },
    context,
    "plan",
  );
  const item = plan.versions[0]!.items[0]!;
  const workInput = {
    ...input,
    planLinks: [
      {
        planId: plan.publicId,
        planVersion: 1,
        itemVersionId: item.versionId,
        purpose: "instruction_used" as const,
        fulfilledScopeText: "Actual Source Scope A",
        associationBasis: "The Recorded Instruction Was This Exact P1 Item",
      },
    ],
  };
  const work = savePerformedWork(workInput, context, "work");
  const revision = planInput(plan);
  revision.revisionReason = "Future B Changed";
  revision.items[1] = {
    name: "Future B Replacement",
    replacesIntentId: plan.versions[0]!.items[1]!.intentId,
  };
  savePlan(revision, context, "revision", plan.publicId, 1);
  expect(
    performedWorkStore.read().records[0]!.versions[0]!.data.planLinks[0]!
      .planVersion,
  ).toBe(1);
  expect(
    performedWorkStore.read().records[0]!.versions[0]!.data.planLinks[0]!
      .itemVersionId,
  ).toBe(item.versionId);
  expect(savePerformedWork(workInput, context, "work").publicId).toBe(
    work.publicId,
  );
  expect(performedWorkStore.read().records).toHaveLength(1);
  expect(planStore.read().plans[0]!.versions[1]).not.toHaveProperty(
    "performedWork",
  );
});
it("appends attributed work corrections, preserves original quantity and rejects stale/subject/source errors", () => {
  const first = savePerformedWork(
    { ...input, quantity: "1.123456", quantityUnit: "Source Unit" },
    context,
    "first",
  );
  const correction = {
    ...first.versions[0]!.data,
    quantity: "1.123457",
    correctionReason: "Source Quantity Clarified",
  };
  const updated = savePerformedWork(
    correction,
    context,
    "correction",
    first.publicId,
    1,
  );
  expect(updated.versions[0]!.data.quantity).toBe("1.123456");
  expect(updated.versions[1]!.data.quantity).toBe("1.123457");
  expect(() =>
    savePerformedWork(correction, context, "stale", first.publicId, 1),
  ).toThrow(/Changed/);
  expect(() =>
    savePerformedWork(
      { ...correction, patientId: "SVR-PAT-00000002" },
      context,
      "other-patient",
      first.publicId,
      2,
    ),
  ).toThrow(/Another Patient/);
  expect(() =>
    savePerformedWork(
      {
        ...input,
        planLinks: [
          {
            planId: "MISSING",
            planVersion: 1,
            itemVersionId: "MISSING",
            purpose: "retrospective_reference",
            fulfilledScopeText: "A",
            associationBasis: "Source",
          },
        ],
      },
      context,
      "bad-plan",
    ),
  ).toThrow(/Exact Patient And Item Version/);
  expect(() =>
    savePerformedWork(input, { ...context, actorId: "administrator" }, "admin"),
  ).toThrow(/Authoring Doctor/);
});
it("preserves unknown timing and performer and distinguishes partial/nonperformed accounts without invented dates or quantity", () => {
  const unknown = {
    ...input,
    performerBasis: "unknown" as const,
    performerId: undefined,
    performerUnknownReason: "The Outside Paper Does Not Identify The Performer",
    occurredFrom: undefined,
    timingSourceText: "Only The Month Was Supplied",
    completion: "partial" as const,
  };
  const saved = savePerformedWork(unknown, context, "unknown");
  expect(saved.versions[0]!.data.occurredFrom).toBeUndefined();
  expect(saved.versions[0]!.data.performerId).toBeUndefined();
  expect(
    performedWorkInputSchema.safeParse({
      ...unknown,
      performerUnknownReason: undefined,
    }).success,
  ).toBe(false);
  expect(
    performedWorkInputSchema.safeParse({
      ...input,
      quantity: "1",
      quantityUnit: undefined,
    }).success,
  ).toBe(false);
  expect(
    performedWorkInputSchema.safeParse({
      ...input,
      occurredThrough: "2026-12-01",
    }).success,
  ).toBe(false);
  expect(
    performedWorkInputSchema.safeParse({
      ...input,
      completion: "not_performed",
      performerBasis: "not_recorded",
      performerId: undefined,
      actualScopeText: "No Procedure Performed; Reason Recorded",
    }).success,
  ).toBe(true);
});
