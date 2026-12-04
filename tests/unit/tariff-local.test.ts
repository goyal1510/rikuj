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
  tariffRepository,
  tariffStore,
  tariffInput,
} from "../../apps/care/web/src/features/setup/tariff-repository";
import { directoryStore } from "../../apps/care/web/src/features/directories/local-repository";
import { tariffInputSchema } from "../../packages/contracts/care/src/tariff-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const initial = [tariffStore.read(), directoryStore.read()] as const;
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  tariffStore.write(structuredClone(initial[0]));
  directoryStore.write(structuredClone(initial[1]));
});
afterEach(() => vi.unstubAllGlobals());
it("preserves supplied and drafted versions, decimal precision, retry identity and scoped stale-write rejection", () => {
  const source = tariffStore.read().tariffs[0]!;
  const input = tariffInput(source.versions[0]!);
  input.items[0]!.unitPrice = "600.123456";
  const saved = tariffRepository.save(
    input,
    context,
    "revision",
    source.publicId,
    1,
  );
  expect(saved.versions).toHaveLength(2);
  expect(saved.versions[0]!.items[0]!.unitPrice).toBe("500.00");
  expect(saved.versions[1]!.items[0]!.unitPrice).toBe("600.123456");
  expect(saved.versions[1]!.state).toBe("draft");
  expect(
    tariffRepository.save(input, context, "revision", source.publicId, 1)
      .versions,
  ).toHaveLength(2);
  expect(() =>
    tariffRepository.save(input, context, "stale", source.publicId, 1),
  ).toThrow(/Changed/);
  expect(() =>
    tariffRepository.save(
      input,
      { ...context, facilityId: "hospital" },
      "wrong-site",
      source.publicId,
      2,
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    tariffRepository.save(
      input,
      { ...context, actorId: "doctor" },
      "doctor",
      source.publicId,
      2,
    ),
  ).toThrow();
});
it("keeps unknown prices unknown, permits distinct source bases and rejects malformed periods and price units", () => {
  const input = tariffInput(initial[0].tariffs[0]!.versions[0]!);
  input.items = [
    { targetKind: "service", targetId: "SVR-SVC-00000001" },
    {
      targetKind: "service",
      targetId: "SVR-SVC-00000001",
      unitPrice: "0.00",
      priceUnit: "Review",
      sourceItemCode: "R",
    },
  ];
  const saved = tariffRepository.save(input, context, "unknown");
  expect(saved.versions[0]!.items[0]!.unitPrice).toBeUndefined();
  expect(saved.versions[0]!.items[1]!.unitPrice).toBe("0.00");
  expect(
    tariffInputSchema.safeParse({
      ...input,
      openEnded: false,
      effectiveUntil: input.effectiveFrom,
    }).success,
  ).toBe(false);
  expect(
    tariffInputSchema.safeParse({
      ...input,
      items: [{ ...input.items[1], priceUnit: undefined }],
    }).success,
  ).toBe(false);
  expect(() =>
    tariffRepository.save(
      { ...input, items: [input.items[0]!, input.items[0]!] },
      context,
      "duplicate",
    ),
  ).toThrow(/Same Rate Basis/);
});

it("keeps exact tariff names and prices separate from a later draft and another clinic", () => {
  const original = tariffStore.read().tariffs[0]!,
    source = original.versions[0]!;
  const input = tariffInput(source);
  input.name = "Revised Consultation Tariff";
  input.items[0]!.unitPrice = "650.00";
  tariffRepository.save(
    input,
    context,
    "revised",
    original.publicId,
    source.version,
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = (version: string) =>
    pageRegistry.recordNavigation(
      "admin.rateVersion",
      { tariff: original.publicId, version },
      display,
    )!;
  expect(resolveWorkspaceRecord(nav("1"), context)?.name).toBe(
    "Clinic Service Tariff · Version 1",
  );
  expect(resolveWorkspaceRecord(nav("2"), context)?.name).toBe(
    "Revised Consultation Tariff · Version 2",
  );
  expect(resolveWorkspaceRecord(nav("01"), context)).toBeNull();
  expect(resolveWorkspaceRecord(nav("99"), context)).toBeNull();
  expect(
    resolveWorkspaceRecord(nav("1"), { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(recordContextSources.tariff_version).toContain(tariffStore);
  expect(tariffStore.read().tariffs[0]?.versions[0]).toEqual(source);
});
