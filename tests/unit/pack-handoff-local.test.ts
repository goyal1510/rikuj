import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  sterileSupplyRepository,
  sterileSetStore,
  sterilePackStore,
} from "../../apps/care/web/src/features/support/sterile-supply-repository";
import {
  sterileProcessingRepository,
  sterileCycleStore,
  packDispositionStore,
} from "../../apps/care/web/src/features/support/sterile-processing-repository";
import {
  packHandoffRepository as repository,
  packHandoffStore,
  packHandoffsFor,
  packHandoffEvidence,
} from "../../apps/care/web/src/features/support/pack-handoff-repository";
import {
  packHandoffReview,
  packHandoffSchema,
  type PackHandoffInput,
} from "../../packages/contracts/care/src/pack-handoff-view";
import { performedWorkStore } from "../../apps/care/web/src/features/clinical/performed-work-repository";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  source = {
    sourceName: "CSSD coordinator",
    sourceTimingText: "Reported this morning; exact source time unknown",
    evidence: "Fictional source account",
  };
const stores = [
    sterileSetStore,
    sterilePackStore,
    sterileCycleStore,
    packDispositionStore,
    packHandoffStore,
    performedWorkStore,
  ] as const,
  initial = stores.map((store) => structuredClone(store.read()));
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  stores.forEach((store, index) =>
    store.write(structuredClone(initial[index]) as never),
  );
});
afterEach(() => vi.unstubAllGlobals());
function physicalPack() {
  const set = sterileSupplyRepository.saveSet(
    {
      ...source,
      name: "Instrument Set",
      contentsContext: "Source-defined contents",
      contents: [
        {
          itemDescription: "Forceps",
          quantity: "2",
          unitText: "Items",
          quantityContext: "Source count",
        },
      ],
    },
    context,
    "set",
  );
  return sterileSupplyRepository.recordPack(
    {
      ...source,
      setId: set.publicId,
      setVersion: 1,
      packIdentityContext: "One pack",
      contentsVerificationContext: "Conformity unknown",
      custodyContext: "CSSD source desk",
    },
    context,
    "pack",
  );
}
function account(
  packId: string,
  kind: PackHandoffInput["kind"] = "dispatch",
): PackHandoffInput {
  return {
    ...source,
    packId,
    kind,
    routeContext: "Reported CSSD to consultation room; receiver not confirmed",
    conditionContext:
      "Source describes closed wrapping; condition not independently checked",
    activityContext: "Source account only, no care or stock action",
  };
}
it("keeps dispatch, receipt, use and return as independent immutable attributed facts", () => {
  const pack = physicalPack(),
    dispatch = repository.record(
      account(pack.publicId),
      0,
      context,
      "dispatch",
    );
  expect(packHandoffStore.read().rows).toHaveLength(1);
  expect(dispatch).not.toHaveProperty("received");
  const receipt = repository.record(
    {
      ...account(pack.publicId, "receipt"),
      relatedHandoffId: dispatch.publicId,
    },
    1,
    context,
    "receipt",
  );
  const use = repository.record(
    { ...account(pack.publicId, "use"), relatedHandoffId: receipt.publicId },
    2,
    context,
    "use",
  );
  expect(
    packHandoffReview(use, packHandoffEvidence(pack.publicId, context)),
  ).toEqual(["Clinical Work Not Linked", "Disposition Basis Not Linked"]);
  repository.record(
    { ...account(pack.publicId, "return"), relatedHandoffId: use.publicId },
    3,
    context,
    "return",
  );
  expect(packHandoffStore.read().rows).toHaveLength(4);
  expect(packHandoffStore.read().rows[0]).toEqual(dispatch);
  expect(sterilePackStore.read().rows[0]).toEqual(pack);
});
it("retains a source use report without forcing receipt, release, clinical work or fabricated dates", () => {
  const pack = physicalPack(),
    row = repository.record(account(pack.publicId, "use"), 0, context, "use");
  expect(row.workSnapshot).toBeUndefined();
  expect(row.dispositionId).toBeUndefined();
  expect(row).not.toHaveProperty("canUse");
  expect(row.sourceTimingText).toContain("unknown");
});
it("links only exact scoped clinical work and preserves its snapshot across a later revision", () => {
  const pack = physicalPack(),
    data = {
      patientId: "SVR-PAT-00000001",
      name: "Source-described examination",
      completion: "not_performed" as const,
      performerBasis: "not_recorded" as const,
      actualScopeText: "Not performed in the original account",
      timingSourceText: "Source date uncertain",
      sourceContext: "Source account",
      documentIds: [],
      planLinks: [],
    };
  const work = {
    publicId: "WORK-1",
    organizationId: "savera",
    facilityId: "north",
    patientId: data.patientId,
    authorId: "doctor",
    versions: [
      {
        version: 1,
        data,
        recordedAt: "2026-12-02T10:00:00Z",
        recordedBy: "doctor",
      },
    ],
  };
  performedWorkStore.write({ ...performedWorkStore.read(), records: [work] });
  const row = repository.record(
    { ...account(pack.publicId, "use"), workId: work.publicId, workVersion: 1 },
    0,
    context,
    "use",
  );
  expect(row.workSnapshot?.patientName).toBe("Asha Sharma");
  expect(
    packHandoffReview(row, packHandoffEvidence(pack.publicId, context)),
  ).toContain("Use And Clinical Work Accounts Need Review");
  performedWorkStore.write({
    ...performedWorkStore.read(),
    records: [
      {
        ...work,
        versions: [
          ...work.versions,
          {
            ...work.versions[0]!,
            version: 2,
            data: { ...data, name: "Revised name" },
          },
        ],
      },
    ],
  });
  expect(packHandoffStore.read().rows[0]?.workSnapshot?.name).toBe(data.name);
  expect(row.workVersion).toBe(1);
  expect(() =>
    repository.record(
      {
        ...account(pack.publicId, "use"),
        workId: work.publicId,
        workVersion: 99,
      },
      1,
      context,
      "missing-version",
    ),
  ).toThrow("Clinical Work Version Is Unavailable");
});
it("flags later recorded processing and disposition without changing original source associations", () => {
  const pack = physicalPack(),
    row = repository.record(account(pack.publicId), 0, context, "dispatch");
  const cycle = sterileProcessingRepository.saveCycle(
    {
      ...source,
      packIds: [pack.publicId],
      processingOrganisation: "CSSD",
      processingContext: "Source report",
      sourceResult: "unknown",
    },
    context,
    "cycle",
  );
  sterileProcessingRepository.recordDisposition(
    {
      ...source,
      packId: pack.publicId,
      cycleId: cycle.publicId,
      cycleVersion: 1,
      sourceCycleContext: "Source account",
      decisionContext: "Source holder",
      disposition: "held",
    },
    0,
    context,
    "disposition",
  );
  expect(
    packHandoffReview(row, packHandoffEvidence(pack.publicId, context)),
  ).toEqual([
    "Later Processing Evidence Recorded",
    "Later Disposition Statement Recorded",
  ]);
  expect(row.knownCycleEvidence).toEqual([]);
  expect(row.knownDispositionIds).toEqual([]);
});
it("replays once, rejects stale source counts and requires clarification of an actual earlier account", () => {
  const pack = physicalPack(),
    input = account(pack.publicId),
    row = repository.record(input, 0, context, "dispatch");
  expect(repository.record(input, 0, context, "dispatch")).toEqual(row);
  expect(() => repository.record(input, 0, context, "stale")).toThrow(
    "History Changed",
  );
  expect(
    packHandoffSchema.safeParse(account(pack.publicId, "clarification"))
      .success,
  ).toBe(false);
  expect(() =>
    repository.record(
      {
        ...account(pack.publicId, "clarification"),
        relatedHandoffId: "another-pack-account",
      },
      1,
      context,
      "wrong-link",
    ),
  ).toThrow("Does Not Belong");
  const correction = repository.record(
    {
      ...account(pack.publicId, "clarification"),
      relatedHandoffId: row.publicId,
    },
    1,
    context,
    "clarification",
  );
  expect(correction.relatedHandoffId).toBe(row.publicId);
  expect(packHandoffStore.read().rows[0]).toEqual(row);
});
it("does not widen workspace, duty or unrelated record associations", () => {
  const pack = physicalPack();
  expect(() =>
    repository.record(
      account(pack.publicId),
      0,
      { ...context, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow("Pack Not Found");
  expect(() =>
    repository.record(
      account(pack.publicId),
      0,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow("Not Available");
  expect(() =>
    repository.record(
      { ...account(pack.publicId), dispositionId: "OTHER-PACK" },
      0,
      context,
      "wrong-disposition",
    ),
  ).toThrow("Disposition Does Not Belong");
  repository.record(account(pack.publicId), 0, context, "dispatch");
  expect(
    packHandoffsFor(packHandoffStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(
    packHandoffSchema.safeParse({
      ...account(pack.publicId),
      workId: "WORK-1",
      workVersion: 1,
    }).success,
  ).toBe(false);
});

it("keeps standalone handoff detail in the scoped pack sidebar and rejects an unavailable pack", () => {
  const pack = physicalPack(),
    row = repository.record(account(pack.publicId), 0, context, "dispatch");
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "support.packHandoff",
    { handoff: row.publicId },
    display,
  )!;
  const resolved = resolveWorkspaceRecord(nav, context);
  expect(resolved?.ownerHref).toBe(
    pageRegistry.build("support.sterilePack", { pack: pack.publicId }),
  );
  expect(resolved?.sectionTitle).toBe("Dispatch Report");
  expect(resolved?.sections.find((s) => s.active)?.key).toBe(
    "support.sterilePackHandoffs",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "jaipur" }),
  ).toBeNull();
  expect(recordContextSources.pack_handoff).toContain(packHandoffStore);
  sterilePackStore.write({ ...sterilePackStore.read(), rows: [] });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
});
