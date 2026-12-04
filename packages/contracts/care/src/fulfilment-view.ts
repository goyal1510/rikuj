import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import {
  sourceQuantitySchema,
  optionalSourceText,
} from "./source-quantity-view";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import type { SupplyView } from "./dispensing-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Fulfilment Context")
  .max(5000);
export const fulfilmentFields = [
  { key: "title", label: "Fulfilment Request", mode: "text" },
  {
    key: "recipientContext",
    label: "Intended Recipient And Collection Basis",
    mode: "area",
  },
  {
    key: "locationContext",
    label: "Collection Or Delivery Place",
    mode: "text",
  },
  {
    key: "timingContext",
    label: "Requested Timing Or Uncertainty",
    mode: "text",
  },
  {
    key: "contactContext",
    label: "Contact And Permitted Purpose",
    mode: "area",
  },
  {
    key: "scopeText",
    label: "Requested Handoff Scope And Limits",
    mode: "area",
  },
] as const;
export const fulfilmentSchema = sourceEvidenceSchema
  .extend({
    supplyId: z.string().min(1),
    expectedSupplyStamp: z.string().min(1),
    title: text,
    mode: z.enum(["collection", "delivery"]),
    recipientContext: text,
    locationContext: text,
    timingContext: text,
    contactContext: optionalSourceText,
    scopeText: text,
  })
  .strict();
export const fulfilmentActivityOptions = [
  { value: "acceptance", label: "Fulfilment Acceptance Account" },
  { value: "ready", label: "Ready For Collection Account" },
  { value: "dispatch", label: "Delivery Dispatch Account" },
  { value: "handover", label: "Counter Handover Account" },
  { value: "receipt", label: "Recipient Receipt Account" },
  { value: "failed", label: "Failed Collection Or Delivery" },
  { value: "return", label: "Return Movement Account" },
  { value: "return_receipt", label: "Returned Items Received Account" },
  { value: "cancellation", label: "Cancellation Account" },
  { value: "exception", label: "Discrepancy Or Clarification" },
] as const;
export const fulfilmentMovementKinds = [
  "dispatch",
  "handover",
  "receipt",
  "return",
  "return_receipt",
] as const;
export const fulfilmentActivityFields = [
  { key: "scopeText", label: "Reported Action And Limits", mode: "area" },
  {
    key: "recipientContext",
    label: "Actual Recipient Or Holding Party",
    mode: "text",
  },
  {
    key: "correctionReason",
    label: "Correction Reason If Replacing An Account",
    mode: "area",
  },
] as const;
export const fulfilmentQuantityFields = [
  { key: "quantity", label: "Reported Quantity", mode: "text" },
  { key: "unitText", label: "Reported Unit", mode: "text" },
  {
    key: "quantityContext",
    label: "Quantity Portion And Uncertainty",
    mode: "area",
  },
] as const;
export const fulfilmentActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "acceptance",
      "ready",
      "dispatch",
      "handover",
      "receipt",
      "failed",
      "return",
      "return_receipt",
      "cancellation",
      "exception",
    ]),
    scopeText: text,
    recipientContext: text,
    relatedActivityId: optionalSourceText,
    correctionOf: optionalSourceText,
    correctionReason: optionalSourceText,
    quantity: sourceQuantitySchema.shape.quantity,
    unitText: sourceQuantitySchema.shape.unitText,
    quantityContext: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "General Fulfilment File Storage Is Not Available"),
  })
  .strict()
  .superRefine((v, c) => {
    const movement = (fulfilmentMovementKinds as readonly string[]).includes(
      v.kind,
    );
    if (movement && !v.quantityContext)
      c.addIssue({
        code: "custom",
        path: ["quantityContext"],
        message: "Describe The Quantity Portion And Uncertainty",
      });
    if (!movement && [v.quantity, v.unitText, v.quantityContext].some(Boolean))
      c.addIssue({
        code: "custom",
        path: ["kind"],
        message: "Use A Movement Or Receipt Account For Quantities",
      });
    if (v.correctionOf && !v.correctionReason)
      c.addIssue({
        code: "custom",
        path: ["correctionReason"],
        message: "Explain The Source Account Correction",
      });
    if (v.correctionReason && !v.correctionOf)
      c.addIssue({
        code: "custom",
        path: ["correctionOf"],
        message: "Select The Account Being Corrected",
      });
  });
export type FulfilmentInput = z.input<typeof fulfilmentSchema>;
export type FulfilmentActivityInput = z.input<typeof fulfilmentActivitySchema>;
export type FulfilmentActivity = z.output<typeof fulfilmentActivitySchema> &
  RecordedSourceEvidence & { publicId: string };
export type FulfilmentView = z.output<typeof fulfilmentSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    patientName: string;
    supplySnapshot: SupplyView;
    events: FulfilmentActivity[];
  };
export function currentFulfilmentAccounts(row: FulfilmentView) {
  const corrected = new Set(
    row.events.flatMap((e) => (e.correctionOf ? [e.correctionOf] : [])),
  );
  return row.events.filter((e) => !corrected.has(e.publicId));
}
/** Exact same-unit documentary correspondence only; never sums partial observations or certifies physical receipt. */
export function fulfilmentReview(row: FulfilmentView) {
  const events = currentFulfilmentAccounts(row),
    flags: string[] = [];
  const matches = (
    basis: FulfilmentActivity,
    kind: FulfilmentActivity["kind"],
  ) =>
    events.some(
      (e) =>
        e.kind === kind &&
        e.relatedActivityId === basis.publicId &&
        e.quantity !== undefined &&
        basis.quantity !== undefined &&
        Boolean(e.unitText) &&
        e.unitText === basis.unitText &&
        compareDecimalAmounts(e.quantity, basis.quantity) === 0,
    );
  if (
    events.some(
      (e) =>
        ["dispatch", "handover"].includes(e.kind) && !matches(e, "receipt"),
    )
  )
    flags.push("Movement Awaiting Exact Linked Receipt Evidence");
  if (events.some((e) => e.kind === "return" && !matches(e, "return_receipt")))
    flags.push("Return Awaiting Exact Linked Receiving Evidence");
  if (
    events.some(
      (e) =>
        ["receipt", "return_receipt"].includes(e.kind) &&
        (!e.relatedActivityId ||
          !events.some((p) => p.publicId === e.relatedActivityId)),
    )
  )
    flags.push("Receipt Has No Current Linked Movement Account");
  if (
    events.some((e) => e.kind === "cancellation") &&
    events.some((e) => ["dispatch", "handover", "receipt"].includes(e.kind))
  )
    flags.push("Cancellation And Handoff Accounts Need Review");
  const receipts = events.filter((e) =>
    ["receipt", "return_receipt"].includes(e.kind),
  );
  if (
    receipts.some((receipt) => {
      const movement = events.find(
        (e) => e.publicId === receipt.relatedActivityId,
      );
      return (
        movement &&
        (receipt.quantity === undefined ||
          movement.quantity === undefined ||
          !receipt.unitText ||
          receipt.unitText !== movement.unitText ||
          compareDecimalAmounts(receipt.quantity, movement.quantity) !== 0)
      );
    })
  )
    flags.push("Receipt Quantity Or Unit Needs Review");
  if (
    receipts.some(
      (receipt) =>
        receipt.relatedActivityId &&
        receipts.filter(
          (e) => e.relatedActivityId === receipt.relatedActivityId,
        ).length > 1,
    )
  )
    flags.push("Multiple Receipt Accounts Need Portion Review");
  if (
    events.some(
      (e) =>
        e.kind === "receipt" && e.recipientContext !== row.recipientContext,
    )
  )
    flags.push("Receipt Recipient Differs From Request Context");
  return flags;
}
