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
  linenStore,
  linenRepository,
  linenFor,
} from "../../apps/care/web/src/features/support/linen-repository";
import { stockStore } from "../../apps/care/web/src/features/stock/local-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import {
  linenComparison,
  latestLinenReceipts,
  type LinenMovementInput,
  type LinenActivityInput,
} from "../../packages/contracts/care/src/linen-view";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  initial = structuredClone(linenStore.read());
const input: LinenMovementInput = {
  itemDescription: "Cotton Sheets",
  fromContext: "Laundry",
  toContext: "North Clinic",
  conditionContext: "Source describes cleaned linen; no quality certification",
  quantity: "8",
  unitText: "Pieces",
  quantityContext: "Eight individual sheets reported dispatched",
  sourceName: "Laundry Desk",
  sourceTimingText: "Dispatch reported December 2; exact time unknown",
  evidence: "Fictional dispatch note",
};
const receipt: LinenActivityInput = {
  kind: "receipt",
  scopeText: "Partial receipt reported at receiving desk",
  portionReference: "PART-A",
  quantity: "6",
  unitText: "Pieces",
  quantityContext: "Six individual sheets reported",
  receivingContext: "North reception desk",
  sourceName: "Rohan",
  sourceTimingText: "Receipt reported later on December 2",
  evidence: "Fictional receiving note",
  documentIds: [],
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  linenStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
it("retains dispatch without inventing receipt or an unprovided quantity unit", () => {
  const original = linenRepository.record(input, context, "dispatch");
  expect(linenComparison(original).received).toBeUndefined();
  expect(linenComparison(original).difference).toBeUndefined();
  const unlabelled = linenRepository.record(
    {
      ...input,
      unitText: undefined,
      quantityContext: "Source gave the number eight but no unit",
    },
    context,
    "unlabelled",
  );
  expect(unlabelled.quantity).toBe("8");
  expect(unlabelled.unitText).toBeUndefined();
  expect(linenComparison(unlabelled).label).toBe("Comparison Not Established");
});
it("replaces a corrected receipt observation without adding its quantity twice", () => {
  let row = linenRepository.record(input, context, "dispatch");
  row = linenRepository.activity(row.publicId, receipt, 0, context, "receipt");
  expect(linenComparison(row)).toMatchObject({
    received: "6",
    difference: "2",
    label: "Receipt Difference",
  });
  const prior = row.events[0]!;
  row = linenRepository.activity(
    row.publicId,
    {
      ...receipt,
      kind: "receipt_correction",
      previousEventId: prior.publicId,
      quantity: "8",
      quantityContext: "Corrected receiving count for the same portion",
    },
    1,
    context,
    "correct",
  );
  expect(row.events[0]).toEqual(prior);
  expect(latestLinenReceipts(row)).toHaveLength(1);
  expect(linenComparison(row)).toMatchObject({
    received: "8",
    difference: "0",
    label: "Source Quantities Agree",
  });
  expect(() =>
    linenRepository.activity(
      row.publicId,
      {
        ...receipt,
        kind: "receipt_correction",
        previousEventId: prior.publicId,
      },
      2,
      context,
      "old-basis",
    ),
  ).toThrow("Latest Observation");
});
it("allows different receipt portions but blocks a second observation masquerading as a new same portion", () => {
  let row = linenRepository.record(input, context, "dispatch");
  row = linenRepository.activity(row.publicId, receipt, 0, context, "a");
  expect(() =>
    linenRepository.activity(row.publicId, receipt, 1, context, "duplicate-a"),
  ).toThrow("Portion Already Recorded");
  row = linenRepository.activity(
    row.publicId,
    { ...receipt, portionReference: "PART-B", quantity: "2" },
    1,
    context,
    "b",
  );
  expect(linenComparison(row)).toMatchObject({
    received: "8",
    difference: "0",
  });
});
it("does not combine pieces and kilograms, unknown quantities or unlabelled receipt units", () => {
  for (const [index, change] of [
    { unitText: "Kilograms" },
    { quantity: undefined },
    { unitText: undefined },
  ].entries()) {
    const row = linenRepository.record(input, context, "dispatch-" + index),
      received = linenRepository.activity(
        row.publicId,
        { ...receipt, ...change },
        0,
        context,
        "receipt-" + index,
      );
    expect(linenComparison(received).label).toBe("Comparison Not Established");
    expect(linenComparison(received).received).toBeUndefined();
  }
});
it("preserves dispatch quantity correction lineage and keeps earlier original context", () => {
  let row = linenRepository.record(input, context, "dispatch");
  row = linenRepository.activity(row.publicId, receipt, 0, context, "receipt");
  const correction: LinenActivityInput = {
    kind: "dispatch_correction",
    scopeText: "Corrected dispatch count",
    previousEventId: "original",
    quantity: "10",
    unitText: "Pieces",
    quantityContext: "Source corrected number of individual sheets",
    sourceName: "Laundry Desk",
    sourceTimingText: "Later correction",
    evidence: "Fictional dispatch correction",
    documentIds: [],
  };
  row = linenRepository.activity(
    row.publicId,
    correction,
    1,
    context,
    "correct",
  );
  expect(row.quantity).toBe("8");
  expect(linenComparison(row)).toMatchObject({
    dispatch: "10",
    received: "6",
    difference: "4",
  });
  expect(() =>
    linenRepository.activity(
      row.publicId,
      correction,
      2,
      context,
      "wrong-basis",
    ),
  ).toThrow("Latest Dispatch Quantity Basis");
});
it("does not turn matching counts into quality acceptance, stock availability or bed readiness", () => {
  const stock = structuredClone(stockStore.read()),
    hospital = structuredClone(hospitalStore.read());
  let row = linenRepository.record(input, context, "dispatch");
  row = linenRepository.activity(
    row.publicId,
    { ...receipt, quantity: "8" },
    0,
    context,
    "receipt",
  );
  row = linenRepository.activity(
    row.publicId,
    {
      kind: "quality_report",
      scopeText: "A stain is reported despite agreeing counts",
      sourceName: "Receiving Desk",
      sourceTimingText: "Later observation",
      evidence: "Fictional quality note",
      documentIds: [],
    },
    1,
    context,
    "quality",
  );
  expect(linenComparison(row).label).toBe("Source Quantities Agree");
  expect(row.events.at(-1)?.kind).toBe("quality_report");
  expect(stockStore.read()).toEqual(stock);
  expect(hospitalStore.read()).toEqual(hospital);
});
it("replays once and rejects stale, cross-site and unauthorised source activity", () => {
  const row = linenRepository.record(input, context, "dispatch");
  expect(linenRepository.record(input, context, "dispatch")).toEqual(row);
  const received = linenRepository.activity(
    row.publicId,
    receipt,
    0,
    context,
    "receipt",
  );
  expect(
    linenRepository.activity(row.publicId, receipt, 0, context, "receipt"),
  ).toEqual(received);
  expect(() =>
    linenRepository.activity(
      row.publicId,
      { ...receipt, portionReference: "PART-B" },
      0,
      context,
      "stale",
    ),
  ).toThrow("Linen Work Changed");
  expect(
    linenFor(linenStore.read(), { ...context, facilityId: "hospital" }),
  ).toEqual([]);
  expect(() =>
    linenRepository.activity(
      row.publicId,
      receipt,
      1,
      { ...context, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow("Not Found");
  expect(() =>
    linenRepository.record(input, { ...context, actorId: "doctor" }, "doctor"),
  ).toThrow("Not Available");
});
it("leaves overflowed quantity comparisons unestablished instead of rounding or throwing", () => {
  let row = linenRepository.record(
    { ...input, quantity: "999999999999999999" },
    context,
    "dispatch",
  );
  row = linenRepository.activity(
    row.publicId,
    { ...receipt, quantity: "999999999999999999" },
    0,
    context,
    "a",
  );
  row = linenRepository.activity(
    row.publicId,
    { ...receipt, portionReference: "PART-B", quantity: "999999999999999999" },
    1,
    context,
    "b",
  );
  expect(() => linenComparison(row)).not.toThrow();
  expect(linenComparison(row).label).toBe("Comparison Not Established");
});

it("explains unestablished comparisons without calling supplied incompatible counts unrecorded", () => {
  const row = linenRepository.record(input, context, "dispatch");
  expect(linenComparison(row).reason).toBe("No Receipt Observation Recorded");
  const received = linenRepository.activity(
    row.publicId,
    { ...receipt, unitText: "Kilograms" },
    0,
    context,
    "receipt",
  );
  expect(linenComparison(received)).toMatchObject({
    label: "Comparison Not Established",
    reason: "Different Source Units",
    received: undefined,
  });
  expect(received.events[0]?.quantity).toBe("6");
});

it("uses the linen movement as scoped nonpatient context without changing original dispatch facts", () => {
  const first = linenRepository.record(input, context, "dispatch");
  linenRepository.activity(first.publicId, receipt, 0, context, "receipt");
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "support.linenReceipts",
    { movement: first.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe("Cotton Sheets");
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(nav.sections.map((s) => s.key)).toEqual([
    "support.linenMovement",
    "support.linenDispatch",
    "support.linenReceipts",
    "support.linenHistory",
  ]);
  expect(recordContextSources.linen_movement).toEqual([linenStore]);
  const saved = linenStore.read().rows[0]!;
  expect(saved.quantity).toBe(first.quantity);
  expect(saved.unitText).toBe(first.unitText);
  expect(saved.sourceTimingText).toBe(first.sourceTimingText);
});
