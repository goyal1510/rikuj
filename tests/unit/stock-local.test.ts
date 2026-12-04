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
  stockStore,
  stockRepository,
  stockBalance,
} from "../../apps/care/web/src/features/stock/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const initial = stockStore.read();
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  stockStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
const input = {
  productDescription: "Source Item A",
  locationText: "Source Counter A",
  unitText: "Source Unit",
  openingQuantity: "10",
  sourceTimingText: "Opening Count Morning",
  sourceContext: "Source Opening Count Note",
  availability: "available" as const,
  availabilityBasis: "Available Per Source Note",
};
it("preserves exact same-unit stock and replay-safe source movements without inventing pack conversions", () => {
  const holding = stockRepository.open(input, context, "opening");
  expect(stockRepository.open(input, context, "opening").publicId).toBe(
    holding.publicId,
  );
  const movement = {
    holdingId: holding.publicId,
    direction: "out" as const,
    quantity: "0.1",
    unitText: holding.unitText,
    purpose: "department_issue" as const,
    sourceParty: "Source Store",
    sourceTimingText: "Source Morning",
    sourceContext: "Source Issue Note",
  };
  stockRepository.movement(movement, context, "issue");
  stockRepository.movement(movement, context, "issue");
  stockRepository.movement({ ...movement, quantity: "0.2" }, context, "issue2");
  expect(stockBalance(holding, stockStore.read().movements)).toBe("9.7");
  expect(stockStore.read().movements).toHaveLength(2);
  expect(() =>
    stockRepository.movement(
      { ...movement, unitText: "Pack" },
      context,
      "pack",
    ),
  ).toThrow(/No Pack Conversion/);
  expect(() =>
    stockRepository.movement({ ...movement, quantity: "0" }, context, "zero"),
  ).toThrow();
  expect(() =>
    stockRepository.movement(
      { ...movement, quantity: "0.3" },
      context,
      "issue",
    ),
  ).toThrow(/Different Stock Details/);
});
it("keeps a negative reported balance visible and reconciles it with a source reversal without deleting history or inferring a physical return", () => {
  const holding = stockRepository.open(input, context, "opening");
  const original = stockRepository.movement(
    {
      holdingId: holding.publicId,
      direction: "out",
      quantity: "12",
      unitText: holding.unitText,
      purpose: "other",
      sourceParty: "Source Store",
      sourceTimingText: "Source Noon",
      sourceContext: "Source Account Exceeds Recorded Opening",
    },
    context,
    "out",
  );
  expect(stockBalance(holding, stockStore.read().movements)).toBe("-2");
  const reversal = stockRepository.reverse(
    original.publicId,
    "Source Record Was Duplicated Elsewhere",
    "Source Supervisor",
    "Source Afternoon",
    context,
    "reverse",
  );
  expect(reversal.quantity).toBe("12");
  expect(reversal.direction).toBe("in");
  expect(reversal.purpose).toBe("count_correction");
  expect(reversal.reversesId).toBe(original.publicId);
  expect(
    stockRepository.reverse(
      original.publicId,
      "Source Record Was Duplicated Elsewhere",
      "Source Supervisor",
      "Source Afternoon",
      context,
      "reverse",
    ).publicId,
  ).toBe(reversal.publicId);
  expect(stockBalance(holding, stockStore.read().movements)).toBe("10");
  expect(stockStore.read().movements[0]).toEqual(original);
  expect(() =>
    stockRepository.reverse(
      original.publicId,
      "Competing Reversal",
      "Supervisor",
      "Later",
      context,
      "other",
    ),
  ).toThrow(/Already Has A Reversal/);
  expect(stockStore.read().movements).toHaveLength(2);
});
it("requires valid scope, actual unit and opening source, and does not merge a repeated supplier batch across different holdings", () => {
  expect(() =>
    stockRepository.open(
      { ...input, openingQuantity: "-1" },
      context,
      "negative",
    ),
  ).toThrow();
  expect(() =>
    stockRepository.open({ ...input, sourceContext: "" }, context, "no-source"),
  ).toThrow();
  const one = stockRepository.open(
    { ...input, sourceBatchReference: "SUPPLIER-LOT-A" },
    context,
    "one",
  );
  const two = stockRepository.open(
    {
      ...input,
      sourceBatchReference: "SUPPLIER-LOT-A",
      locationText: "Another Counter",
    },
    context,
    "two",
  );
  expect(one.publicId).not.toBe(two.publicId);
  expect(() =>
    stockRepository.movement(
      {
        holdingId: one.publicId,
        direction: "in",
        quantity: "1",
        unitText: one.unitText,
        purpose: "receipt",
        sourceParty: "Store",
        sourceTimingText: "Now",
        sourceContext: "Source",
      },
      { ...context, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    stockRepository.open(
      input,
      { ...context, actorId: "reception" },
      "wrong-duty",
    ),
  ).toThrow(/Not Available/);
});

it("preserves opening availability while recording scoped source-condition history and rejecting stale updates", async () => {
  const { stockAvailability } =
    await import("../../apps/care/web/src/features/stock/local-repository");
  const holding = stockRepository.open(
    {
      ...input,
      availability: "held",
      availabilityBasis: "Held Per Source Note",
    },
    context,
    "opening",
  );
  expect(stockAvailability(holding, stockStore.read().conditions)).toBe("held");
  expect(() =>
    stockRepository.condition(
      holding.publicId,
      0,
      "available",
      "",
      "Source Store",
      "Later Source Note",
      context,
      "missing",
    ),
  ).toThrow(/Basis/);
  const change = stockRepository.condition(
    holding.publicId,
    0,
    "available",
    "Available Per Later Source Release Note",
    "Source Store",
    "Later Source Note",
    context,
    "condition",
  );
  expect(
    stockRepository.condition(
      holding.publicId,
      0,
      "available",
      "Available Per Later Source Release Note",
      "Source Store",
      "Later Source Note",
      context,
      "condition",
    ).publicId,
  ).toBe(change.publicId);
  expect(stockAvailability(holding, stockStore.read().conditions)).toBe(
    "available",
  );
  expect(stockStore.read().holdings[0]!.availability).toBe("held");
  expect(stockBalance(holding, stockStore.read().movements)).toBe("10");
  expect(() =>
    stockRepository.condition(
      holding.publicId,
      0,
      "held",
      "Stale Note",
      "Store",
      "Later",
      context,
      "stale",
    ),
  ).toThrow(/Changed/);
  expect(stockStore.read().conditions).toHaveLength(1);
});

it("resolves a stock place without inventing a patient and rejects other clinic/account contexts", () => {
  const holding = stockRepository.open(input, context, "context-open"),
    before = structuredClone(stockStore.read());
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "stock.holdingMovements",
    { batch: holding.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.headerTitle).toBe(
    "Stock > Source Item A · Source Counter A > Movement History",
  );
  expect(nav.sections.map((s) => s.title)).toEqual([
    "Overview",
    "Movement History",
    "Availability",
    "Counts",
  ]);
  expect(recordContextSources.stock_holding).toEqual([stockStore]);
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
  ).toBeNull();
  expect(stockStore.read()).toEqual(before);
});
it("keeps counts and source adjustments under the exact holding's configured context", () => {
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  for (const key of [
    "stock.countForHolding",
    "stock.holdingReversal",
    "stock.holdingMovementNew",
    "stock.holdingAvailabilityNew",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { batch: "STK-1" },
      display,
    )!;
    expect(nav.family).toBe("stock_holding");
    expect(nav.recordId).toBe("STK-1");
  }
  expect(pageRegistry.build("stock.batch", { batch: "STK-1" })).toBe(
    "/stock/batches/STK-1",
  );
});
