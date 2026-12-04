import type { StockReportCohort } from "@rikuj/care-contracts/reporting-view";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import type { PatientScope } from "@rikuj/care-contracts/patient-view";
import type {
  StockHoldingView,
  StockMovementView,
  StockConditionView,
} from "@rikuj/care-contracts/stock-view";
import { stockBalance, stockAvailability } from "../stock/local-repository";
import { inLocalScope } from "../local/action-context";
export type StockReportSources = {
  holdings: StockHoldingView[];
  movements: StockMovementView[];
  conditions: StockConditionView[];
};
export type StockReportRow = {
  publicId: string;
  productDescription: string;
  locationText: string;
  unitText: string;
  balance?: string;
  availability: "available" | "held" | "not_recorded";
  movementCount: number;
  calculationIssue: boolean;
};
export function stockReportFingerprint(
  scope: PatientScope,
  sources: StockReportSources,
) {
  return JSON.stringify({
    holdings: sources.holdings.filter((row) => inLocalScope(row, scope)),
    movements: sources.movements.filter((row) => inLocalScope(row, scope)),
    conditions: sources.conditions.filter((row) => inLocalScope(row, scope)),
  });
}
export function buildStockReportRows(
  scope: PatientScope,
  sources: StockReportSources,
): StockReportRow[] {
  return sources.holdings
    .filter((row) => inLocalScope(row, scope))
    .map((holding) => {
      let balance: string | undefined,
        calculationIssue = false;
      try {
        if (
          sources.movements.some(
            (row) =>
              inLocalScope(row, scope) &&
              row.holdingId === holding.publicId &&
              row.unitText !== holding.unitText,
          )
        )
          throw new Error("Different Source Units");
        balance = stockBalance(holding, sources.movements);
      } catch {
        calculationIssue = true;
      }
      return {
        publicId: holding.publicId,
        productDescription: holding.productDescription,
        locationText: holding.locationText,
        unitText: holding.unitText,
        balance,
        availability: stockAvailability(holding, sources.conditions),
        movementCount: sources.movements.filter(
          (row) =>
            inLocalScope(row, scope) && row.holdingId === holding.publicId,
        ).length,
        calculationIssue,
      };
    });
}

export function stockReportCohortRows(
  rows: StockReportRow[],
  cohort: StockReportCohort,
) {
  return rows.filter(
    (row) =>
      cohort === "all" ||
      (cohort === "held" && row.availability !== "available") ||
      (cohort === "negative" &&
        row.balance !== undefined &&
        compareDecimalAmounts(row.balance, "0") < 0) ||
      (cohort === "calculation" && row.calculationIssue),
  );
}
