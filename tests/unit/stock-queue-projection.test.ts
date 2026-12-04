import { expect, it } from "vitest";
import type {
  StockHoldingView,
  StockMovementView,
  StockCountView,
} from "../../packages/contracts/care/src/stock-view";
import { stockMovementLabel } from "../../packages/contracts/care/src/stock-view";
import {
  stockCountRows,
  stockMovementRows,
} from "../../apps/care/web/src/features/stock/queue-projection";
const scope = { organizationId: "savera", facilityId: "north" };
const holding: StockHoldingView = {
  ...scope,
  publicId: "holding",
  productDescription: "Source Material",
  locationText: "Main Store",
  unitText: "Piece",
  openingQuantity: "10",
  sourceTimingText: "Earlier",
  sourceContext: "Source opening",
  availability: "not_recorded",
  availabilityBasis: "Unknown",
  recordedAt: "2026-12-04T03:00:00Z",
  recordedBy: "administrator",
};
const movement: StockMovementView = {
  ...scope,
  publicId: "movement",
  holdingId: holding.publicId,
  direction: "out",
  quantity: "2",
  unitText: "Piece",
  purpose: "department_issue",
  sourceParty: "Source Desk",
  sourceTimingText: "Earlier",
  sourceContext: "Supplied issue note",
  recordedAt: "2026-12-04T04:00:00Z",
  recordedBy: "administrator",
};
const count: StockCountView = {
  ...scope,
  publicId: "count",
  holdingId: holding.publicId,
  countedQuantity: "9",
  countedUnit: "Piece",
  scopeBasis: "Same holding",
  sourceParty: "Count Desk",
  sourceTimingText: "Later",
  evidence: "Source count",
  recordedAt: "2026-12-04T05:00:00Z",
  recordedBy: "administrator",
  comparison: {
    quantity: "8",
    unitText: "Piece",
    openingQuantity: "10",
    movementIds: [movement.publicId],
    capturedAt: "2026-12-04T05:00:00Z",
  },
};
it("does not use foreign holding names or foreign/wrong-holding corrections to relabel count history", () => {
  const rows = stockCountRows(
    [
      count,
      {
        ...count,
        publicId: "correction",
        correctionOf: count.publicId,
        facilityId: "hospital",
      },
      {
        ...count,
        publicId: "other-count",
        holdingId: "different",
        correctionOf: count.publicId,
      },
    ],
    [{ ...holding, facilityId: "hospital", productDescription: "Hidden Name" }],
    scope,
  );
  expect(rows).toHaveLength(2);
  expect(rows[0]?.product).toBe("Holding Not Currently Available");
  expect(rows[0]?.history).toBe("Original Source Record");
  expect(rows[0]?.record.comparison.quantity).toBe("8");
});
it("keeps original and corrected counts as distinct accounts without changing their captured comparisons", () => {
  const correction = {
    ...count,
    publicId: "correction",
    correctionOf: count.publicId,
    countedQuantity: "8",
  };
  const before = structuredClone([count, correction]),
    rows = stockCountRows(before, [holding], scope);
  expect(rows.map((r) => r.history)).toEqual([
    "Has Corrected Source",
    "Corrected Source Record",
  ]);
  expect(rows.map((r) => r.record.countedQuantity)).toEqual(["9", "8"]);
  expect(before).toEqual([count, correction]);
});
it("preserves source movements without inventing an available holding or finding a reversal parent in another scope", () => {
  const reversal = {
    ...movement,
    publicId: "reverse",
    direction: "in" as const,
    reversesId: movement.publicId,
    purpose: "count_correction" as const,
  };
  const rows = stockMovementRows(
    [reversal, { ...movement, facilityId: "hospital" }],
    [{ ...holding, organizationId: "other" }],
    scope,
    "Asia/Kolkata",
  );
  expect(rows).toHaveLength(1);
  expect(rows[0]?.holdingAvailable).toBe(false);
  expect(rows[0]?.product).toBe("Holding Not Currently Available");
  expect(rows[0]?.reversal).toBe("Original Account Not Currently Available");
  expect(rows[0]?.direction).toBe("Into Holding");
  expect(rows[0]?.purpose).toBe("Count Correction");
});
it("describes an exact scoped reversal and keeps source account identifiers out of human labels", () => {
  const reversal = {
    ...movement,
    publicId: "reverse",
    direction: "in" as const,
    reversesId: movement.publicId,
    purpose: "count_correction" as const,
  };
  const original = structuredClone([movement, reversal]),
    rows = stockMovementRows(original, [holding], scope, "Asia/Kolkata");
  expect(rows[1]?.reversal).toBe(stockMovementLabel(movement, "Asia/Kolkata"));
  expect(rows[1]?.reversal).toContain("−2 Piece · Department Issue");
  expect(rows[1]?.reversal).not.toContain(movement.publicId);
  expect(original).toEqual([movement, reversal]);
});
