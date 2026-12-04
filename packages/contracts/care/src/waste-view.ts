import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import {
  sourceQuantitySchema,
  optionalSourceText,
  compareQuantitySources,
} from "./source-quantity-view";
const text = z
    .string()
    .trim()
    .min(1, "Describe The Waste Record Context")
    .max(5000),
  quantity = sourceQuantitySchema.shape.quantity;
export const wasteFields = [
  { key: "categoryContext", label: "Category As Reported", mode: "text" },
  { key: "collectionPoint", label: "Collection Point", mode: "text" },
  { key: "operatorContext", label: "Collecting Organisation", mode: "text" },
  {
    key: "destinationContext",
    label: "Reported Receiving Facility",
    mode: "text",
  },
  {
    key: "generatingPeriodContext",
    label: "Generating Period And Uncertainty",
    mode: "area",
  },
  { key: "collectionReference", label: "Collection Reference", mode: "text" },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
] as const;
export const wasteMeasurementFields = [
  { key: "countQuantity", label: "Reported Container Count", mode: "text" },
  { key: "countUnit", label: "Source Count Unit", mode: "text" },
  { key: "massQuantity", label: "Reported Mass", mode: "text" },
  { key: "massUnit", label: "Source Mass Unit", mode: "text" },
  {
    key: "measurementContext",
    label: "Measurement Basis And Uncertainty",
    mode: "area",
  },
] as const;
const measurements = {
  countQuantity: quantity,
  countUnit: optionalSourceText,
  massQuantity: quantity,
  massUnit: optionalSourceText,
  measurementContext: text,
};
export const wasteHandoverSchema = sourceEvidenceSchema
  .extend({
    categoryContext: text,
    collectionPoint: text,
    operatorContext: text,
    destinationContext: text,
    generatingPeriodContext: text,
    collectionReference: optionalSourceText,
    referenceIssuer: optionalSourceText,
    ...measurements,
  })
  .strict()
  .superRefine((value, context) => {
    if (Boolean(value.collectionReference) !== Boolean(value.referenceIssuer))
      context.addIssue({
        code: "custom",
        path: ["collectionReference"],
        message: "Keep The Collection Reference And Issuer Together",
      });
  });
export type WasteHandoverInput = z.input<typeof wasteHandoverSchema>;
export const wasteActivityOptions = [
  { value: "collection_ack", label: "Collection Acknowledged" },
  { value: "destination_receipt", label: "Destination Receipt" },
  { value: "receipt_update", label: "Receipt Updated" },
  { value: "handover_update", label: "Handover Updated" },
  { value: "treatment_evidence", label: "Treatment Evidence" },
  { value: "onward_evidence", label: "Onward Disposal Evidence" },
  { value: "discrepancy_review", label: "Discrepancy Review" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const wasteActivityFields = [
  {
    key: "scopeText",
    label: "Acknowledgement Or Evidence Scope",
    mode: "area",
  },
  {
    key: "receivingContext",
    label: "Receiving Person And Place",
    mode: "text",
  },
  {
    key: "externalReference",
    label: "Source Evidence Reference",
    mode: "text",
  },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
] as const;
export const wasteReceiptScopeOptions = [
  { value: "", label: "No Destination Receipt Scope" },
  { value: "whole_consignment", label: "Source Covers Whole Consignment" },
  { value: "partial_scope", label: "Source Covers A Partial Receipt" },
  { value: "unknown", label: "Receipt Scope Not Established" },
] as const;
export const wasteConsignmentAssociationOptions = [
  { value: "", label: "Not An Operator Evidence Record" },
  { value: "source_reports_link", label: "Source Reports A Consignment Link" },
  { value: "uncertain", label: "Consignment Association Uncertain" },
  { value: "not_related", label: "Source Says Different Consignment" },
] as const;
export const wasteActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "collection_ack",
      "destination_receipt",
      "receipt_update",
      "handover_update",
      "treatment_evidence",
      "onward_evidence",
      "discrepancy_review",
      "clarification",
    ]),
    scopeText: text,
    receivingContext: optionalSourceText,
    externalReference: optionalSourceText,
    referenceIssuer: optionalSourceText,
    countQuantity: quantity,
    countUnit: optionalSourceText,
    massQuantity: quantity,
    massUnit: optionalSourceText,
    measurementContext: optionalSourceText,
    receiptScope: z
      .enum(["", "whole_consignment", "partial_scope", "unknown"])
      .transform((value) => value || undefined)
      .optional(),
    previousEventId: optionalSourceText,
    consignmentAssociation: z
      .enum(["", "source_reports_link", "uncertain", "not_related"])
      .transform((value) => value || undefined)
      .optional(),
    documentIds: z
      .array(z.string())
      .max(0, "General Waste File Storage Is Not Available"),
  })
  .strict()
  .superRefine((value, context) => {
    const receipt =
        value.kind === "destination_receipt" || value.kind === "receipt_update",
      update =
        value.kind === "receipt_update" || value.kind === "handover_update";
    const operatorEvidence =
      value.kind === "treatment_evidence" || value.kind === "onward_evidence";
    if (operatorEvidence && !value.consignmentAssociation)
      context.addIssue({
        code: "custom",
        path: ["consignmentAssociation"],
        message:
          "Record Whether The Source Evidence Relates To This Consignment",
      });
    if (!operatorEvidence && value.consignmentAssociation)
      context.addIssue({
        code: "custom",
        path: ["consignmentAssociation"],
        message:
          "Keep The Operator Evidence Association With Treatment Or Onward Evidence",
      });
    if (receipt && (!value.receiptScope || !value.receivingContext))
      context.addIssue({
        code: "custom",
        path: ["receiptScope"],
        message: "Record The Receiving Context And Receipt Scope",
      });
    if (!receipt && value.receiptScope)
      context.addIssue({
        code: "custom",
        path: ["receiptScope"],
        message: "Keep Destination Receipt Scope With Receipt Evidence",
      });
    if (update && !value.previousEventId)
      context.addIssue({
        code: "custom",
        path: ["previousEventId"],
        message: "Select The Exact Earlier Quantity Observation",
      });
    if (!update && value.previousEventId)
      context.addIssue({
        code: "custom",
        path: ["previousEventId"],
        message: "Choose An Update Activity To Replace A Quantity Observation",
      });
    if (
      (receipt ||
        value.kind === "handover_update" ||
        value.countQuantity !== undefined ||
        value.massQuantity !== undefined) &&
      !value.measurementContext
    )
      context.addIssue({
        code: "custom",
        path: ["measurementContext"],
        message: "Describe The Reported Measurement Basis",
      });
    if (Boolean(value.externalReference) !== Boolean(value.referenceIssuer))
      context.addIssue({
        code: "custom",
        path: ["externalReference"],
        message: "Keep The Source Evidence Reference And Issuer Together",
      });
  });
export type WasteActivityInput = z.input<typeof wasteActivitySchema>;
export type WasteActivity = z.output<typeof wasteActivitySchema> & {
  publicId: string;
  recordedAt: string;
  recordedBy: string;
};
export type WasteHandoverView = z.output<typeof wasteHandoverSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    events: WasteActivity[];
  };
export const latestWasteReceipt = (row: WasteHandoverView) =>
  [...row.events]
    .reverse()
    .find(
      (event) =>
        event.kind === "destination_receipt" || event.kind === "receipt_update",
    );
export const latestWasteHandover = (row: WasteHandoverView) =>
  [...row.events].reverse().find((event) => event.kind === "handover_update") ??
  row;
export function wasteComparison(row: WasteHandoverView) {
  const basis = latestWasteHandover(row),
    receipt = latestWasteReceipt(row);
  const compare = (kind: "count" | "mass") => {
    const compared = compareQuantitySources(
      {
        quantity: basis[kind === "count" ? "countQuantity" : "massQuantity"],
        unitText: basis[kind === "count" ? "countUnit" : "massUnit"],
      },
      receipt
        ? [
            {
              quantity:
                receipt[kind === "count" ? "countQuantity" : "massQuantity"],
              unitText: receipt[kind === "count" ? "countUnit" : "massUnit"],
            },
          ]
        : [],
    );
    return receipt?.receiptScope !== "whole_consignment"
      ? {
          ...compared,
          total: undefined,
          difference: undefined,
          direction: undefined,
          scopeReason: receipt
            ? "Receipt Scope Is Partial Or Unknown"
            : "Destination Receipt Not Recorded",
        }
      : { ...compared, scopeReason: undefined };
  };
  return { count: compare("count"), mass: compare("mass") };
}
export function wasteComparisonLabel(
  compared: ReturnType<typeof wasteComparison>["count"],
) {
  return compared.direction === undefined
    ? "Comparison Not Established"
    : compared.direction === 0
      ? "Source Quantities Agree"
      : compared.direction > 0
        ? "Receipt Difference"
        : "Receipt Exceeds Handover";
}

export function wasteEvidenceSummary(
  row: WasteHandoverView,
  kind: "treatment_evidence" | "onward_evidence",
) {
  const event = [...row.events].reverse().find((event) => event.kind === kind);
  if (!event) return "Not Recorded";
  return (
    wasteConsignmentAssociationOptions.find(
      (option) => option.value === event.consignmentAssociation,
    )?.label ?? "Consignment Association Not Recorded"
  );
}
