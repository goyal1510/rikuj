import type {
  StockHoldingView,
  StockMovementView,
  StockCountView,
} from "@rikuj/care-contracts/stock-view";
import {
  stockMovementLabel,
  stockPurposeLabels,
} from "@rikuj/care-contracts/stock-view";
import type { PatientScope } from "@rikuj/care-contracts/patient-view";
/** Source rows retain their own saved facts; live directory labels never resolve across operating scopes. */
export function stockCountRows(
  counts: readonly StockCountView[],
  holdings: readonly StockHoldingView[],
  scope: PatientScope,
) {
  const scoped = (r: PatientScope) =>
    r.organizationId === scope.organizationId &&
    r.facilityId === scope.facilityId;
  const rows = counts.filter(scoped);
  return rows.map((record) => {
    const holding = holdings.find(
      (r) => r.publicId === record.holdingId && scoped(r),
    );
    const corrected = rows.some(
      (r) =>
        r.holdingId === record.holdingId && r.correctionOf === record.publicId,
    );
    return {
      record,
      product: holding?.productDescription ?? "Holding Not Currently Available",
      location: holding?.locationText ?? "Not Available",
      history: corrected
        ? "Has Corrected Source"
        : record.correctionOf
          ? "Corrected Source Record"
          : "Original Source Record",
    };
  });
}
export function stockMovementRows(
  movements: readonly StockMovementView[],
  holdings: readonly StockHoldingView[],
  scope: PatientScope,
  timezone: string,
) {
  const scoped = (r: PatientScope) =>
    r.organizationId === scope.organizationId &&
    r.facilityId === scope.facilityId;
  const rows = movements.filter(scoped);
  return rows.map((record) => {
    const holding = holdings.find(
      (r) => r.publicId === record.holdingId && scoped(r),
    );
    const prior = record.reversesId
      ? rows.find(
          (r) =>
            r.publicId === record.reversesId &&
            r.holdingId === record.holdingId,
        )
      : undefined;
    return {
      record,
      product: holding?.productDescription ?? "Holding Not Currently Available",
      location: holding?.locationText ?? "Not Available",
      holdingAvailable: Boolean(holding),
      direction: record.direction === "in" ? "Into Holding" : "Out Of Holding",
      purpose: stockPurposeLabels[record.purpose],
      reversal: prior
        ? stockMovementLabel(prior, timezone)
        : record.reversesId
          ? "Original Account Not Currently Available"
          : "Not A Reversal",
    };
  });
}
