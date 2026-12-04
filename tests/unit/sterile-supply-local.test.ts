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
  sterileSetStore,
  sterilePackStore,
  sterileSetsFor,
  sterilePacksFor,
  sterileSupplyRepository,
} from "../../apps/care/web/src/features/support/sterile-supply-repository";
import {
  sterileSetSchema,
  sterilePackSchema,
  type SterileSetInput,
  type SterilePackInput,
} from "../../packages/contracts/care/src/sterile-supply-view";
import { stockStore } from "../../apps/care/web/src/features/stock/local-repository";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  sets = structuredClone(sterileSetStore.read()),
  packs = structuredClone(sterilePackStore.read());
const input: SterileSetInput = {
  name: "Basic Examination Set",
  sourceSetReference: "SET-A",
  referenceIssuer: "Source CSSD Desk",
  contentsContext:
    "Described source contents version; not assembled or processed evidence",
  contents: [
    {
      itemDescription: "Instrument A",
      quantity: "2",
      unitText: "Items",
      quantityContext: "Two source-described instruments",
    },
  ],
  sourceName: "CSSD Coordinator",
  sourceTimingText: "Definition supplied this week",
  evidence: "Fictional contents list",
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  sterileSetStore.write(structuredClone(sets));
  sterilePackStore.write(structuredClone(packs));
});
afterEach(() => vi.unstubAllGlobals());
function packInput(setId: string, setVersion = 1): SterilePackInput {
  return {
    setId,
    setVersion,
    packIdentityContext:
      "One reported physical pack; source label not supplied",
    contentsVerificationContext:
      "Source describes intended contents; conformity not independently established",
    custodyContext: "Reported held at CSSD desk",
    sourceName: "CSSD Technician",
    sourceTimingText: "Pack described this morning",
    evidence: "Fictional pack account",
  };
}
it("keeps a physical pack distinct from its contents definition and any processing or release fact", () => {
  const stock = structuredClone(stockStore.read()),
    set = sterileSupplyRepository.saveSet(input, context, "set"),
    pack = sterileSupplyRepository.recordPack(
      packInput(set.publicId),
      context,
      "pack",
    );
  expect(pack.setId).toBe(set.publicId);
  expect(pack.contentsSnapshot).toEqual(input.contents);
  expect(pack.sourcePackReference).toBeUndefined();
  expect(pack).not.toHaveProperty("released");
  expect(pack).not.toHaveProperty("sterile");
  expect(stockStore.read()).toEqual(stock);
});
it("preserves a pack's exact earlier contents when a new set version changes quantities", () => {
  const set = sterileSupplyRepository.saveSet(input, context, "set"),
    pack = sterileSupplyRepository.recordPack(
      packInput(set.publicId),
      context,
      "pack",
    );
  const revised = sterileSupplyRepository.saveSet(
    { ...input, contents: [{ ...input.contents[0]!, quantity: "3" }] },
    context,
    "revise",
    { id: set.publicId, expectedVersion: 1, reason: "Source contents changed" },
  );
  expect(revised.versions).toHaveLength(2);
  expect(revised.versions[0]).toEqual(set.versions[0]);
  expect(sterilePackStore.read().rows[0]).toEqual(pack);
  expect(pack.setVersion).toBe(1);
  expect(pack.contentsSnapshot[0]?.quantity).toBe("2");
  const newer = sterileSupplyRepository.recordPack(
    packInput(set.publicId, 2),
    context,
    "new-pack",
  );
  expect(newer.contentsSnapshot[0]?.quantity).toBe("3");
  expect(newer.publicId).not.toBe(pack.publicId);
});
it("replays set and pack saves without creating duplicate definitions or packs", () => {
  const set = sterileSupplyRepository.saveSet(input, context, "set");
  expect(sterileSupplyRepository.saveSet(input, context, "set")).toEqual(set);
  const pack = sterileSupplyRepository.recordPack(
    packInput(set.publicId),
    context,
    "pack",
  );
  expect(
    sterileSupplyRepository.recordPack(
      packInput(set.publicId),
      context,
      "pack",
    ),
  ).toEqual(pack);
  expect(sterileSetStore.read().rows).toHaveLength(1);
  expect(sterilePackStore.read().rows).toHaveLength(1);
});
it("rejects stale revisions, missing reasons and unavailable set versions", () => {
  const set = sterileSupplyRepository.saveSet(input, context, "set");
  expect(() =>
    sterileSupplyRepository.saveSet(input, context, "no-reason", {
      id: set.publicId,
      expectedVersion: 1,
      reason: " ",
    }),
  ).toThrow("Change Reason");
  sterileSupplyRepository.saveSet(input, context, "revision", {
    id: set.publicId,
    expectedVersion: 1,
    reason: "New source context",
  });
  expect(() =>
    sterileSupplyRepository.saveSet(input, context, "stale", {
      id: set.publicId,
      expectedVersion: 1,
      reason: "Old draft",
    }),
  ).toThrow("Record Changed");
  expect(() =>
    sterileSupplyRepository.recordPack(
      packInput(set.publicId, 99),
      context,
      "missing",
    ),
  ).toThrow("Set Version Not Found");
});
it("retains unlabelled source quantities but requires their meaningful context and paired references", () => {
  expect(
    sterileSetSchema.safeParse({
      ...input,
      contents: [
        {
          itemDescription: "Unlabelled source item",
          quantity: "2",
          quantityContext: "Source gave number two without a unit",
        },
      ],
    }).success,
  ).toBe(true);
  expect(sterileSetSchema.safeParse({ ...input, contents: [] }).success).toBe(
    false,
  );
  expect(
    sterileSetSchema.safeParse({ ...input, referenceIssuer: undefined })
      .success,
  ).toBe(false);
  expect(
    sterilePackSchema.safeParse({
      ...packInput("SET-1"),
      sourcePackReference: "PACK-A",
    }).success,
  ).toBe(false);
});
it("keeps sets and physical packs inside their source clinic and fixture duties", () => {
  const set = sterileSupplyRepository.saveSet(input, context, "set");
  sterileSupplyRepository.recordPack(packInput(set.publicId), context, "pack");
  expect(
    sterileSetsFor(sterileSetStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(
    sterilePacksFor(sterilePackStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(() =>
    sterileSupplyRepository.recordPack(
      packInput(set.publicId),
      { ...context, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow("Not Found");
  expect(() =>
    sterileSupplyRepository.saveSet(
      input,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow("Not Available");
});

it("resolves exact historical contents without borrowing a newer title or another clinic", () => {
  const original = sterileSupplyRepository.saveSet(input, context, "original");
  sterileSupplyRepository.saveSet(
    { ...input, name: "Revised Examination Set" },
    context,
    "revised",
    {
      id: original.publicId,
      expectedVersion: 1,
      reason: "Changed source name",
    },
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = (version: string) =>
    pageRegistry.recordNavigation(
      "support.sterileSetVersion",
      { set: original.publicId, version },
      display,
    )!;
  expect(resolveWorkspaceRecord(nav("1"), context)?.name).toBe(
    "Basic Examination Set · Version 1",
  );
  expect(resolveWorkspaceRecord(nav("2"), context)?.name).toBe(
    "Revised Examination Set · Version 2",
  );
  expect(resolveWorkspaceRecord(nav("01"), context)).toBeNull();
  expect(resolveWorkspaceRecord(nav("99"), context)).toBeNull();
  expect(
    resolveWorkspaceRecord(nav("1"), { ...context, facilityId: "jaipur" }),
  ).toBeNull();
  expect(recordContextSources.sterile_set_version).toContain(sterileSetStore);
  expect(sterileSetStore.read().rows[0]?.versions[0]).toEqual(
    original.versions[0],
  );
});

it("resolves a nonpatient physical pack from its captured identity and retains its original basis", () => {
  const set = sterileSupplyRepository.saveSet(input, context, "set");
  const pack = sterileSupplyRepository.recordPack(
    {
      ...packInput(set.publicId),
      sourcePackReference: "PACK-A",
      referenceIssuer: "CSSD",
    },
    context,
    "pack",
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "support.sterilePackContents",
    { pack: pack.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe("PACK-A");
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "jaipur" }),
  ).toBeNull();
  expect(recordContextSources.sterile_pack).toContain(sterilePackStore);
  expect(sterilePackStore.read().rows[0]).toEqual(pack);
});
