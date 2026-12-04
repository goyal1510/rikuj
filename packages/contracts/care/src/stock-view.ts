import { z } from "zod";
import { formatRecordedLabel } from "@rikuj/values/instant";
import { isCivilDate } from "@rikuj/values/civil-date";
import { isDecimalAmount, compareDecimalAmounts } from "@rikuj/values/decimal";
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
const quantity = z
  .string()
  .refine(
    (value) => isDecimalAmount(value) && compareDecimalAmounts(value, "0") > 0,
    "Enter A Positive Exact Quantity",
  );
export const stockHoldingSchema = z
  .object({
    productId: optional,
    productDescription: z
      .string()
      .trim()
      .min(1, "Record The Product Or Material")
      .max(300),
    sourceBatchReference: optional,
    locationText: z
      .string()
      .trim()
      .min(1, "Record Where The Stock Is Held")
      .max(300),
    unitText: z.string().trim().min(1, "Record The Source Stock Unit").max(100),
    openingQuantity: z
      .string()
      .refine(
        (value) =>
          isDecimalAmount(value) && compareDecimalAmounts(value, "0") >= 0,
        "Enter A Nonnegative Exact Opening Quantity",
      ),
    sourceTimingText: z
      .string()
      .trim()
      .min(1, "Record The Source Opening Timing"),
    sourceContext: z.string().trim().min(1, "Record The Opening Count Source"),
    availability: z.enum(["available", "held", "not_recorded"]),
    availabilityBasis: z
      .string()
      .trim()
      .min(1, "Record The Availability Source Or Uncertainty"),
    expiryOn: z.preprocess(
      (v) => (v === "" ? undefined : v),
      z.string().refine(isCivilDate, "Enter A Valid Source Date").optional(),
    ),
    expiryText: optional,
  })
  .strict();
export type StockHoldingInput = z.infer<typeof stockHoldingSchema>;
export type StockHoldingView = StockHoldingInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
};
export const stockMovementSchema = z
  .object({
    holdingId: z.string().min(1),
    direction: z.enum(["in", "out"]),
    quantity,
    unitText: z.string().trim().min(1),
    purpose: z.enum([
      "receipt",
      "department_issue",
      "return",
      "count_correction",
      "other",
    ]),
    sourceParty: z.string().trim().min(1, "Record The Source Party"),
    sourceTimingText: z
      .string()
      .trim()
      .min(1, "Record The Source Movement Timing"),
    sourceContext: z
      .string()
      .trim()
      .min(1, "Record The Movement Evidence And Purpose")
      .max(5000),
  })
  .strict();
export type StockMovementInput = z.infer<typeof stockMovementSchema>;
export type StockMovementView = StockMovementInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  reversesId?: string;
};
export const stockHoldingFields = [
  {
    key: "productDescription",
    label: "Product Or Material As Supplied",
    mode: "text",
  },
  {
    key: "sourceBatchReference",
    label: "Source Batch Reference",
    mode: "text",
  },
  { key: "locationText", label: "Holding Location", mode: "text" },
  { key: "unitText", label: "Source Stock Unit", mode: "text" },
  { key: "openingQuantity", label: "Opening Quantity", mode: "text" },
  { key: "sourceTimingText", label: "Source Opening Timing", mode: "text" },
  { key: "sourceContext", label: "Opening Count Source", mode: "area" },
  {
    key: "availabilityBasis",
    label: "Opening Availability Basis",
    mode: "area",
  },
  { key: "expiryOn", label: "Exact Source Expiry Date", mode: "date" },
  { key: "expiryText", label: "Source Expiry Text", mode: "text" },
] as const;
export const stockMovementFields = [
  { key: "quantity", label: "Movement Quantity", mode: "text" },
  { key: "sourceParty", label: "Source Party", mode: "text" },
  { key: "sourceTimingText", label: "Source Movement Timing", mode: "text" },
  {
    key: "sourceContext",
    label: "Movement Evidence And Purpose",
    mode: "area",
  },
] as const;
export const stockAvailabilityLabels = {
  available: "Source Available",
  held: "Source Hold",
  not_recorded: "Not Established",
} as const;
export const stockPurposeLabels = {
  receipt: "Receipt",
  department_issue: "Department Issue",
  return: "Return",
  count_correction: "Count Correction",
  other: "Other Source Movement",
} as const;
export type StockConditionView = {
  publicId: string;
  holdingId: string;
  organizationId: string;
  facilityId: string;
  availability: StockHoldingInput["availability"];
  basis: string;
  sourceParty: string;
  sourceTimingText: string;
  recordedAt: string;
  recordedBy: string;
};

export const stockCountSchema = z
  .object({
    holdingId: z.string().min(1, "Choose The Stock Holding"),
    countedQuantity: z
      .string()
      .refine(
        (value) =>
          isDecimalAmount(value) && compareDecimalAmounts(value, "0") >= 0,
        "Enter An Exact Nonnegative Count",
      ),
    countedUnit: z
      .string()
      .trim()
      .min(1, "Record The Actual Count Unit")
      .max(100),
    scopeBasis: z
      .string()
      .trim()
      .min(1, "Record What Was Included In This Count")
      .max(5000),
    sourceParty: z
      .string()
      .trim()
      .min(1, "Record The Counting Source")
      .max(300),
    sourceTimingText: z
      .string()
      .trim()
      .min(1, "Record The Source Count Timing")
      .max(5000),
    evidence: z.string().trim().min(1, "Record The Count Evidence").max(10000),
    correctionOf: optional,
    changeReason: optional,
  })
  .strict();
export type StockCountInput = z.infer<typeof stockCountSchema>;
export type StockCountView = StockCountInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  comparison: {
    quantity?: string;
    unitText: string;
    openingQuantity: string;
    movementIds: string[];
    capturedAt: string;
    note?: string;
  };
};
export const stockCountFields = [
  { key: "countedQuantity", label: "Actual Counted Quantity", mode: "text" },
  { key: "countedUnit", label: "Actual Count Unit", mode: "text" },
  {
    key: "scopeBasis",
    label: "Count Scope And Holding Association",
    mode: "area",
  },
  { key: "sourceParty", label: "Counting Source", mode: "text" },
  { key: "sourceTimingText", label: "Source Count Timing", mode: "text" },
  { key: "evidence", label: "Count Evidence", mode: "area" },
] as const;

/** Human description of one source account, never a public identifier or proof of physical movement. */
export function stockMovementLabel(row: StockMovementView, timezone: string) {
  return formatRecordedLabel(
    `${row.direction === "in" ? "+" : "−"}${row.quantity} ${row.unitText} · ${stockPurposeLabels[row.purpose]}`,
    row.recordedAt,
    timezone,
  );
}
