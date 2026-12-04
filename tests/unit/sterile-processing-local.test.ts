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
  sterileSupplyRepository,
  sterileSetStore,
  sterilePackStore,
} from "../../apps/care/web/src/features/support/sterile-supply-repository";
import {
  sterileProcessingRepository as repository,
  sterileCycleStore,
  packDispositionStore,
  sterileCyclesFor,
  packDispositionsFor,
} from "../../apps/care/web/src/features/support/sterile-processing-repository";
import {
  packDispositionReview,
  sterileCycleSchema,
  packDispositionSchema,
  type SterileCycleInput,
  type PackDispositionInput,
} from "../../packages/contracts/care/src/sterile-processing-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const source = {
  sourceName: "CSSD source coordinator",
  sourceTimingText: "Reported this morning; exact source time unknown",
  evidence: "Fictional source account",
};
const stores = [
  sterileSetStore,
  sterilePackStore,
  sterileCycleStore,
  packDispositionStore,
] as const;
const initial = stores.map((store) => structuredClone(store.read()));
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
      packIdentityContext: "One physical labelled pack",
      contentsVerificationContext:
        "Source describes contents; conformity unknown",
      custodyContext: "CSSD source desk",
    },
    context,
    "pack",
  );
}
function cycleInput(packId: string): SterileCycleInput {
  return {
    ...source,
    packIds: [packId],
    processingOrganisation: "Savera CSSD",
    processingContext: "Source processing account; not independently verified",
    sourceResult: "reported_interrupted",
  };
}
function statement(
  packId: string,
  cycleId?: string,
  cycleVersion?: number,
): PackDispositionInput {
  return {
    ...source,
    packId,
    cycleId,
    cycleVersion,
    sourceCycleContext: "Source account for this pack",
    decisionContext:
      "Source coordinator relays documented decision; authority not established",
    disposition: "released",
  };
}
it("captures exact physical-pack contents independently from completion and source disposition", () => {
  const pack = physicalPack(),
    cycle = repository.saveCycle(cycleInput(pack.publicId), context, "cycle");
  expect(
    cycle.versions[0]?.packSnapshots[0]?.contentsSnapshot[0]?.quantity,
  ).toBe("2");
  expect(cycle.versions[0]?.packSnapshots[0]?.setVersion).toBe(1);
  expect(packDispositionStore.read().rows).toHaveLength(0);
  expect(pack).not.toHaveProperty("sterile");
  expect(cycle).not.toHaveProperty("released");
});
it("retains contradictory source release against interrupted processing as reviewable evidence", () => {
  const pack = physicalPack(),
    cycle = repository.saveCycle(cycleInput(pack.publicId), context, "cycle"),
    row = repository.recordDisposition(
      statement(pack.publicId, cycle.publicId, 1),
      0,
      context,
      "release",
    );
  expect(row.cycleResultAtCapture).toBe("reported_interrupted");
  expect(packDispositionReview(row, [cycle])).toContain(
    "Release And Cycle Statements Need Review",
  );
  expect(row).not.toHaveProperty("canUse");
});
it("preserves earlier statements and detects newer versions even when their recorded timestamps are equal", () => {
  vi.useFakeTimers();
  try {
    vi.setSystemTime(new Date("2026-12-02T10:00:00Z"));
    const pack = physicalPack(),
      input = cycleInput(pack.publicId),
      first = repository.saveCycle(input, context, "cycle"),
      row = repository.recordDisposition(
        statement(pack.publicId, first.publicId, 1),
        0,
        context,
        "release",
      );
    const newer = repository.saveCycle(
      { ...input, sourceResult: "reported_completed" },
      context,
      "revision",
      {
        id: first.publicId,
        expectedVersion: 1,
        reason: "Later source clarification",
      },
    );
    expect(newer.versions[0]?.recordedAt).toBe(newer.versions[1]?.recordedAt);
    expect(packDispositionReview(row, [newer])).toEqual(
      expect.arrayContaining([
        "Newer Cycle Version Available",
        "Newer Recorded Processing Evidence",
        "Release And Cycle Statements Need Review",
      ]),
    );
    const next = repository.recordDisposition(
      statement(pack.publicId, first.publicId, 2),
      1,
      context,
      "release2",
    );
    expect(packDispositionReview(next, [newer])).toEqual([]);
    expect(packDispositionStore.read().rows[0]).toEqual(row);
    expect(newer.versions[0]).toEqual(first.versions[0]);
    expect(sterilePackStore.read().rows[0]).toEqual(pack);
  } finally {
    vi.useRealTimers();
  }
});
it("allows meaningful unlinked source disposition without fabricating a cycle and retains future evidence notices", () => {
  const pack = physicalPack(),
    row = repository.recordDisposition(
      statement(pack.publicId),
      0,
      context,
      "source",
    );
  expect(row.cycleId).toBeUndefined();
  expect(packDispositionReview(row, [])).toEqual([
    "Processing Evidence Not Linked",
  ]);
  const cycle = repository.saveCycle(
    cycleInput(pack.publicId),
    context,
    "later",
  );
  expect(packDispositionReview(row, [cycle])).toContain(
    "Newer Recorded Processing Evidence",
  );
});
it("replays saves once and rejects stale cycle editors and disposition counts", () => {
  const pack = physicalPack(),
    input = cycleInput(pack.publicId),
    cycle = repository.saveCycle(input, context, "cycle");
  expect(repository.saveCycle(input, context, "cycle")).toEqual(cycle);
  const data = statement(pack.publicId, cycle.publicId, 1),
    row = repository.recordDisposition(data, 0, context, "statement");
  expect(repository.recordDisposition(data, 0, context, "statement")).toEqual(
    row,
  );
  expect(() => repository.recordDisposition(data, 0, context, "stale")).toThrow(
    "Disposition Changed",
  );
  repository.saveCycle(input, context, "revision", {
    id: cycle.publicId,
    expectedVersion: 1,
    reason: "Source clarification",
  });
  expect(() =>
    repository.saveCycle(input, context, "stale-cycle", {
      id: cycle.publicId,
      expectedVersion: 1,
      reason: "Old editor",
    }),
  ).toThrow("Record Changed");
  expect(sterileCycleStore.read().rows).toHaveLength(1);
  expect(packDispositionStore.read().rows).toHaveLength(1);
});
it("rejects unavailable pack/version/site and fixture duties without broadening read scope", () => {
  const pack = physicalPack(),
    cycle = repository.saveCycle(cycleInput(pack.publicId), context, "cycle");
  expect(() =>
    repository.recordDisposition(
      statement(pack.publicId, cycle.publicId, 99),
      0,
      context,
      "bad-version",
    ),
  ).toThrow("Cycle Version Does Not Include");
  expect(() =>
    repository.saveCycle(
      cycleInput(pack.publicId),
      { ...context, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow("Physical Pack Not Found");
  expect(() =>
    repository.recordDisposition(
      statement(pack.publicId),
      0,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow("Not Available");
  expect(
    sterileCyclesFor(sterileCycleStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(
    packDispositionsFor(packDispositionStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
});
it("requires unique pack membership and paired source references without requiring fabricated machine or timestamps", () => {
  const input = cycleInput("SPK-1");
  expect(sterileCycleSchema.safeParse(input).success).toBe(true);
  expect(
    sterileCycleSchema.safeParse({ ...input, packIds: ["SPK-1", "SPK-1"] })
      .success,
  ).toBe(false);
  expect(
    sterileCycleSchema.safeParse({ ...input, sourceCycleReference: "SOURCE-1" })
      .success,
  ).toBe(false);
  expect(
    packDispositionSchema.safeParse({ ...statement("SPK-1"), cycleId: "SCY-1" })
      .success,
  ).toBe(false);
  expect(
    packDispositionSchema.safeParse({
      ...statement("SPK-1"),
      decisionContext: "",
    }).success,
  ).toBe(false);
});

it("resolves exact cycle evidence and keeps disposition details within their actual pack context", () => {
  const pack = physicalPack(),
    cycle = repository.saveCycle(
      {
        ...cycleInput(pack.publicId),
        sourceCycleReference: "CYCLE-A",
        referenceIssuer: "CSSD",
      },
      context,
      "cycle",
    );
  repository.saveCycle(
    {
      ...cycleInput(pack.publicId),
      processingOrganisation: "Revised CSSD",
      sourceResult: "reported_failed",
    },
    context,
    "revise",
    {
      id: cycle.publicId,
      expectedVersion: 1,
      reason: "Revised source evidence",
    },
  );
  const disposition = repository.recordDisposition(
    statement(pack.publicId, cycle.publicId, 1),
    0,
    context,
    "release",
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = (version: string) =>
    pageRegistry.recordNavigation(
      "support.sterileCycleVersion",
      { cycle: cycle.publicId, version },
      display,
    )!;
  expect(resolveWorkspaceRecord(nav("1"), context)?.name).toBe(
    "CYCLE-A · Version 1",
  );
  expect(resolveWorkspaceRecord(nav("2"), context)?.name).toBe(
    "Revised CSSD · Version 2",
  );
  expect(resolveWorkspaceRecord(nav("01"), context)).toBeNull();
  expect(
    resolveWorkspaceRecord(nav("1"), { ...context, facilityId: "jaipur" }),
  ).toBeNull();
  const accountNav = pageRegistry.recordNavigation(
    "support.packDisposition",
    { disposition: disposition.publicId },
    display,
  )!;
  const resolved = resolveWorkspaceRecord(accountNav, context);
  expect(resolved?.ownerHref).toBe(
    pageRegistry.build("support.sterilePack", { pack: pack.publicId }),
  );
  expect(resolved?.sections.find((s) => s.active)?.key).toBe(
    "support.sterilePackDispositions",
  );
  expect(
    resolveWorkspaceRecord(accountNav, { ...context, facilityId: "jaipur" }),
  ).toBeNull();
  expect(recordContextSources.sterile_cycle_version).toContain(
    sterileCycleStore,
  );
  expect(sterileCycleStore.read().rows[0]?.versions[0]).toEqual(
    cycle.versions[0],
  );
});
