import { z } from "zod";
import { isDecimalAmount, compareDecimalAmounts } from "@rikuj/values/decimal";
import { sourceEvidenceSchema } from "./source-evidence-view";
const quantity = z
  .string()
  .refine(
    (value) => isDecimalAmount(value) && compareDecimalAmounts(value, "0") > 0,
    "Enter A Positive Exact Quantity",
  );
export const supplierReturnSchema = sourceEvidenceSchema.extend({
  receiptId: z.string().min(1, "Choose The Original Goods Receipt"),
  requestedQuantity: quantity,
  requestedUnit: z.string().trim().min(1, "Record The Requested Unit").max(100),
  requestedDestination: z
    .string()
    .trim()
    .min(1, "Record The Proposed Return Destination")
    .max(500),
  reason: z
    .string()
    .trim()
    .min(1, "Record Why A Return Is Requested")
    .max(5000),
});
export const supplierReturnEventSchema = sourceEvidenceSchema.extend({
  quantity,
  unitText: z.string().trim().min(1, "Record The Actual Event Unit").max(100),
  partyContext: z
    .string()
    .trim()
    .min(1, "Record The Other Party And Receiving Context")
    .max(5000),
  conditionContext: z
    .string()
    .trim()
    .min(1, "Record The Item Condition Or Disposition As Supplied")
    .max(5000),
});
export type SupplierReturnInput = z.infer<typeof supplierReturnSchema>;
export type SupplierReturnEventInput = z.infer<
  typeof supplierReturnEventSchema
>;
export type SupplierReturnView = SupplierReturnInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  handover?: SupplierReturnEventInput & {
    recordedAt: string;
    recordedBy: string;
  };
  supplierReceipt?: SupplierReturnEventInput & {
    recordedAt: string;
    recordedBy: string;
  };
};
export const supplierReturnFields = [
  {
    key: "requestedQuantity",
    label: "Requested Return Quantity",
    mode: "text",
  },
  { key: "requestedUnit", label: "Requested Return Unit", mode: "text" },
  {
    key: "requestedDestination",
    label: "Proposed Return Destination",
    mode: "text",
  },
  { key: "reason", label: "Reason For Return Request", mode: "area" },
  { key: "sourceName", label: "Request Source", mode: "text" },
  { key: "sourceTimingText", label: "Source Request Timing", mode: "text" },
  { key: "evidence", label: "Request Evidence", mode: "area" },
] as const;
export const supplierReturnEventFields = [
  { key: "quantity", label: "Source Event Quantity", mode: "text" },
  { key: "unitText", label: "Source Event Unit", mode: "text" },
  {
    key: "partyContext",
    label: "Other Party And Receiving Context",
    mode: "area",
  },
  {
    key: "conditionContext",
    label: "Item Condition Or Disposition As Supplied",
    mode: "area",
  },
  { key: "sourceName", label: "Event Source", mode: "text" },
  { key: "sourceTimingText", label: "Source Event Timing", mode: "text" },
  { key: "evidence", label: "Event Evidence", mode: "area" },
] as const;
