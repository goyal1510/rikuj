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
  wasteStore,
  wasteRepository,
  wasteFor,
} from "../../apps/care/web/src/features/support/waste-repository";
import { stockStore } from "../../apps/care/web/src/features/stock/local-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import {
  wasteComparison,
  wasteEvidenceSummary,
  wasteActivitySchema,
  type WasteHandoverInput,
  type WasteActivityInput,
} from "../../packages/contracts/care/src/waste-view";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  initial = structuredClone(wasteStore.read());
const input: WasteHandoverInput = {
  categoryContext: "Category stated by source; classification not verified",
  collectionPoint: "North collection point",
  operatorContext: "Reported Waste Operator",
  destinationContext: "Reported receiving facility",
  generatingPeriodContext:
    "Source describes previous-day generation; exact period unknown",
  countQuantity: "3",
  countUnit: "Containers",
  massQuantity: "10",
  massUnit: "Kilograms",
  measurementContext:
    "Three containers and ten kilograms recorded independently",
  sourceName: "Site Coordinator",
  sourceTimingText: "Handover reported this morning",
  evidence: "Fictional collection handover account",
};
const receipt: WasteActivityInput = {
  kind: "destination_receipt",
  scopeText: "Receiving site reports this consignment",
  receivingContext: "Receiving Facility Desk",
  receiptScope: "whole_consignment",
  countQuantity: "3",
  countUnit: "Containers",
  massQuantity: "8",
  massUnit: "Kilograms",
  measurementContext:
    "Reported receipt count and mass; methods not independently verified",
  sourceName: "Receiving Facility Clerk",
  sourceTimingText: "Receipt reported later today",
  evidence: "Fictional source receipt",
  documentIds: [],
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  wasteStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
it("does not treat collection acknowledgement as destination receipt or treatment", () => {
  let row = wasteRepository.record(input, context, "handover");
  row = wasteRepository.activity(
    row.publicId,
    {
      kind: "collection_ack",
      scopeText: "Collector acknowledged at hospital collection point",
      sourceName: "Collector",
      sourceTimingText: "Collection acknowledgement",
      evidence: "Fictional gate note",
      documentIds: [],
    },
    0,
    context,
    "ack",
  );
  expect(wasteComparison(row).mass.direction).toBeUndefined();
  expect(wasteComparison(row).count.direction).toBeUndefined();
  expect(row.events.map((event) => event.kind)).toEqual(["collection_ack"]);
  expect(row).not.toHaveProperty("disposed");
});
it("compares count and mass independently and never converts containers to kilograms", () => {
  let row = wasteRepository.record(input, context, "handover");
  row = wasteRepository.activity(row.publicId, receipt, 0, context, "receipt");
  expect(wasteComparison(row).count).toMatchObject({
    total: "3",
    difference: "0",
    direction: 0,
  });
  expect(wasteComparison(row).mass).toMatchObject({
    total: "8",
    difference: "2",
    direction: 1,
  });
});
it("keeps a later receipt observation as the new basis without summing it with the old one", () => {
  let row = wasteRepository.record(input, context, "handover");
  row = wasteRepository.activity(row.publicId, receipt, 0, context, "receipt");
  const original = row.events[0]!;
  row = wasteRepository.activity(
    row.publicId,
    {
      ...receipt,
      kind: "receipt_update",
      previousEventId: original.publicId,
      massQuantity: "10",
      scopeText: "Updated source receipt corrects this consignment mass",
    },
    1,
    context,
    "update",
  );
  expect(row.events[0]).toEqual(original);
  expect(wasteComparison(row).mass).toMatchObject({
    total: "10",
    difference: "0",
  });
  expect(row.events).toHaveLength(2);
  expect(() =>
    wasteRepository.activity(
      row.publicId,
      {
        ...receipt,
        kind: "receipt_update",
        previousEventId: original.publicId,
      },
      2,
      context,
      "old-basis",
    ),
  ).toThrow("Latest Destination Receipt");
});
it("does not compare a partial or unknown receipt scope against a whole handover", () => {
  for (const [index, receiptScope] of ["partial_scope", "unknown"].entries()) {
    let row = wasteRepository.record(input, context, "handover-" + index);
    row = wasteRepository.activity(
      row.publicId,
      { ...receipt, receiptScope: receiptScope as "partial_scope" | "unknown" },
      0,
      context,
      "receipt-" + index,
    );
    expect(wasteComparison(row).mass).toMatchObject({
      total: undefined,
      difference: undefined,
      scopeReason: "Receipt Scope Is Partial Or Unknown",
    });
    expect(row.events[0]?.massQuantity).toBe("8");
  }
});
it("does not substitute treatment-batch evidence for the missing consignment receipt", () => {
  let row = wasteRepository.record(input, context, "handover");
  row = wasteRepository.activity(
    row.publicId,
    {
      kind: "treatment_evidence",
      consignmentAssociation: "uncertain",
      scopeText:
        "Operator supplied a batch reference; consignment association remains uncertain",
      externalReference: "BATCH-A",
      referenceIssuer: "Reported operator",
      massQuantity: "25",
      massUnit: "Kilograms",
      measurementContext: "Reported batch total, not this collection's receipt",
      sourceName: "Operator Desk",
      sourceTimingText: "Later report",
      evidence: "Fictional batch reference",
      documentIds: [],
    },
    0,
    context,
    "treatment",
  );
  expect(wasteComparison(row).mass.total).toBeUndefined();
  expect(row.events[0]?.massQuantity).toBe("25");
});
it("retains handover quantity update lineage without overwriting original generation or collection context", () => {
  let row = wasteRepository.record(input, context, "handover");
  row = wasteRepository.activity(row.publicId, receipt, 0, context, "receipt");
  row = wasteRepository.activity(
    row.publicId,
    {
      kind: "handover_update",
      previousEventId: "original",
      scopeText: "Source updates original handover quantities",
      countQuantity: "3",
      countUnit: "Containers",
      massQuantity: "12",
      massUnit: "Kilograms",
      measurementContext: "Corrected weighing account",
      sourceName: "Site Coordinator",
      sourceTimingText: "Later correction",
      evidence: "Fictional source correction",
      documentIds: [],
    },
    1,
    context,
    "update",
  );
  expect(row.massQuantity).toBe("10");
  expect(row.generatingPeriodContext).toBe(input.generatingPeriodContext);
  expect(wasteComparison(row).mass).toMatchObject({
    basisQuantity: "12",
    total: "8",
    difference: "4",
  });
});
it("keeps unlabelled or mismatched count units unestablished while matching mass units stay comparable", () => {
  let row = wasteRepository.record(input, context, "handover");
  row = wasteRepository.activity(
    row.publicId,
    { ...receipt, countUnit: "Bags" },
    0,
    context,
    "receipt",
  );
  expect(wasteComparison(row).count.reason).toBe("unit_mismatch");
  expect(wasteComparison(row).count.total).toBeUndefined();
  expect(wasteComparison(row).mass.difference).toBe("2");
});
it("requires receipt scope, paired evidence references and an exact previous update reference", () => {
  expect(
    wasteActivitySchema.safeParse({ ...receipt, receiptScope: undefined })
      .success,
  ).toBe(false);
  expect(
    wasteActivitySchema.safeParse({ ...receipt, externalReference: "REF-1" })
      .success,
  ).toBe(false);
  expect(
    wasteActivitySchema.safeParse({
      ...receipt,
      kind: "receipt_update",
      previousEventId: undefined,
    }).success,
  ).toBe(false);
  expect(
    wasteActivitySchema.safeParse({ ...receipt, countQuantity: "-1" }).success,
  ).toBe(false);
});
it("replays safely and preserves site, fixture duty, stock and hospital boundaries", () => {
  const stock = structuredClone(stockStore.read()),
    hospital = structuredClone(hospitalStore.read());
  const row = wasteRepository.record(input, context, "handover");
  expect(wasteRepository.record(input, context, "handover")).toEqual(row);
  const received = wasteRepository.activity(
    row.publicId,
    receipt,
    0,
    context,
    "receipt",
  );
  expect(
    wasteRepository.activity(row.publicId, receipt, 0, context, "receipt"),
  ).toEqual(received);
  expect(() =>
    wasteRepository.activity(
      row.publicId,
      receipt,
      1,
      context,
      "duplicate-receipt",
    ),
  ).toThrow("Receipt Already Recorded");
  expect(() =>
    wasteRepository.activity(
      row.publicId,
      { ...receipt, kind: "clarification", receiptScope: undefined },
      0,
      context,
      "stale",
    ),
  ).toThrow("Waste Work Changed");
  expect(
    wasteFor(wasteStore.read(), { ...context, facilityId: "hospital" }),
  ).toEqual([]);
  expect(() =>
    wasteRepository.record(input, { ...context, actorId: "doctor" }, "doctor"),
  ).toThrow("Not Available");
  expect(stockStore.read()).toEqual(stock);
  expect(hospitalStore.read()).toEqual(hospital);
});

it("requires explicit operator-evidence association and does not convert an uncertain batch record into consignment proof", () => {
  const source: WasteActivityInput = {
    kind: "treatment_evidence",
    scopeText:
      "Operator supplies a batch account with uncertain collection association",
    sourceName: "Operator",
    sourceTimingText: "Later batch note",
    evidence: "Fictional batch reference",
    documentIds: [],
  };
  expect(wasteActivitySchema.safeParse(source).success).toBe(false);
  const row = wasteRepository.record(input, context, "handover"),
    reported = wasteRepository.activity(
      row.publicId,
      { ...source, consignmentAssociation: "uncertain" },
      0,
      context,
      "batch",
    );
  expect(wasteEvidenceSummary(reported, "treatment_evidence")).toBe(
    "Consignment Association Uncertain",
  );
  expect(wasteEvidenceSummary(reported, "onward_evidence")).toBe(
    "Not Recorded",
  );
  expect(wasteComparison(reported).mass.total).toBeUndefined();
});

it("keeps the source handover as nonpatient record context without rewriting original measurements", () => {
  const first = wasteRepository.record(input, context, "handover");
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "support.wasteComparison",
    { handover: first.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    `${input.collectionPoint} · Waste Handover`,
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(nav.sections.map((s) => s.key)).toEqual([
    "support.wasteHandover",
    "support.wasteOriginal",
    "support.wasteComparison",
    "support.wasteHistory",
  ]);
  expect(recordContextSources.waste_handover).toEqual([wasteStore]);
  expect(wasteStore.read().rows[0]).toEqual(first);
});
