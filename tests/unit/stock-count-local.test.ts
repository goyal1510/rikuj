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
  stockCountStore,
  stockCountRepository,
  countDifference,
} from "../../apps/care/web/src/features/stock/count-repository";
import {
  stockStore,
  stockRepository,
} from "../../apps/care/web/src/features/stock/local-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const initial = [
  stockCountStore.read(),
  stockStore.read(),
  financeStore.read(),
] as const;
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  stockCountStore.write(structuredClone(initial[0]));
  stockStore.write(structuredClone(initial[1]));
  financeStore.write(structuredClone(initial[2]));
});
afterEach(() => vi.unstubAllGlobals());
function setup() {
  return stockRepository.open(
    {
      productDescription: "Source Material",
      locationText: "North Counter",
      unitText: "Piece",
      openingQuantity: "10",
      sourceTimingText: "Opening Source",
      sourceContext: "Count Source",
      availability: "held",
      availabilityBasis: "Source Hold",
    },
    context,
    "opening",
  );
}
const source = {
  countedQuantity: "7",
  countedUnit: "Piece",
  scopeBasis: "Specific Source Holding",
  sourceParty: "Source Counter",
  sourceTimingText: "Later Source Count",
  evidence: "Physical Count Sheet",
};
it("captures a count and comparison basis without adjusting stock, availability or money, with replay protection", () => {
  const holding = setup();
  const stock = stockStore.read(),
    money = financeStore.read();
  const input = { ...source, holdingId: holding.publicId };
  const row = stockCountRepository.record(input, context, "count");
  expect(row.comparison.quantity).toBe("10");
  expect(row.comparison.movementIds).toEqual([]);
  expect(countDifference(row)).toEqual({ quantity: "-3", label: "-3 Piece" });
  expect(stockCountRepository.record(input, context, "count")).toEqual(row);
  expect(stockCountStore.read().counts).toHaveLength(1);
  expect(() =>
    stockCountRepository.record(
      { ...input, countedQuantity: "8" },
      context,
      "count",
    ),
  ).toThrow(/Different Stock Count/);
  expect(stockStore.read()).toEqual(stock);
  expect(financeStore.read()).toEqual(money);
});
it("preserves original count and captured balance when later source movements and corrected evidence arrive", () => {
  const holding = setup();
  const row = stockCountRepository.record(
    { ...source, holdingId: holding.publicId },
    context,
    "count",
  );
  stockRepository.movement(
    {
      holdingId: holding.publicId,
      direction: "out",
      quantity: "2",
      unitText: "Piece",
      purpose: "department_issue",
      sourceParty: "Source Stores",
      sourceTimingText: "After Count Record",
      sourceContext: "Separate Issue Evidence",
    },
    context,
    "movement",
  );
  expect(stockCountStore.read().counts[0]!.comparison.quantity).toBe("10");
  expect(() =>
    stockCountRepository.record(
      { ...source, holdingId: holding.publicId, correctionOf: row.publicId },
      context,
      "missing-reason",
    ),
  ).toThrow(/Why/);
  const correction = stockCountRepository.record(
    {
      ...source,
      countedQuantity: "8",
      holdingId: holding.publicId,
      correctionOf: row.publicId,
      changeReason: "Corrected Source Transcription",
    },
    context,
    "correction",
  );
  expect(correction.comparison.quantity).toBe("8");
  expect(correction.comparison.movementIds).toHaveLength(1);
  expect(stockCountStore.read().counts[0]).toEqual(row);
  expect(() =>
    stockCountRepository.record(
      {
        ...source,
        holdingId: holding.publicId,
        correctionOf: row.publicId,
        changeReason: "Competing",
      },
      context,
      "competing",
    ),
  ).toThrow(/Already Has A Correction/);
});
it("keeps unlike count units unconverted, permits an actual zero count, and rejects other-site holding access", () => {
  const holding = setup();
  const row = stockCountRepository.record(
    {
      ...source,
      holdingId: holding.publicId,
      countedQuantity: "0",
      countedUnit: "Carton",
    },
    context,
    "unlike",
  );
  expect(countDifference(row).quantity).toBeUndefined();
  expect(countDifference(row).label).toMatch(/Units Differ/);
  expect(() =>
    stockCountRepository.record(
      { ...source, holdingId: holding.publicId },
      { ...context, facilityId: "hospital" },
      "other-site",
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    stockCountRepository.record(
      { ...source, holdingId: holding.publicId, countedQuantity: "-1" },
      context,
      "negative",
    ),
  ).toThrow();
});

it("keeps captured count context readable when the live holding is unavailable without leaking another clinic", () => {
  const holding = setup(),
    row = stockCountRepository.record(
      { ...source, holdingId: holding.publicId },
      context,
      "context-count",
    );
  const before = structuredClone(stockCountStore.read());
  const nav = pageRegistry.recordNavigation(
    "stock.countHistory",
    { count: row.publicId },
    {
      capabilities: displayCapabilities(context.actorId),
      modules: enabledModules(context.facilityId),
    },
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.headerTitle).toBe(
    "Stock Counts > Source Material · 7 Piece > Evidence History",
  );
  expect(nav.sections.map((s) => s.title)).toEqual([
    "Count",
    "Evidence History",
  ]);
  stockStore.write({ ...stockStore.read(), holdings: [] });
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    "Source Count · 7 Piece",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
  ).toBeNull();
  expect(stockCountStore.read()).toEqual(before);
  expect(row.comparison.quantity).toBe("10");
  expect(recordContextSources.stock_count).toEqual([
    stockCountStore,
    stockStore,
  ]);
});
it("attaches correction capture to this count without treating it as a stock movement", () => {
  const nav = pageRegistry.recordNavigation(
    "stock.countCorrection",
    { count: "CNT-1" },
    {
      capabilities: displayCapabilities(context.actorId),
      modules: enabledModules(context.facilityId),
    },
  )!;
  expect(nav.family).toBe("stock_count");
  expect(nav.recordId).toBe("CNT-1");
  expect(pageRegistry.build("stock.countDetail", { count: "CNT-1" })).toBe(
    "/stock/counts/CNT-1",
  );
});
