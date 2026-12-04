import { z } from "zod";
import {
  sourceQuantitySchema,
  compareQuantitySources,
  type QuantityComparisonReason,
} from "./source-quantity-view";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Linen Movement Context")
  .max(5000);
const optional = z
  .string()
  .trim()
  .max(5000)
  .transform((value) => value || undefined)
  .optional();
const quantity = sourceQuantitySchema.shape.quantity;
export const linenFields = [
  { key: "itemDescription", label: "Linen Item Or Type", mode: "text" },
  { key: "fromContext", label: "Sending Place And Organisation", mode: "text" },
  { key: "toContext", label: "Receiving Place And Organisation", mode: "text" },
  { key: "conditionContext", label: "Reported Linen Condition", mode: "area" },
  { key: "quantity", label: "Reported Dispatch Quantity", mode: "text" },
  { key: "unitText", label: "Source Quantity Unit", mode: "text" },
  {
    key: "quantityContext",
    label: "Quantity Basis And Uncertainty",
    mode: "area",
  },
] as const;
export const linenMovementSchema = sourceEvidenceSchema
  .extend({
    itemDescription: text,
    fromContext: text,
    toContext: text,
    conditionContext: text,
    quantity,
    unitText: optional,
    quantityContext: text,
  })
  .strict();
export type LinenMovementInput = z.input<typeof linenMovementSchema>;
export const linenActivityOptions = [
  { value: "receipt", label: "Receipt Reported" },
  { value: "receipt_correction", label: "Receipt Correction" },
  { value: "dispatch_correction", label: "Dispatch Quantity Correction" },
  { value: "quality_report", label: "Quality Concern Reported" },
  { value: "discrepancy_review", label: "Discrepancy Review Recorded" },
  { value: "coordination", label: "Coordination Recorded" },
] as const;
export const linenActivityFields = [
  { key: "scopeText", label: "Movement Or Review Details", mode: "area" },
  { key: "portionReference", label: "Receipt Portion Reference", mode: "text" },
  { key: "quantity", label: "Reported Quantity", mode: "text" },
  { key: "unitText", label: "Source Quantity Unit", mode: "text" },
  {
    key: "quantityContext",
    label: "Quantity Basis And Uncertainty",
    mode: "area",
  },
  {
    key: "receivingContext",
    label: "Receiving Person And Place",
    mode: "text",
  },
] as const;
export const linenActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "receipt",
      "receipt_correction",
      "dispatch_correction",
      "quality_report",
      "discrepancy_review",
      "coordination",
    ]),
    scopeText: text,
    portionReference: optional,
    quantity,
    unitText: optional,
    quantityContext: optional,
    receivingContext: optional,
    previousEventId: optional,
    documentIds: z
      .array(z.string())
      .max(0, "General Linen File Storage Is Not Available"),
  })
  .strict()
  .superRefine((value, context) => {
    const receipt =
        value.kind === "receipt" || value.kind === "receipt_correction",
      corrected =
        value.kind === "receipt_correction" ||
        value.kind === "dispatch_correction";
    if (
      receipt &&
      (!value.portionReference ||
        !value.receivingContext ||
        !value.quantityContext)
    )
      context.addIssue({
        code: "custom",
        path: ["portionReference"],
        message: "Identify The Receipt Portion, Receiver And Quantity Basis",
      });
    if (value.kind === "dispatch_correction" && !value.quantityContext)
      context.addIssue({
        code: "custom",
        path: ["quantityContext"],
        message: "Describe The Corrected Dispatch Quantity Basis",
      });
    if (corrected && !value.previousEventId)
      context.addIssue({
        code: "custom",
        path: ["previousEventId"],
        message: "Select The Exact Quantity Record Being Corrected",
      });
    if (!corrected && value.previousEventId)
      context.addIssue({
        code: "custom",
        path: ["previousEventId"],
        message: "Use A Correction Activity To Replace A Quantity Observation",
      });
    if (!receipt && value.portionReference)
      context.addIssue({
        code: "custom",
        path: ["portionReference"],
        message: "Keep Receipt Portion References With Receipt Observations",
      });
    if (
      !receipt &&
      value.kind !== "dispatch_correction" &&
      (value.quantity || value.unitText)
    )
      context.addIssue({
        code: "custom",
        path: ["quantity"],
        message:
          "Keep Quantity Observations Separate From Review Or Quality Notes",
      });
  });
export type LinenActivityInput = z.input<typeof linenActivitySchema>;
export type LinenActivity = z.output<typeof linenActivitySchema> & {
  publicId: string;
  recordedAt: string;
  recordedBy: string;
};
export type LinenMovementView = z.output<typeof linenMovementSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    events: LinenActivity[];
  };
export function latestLinenReceipts(row: LinenMovementView) {
  const portions = new Map<string, LinenActivity>();
  for (const event of row.events)
    if (
      (event.kind === "receipt" || event.kind === "receipt_correction") &&
      event.portionReference
    )
      portions.set(event.portionReference, event);
  return [...portions.values()];
}
const linenComparisonReasons: Record<QuantityComparisonReason, string> = {
  basis_quantity_missing: "Dispatch Quantity Not Recorded",
  basis_unit_missing: "Dispatch Unit Not Recorded",
  no_observations: "No Receipt Observation Recorded",
  quantity_missing: "Receipt Quantity Not Recorded",
  unit_missing: "Receipt Unit Not Recorded",
  unit_mismatch: "Different Source Units",
  precision: "Quantity Precision Needs Review",
};
export function linenComparison(row: LinenMovementView) {
  const dispatch =
      [...row.events]
        .reverse()
        .find((event) => event.kind === "dispatch_correction") ?? row,
    compared = compareQuantitySources(dispatch, latestLinenReceipts(row));
  return {
    label:
      compared.direction === undefined
        ? "Comparison Not Established"
        : compared.direction === 0
          ? "Source Quantities Agree"
          : compared.direction > 0
            ? "Receipt Difference"
            : "Receipt Exceeds Dispatch",
    dispatch: compared.basisQuantity,
    unit: compared.unit,
    received: compared.total,
    difference: compared.difference,
    reason: compared.reason
      ? linenComparisonReasons[compared.reason]
      : undefined,
  };
}
