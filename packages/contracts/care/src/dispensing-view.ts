import { z } from "zod";
import { isDecimalAmount, compareDecimalAmounts } from "@rikuj/values/decimal";
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
export const supplyInputSchema = z
  .object({
    prescriptionId: z.string().min(1, "Select The Issued Prescription"),
    prescriptionVersion: z.number().int().positive(),
    lineId: z.string().min(1, "Select The Prescribed Item"),
    suppliedDescription: z
      .string()
      .trim()
      .min(1, "Record The Supplied Product As Described")
      .max(300),
    quantity: z
      .string()
      .refine(
        (value) =>
          isDecimalAmount(value) && compareDecimalAmounts(value, "0") > 0,
        "Enter A Positive Exact Supply Quantity",
      ),
    unitText: z.string().trim().min(1, "Record The Supplied Unit").max(100),
    sourceSupplyReference: optional,
    sourceParty: z.string().trim().min(1, "Record The Preparing Source Party"),
    sourceTimingText: z
      .string()
      .trim()
      .min(1, "Record The Source Preparation Timing"),
    sourceContext: z
      .string()
      .trim()
      .min(1, "Record The Preparation Source")
      .max(5000),
    matchBasis: z
      .string()
      .trim()
      .min(1, "Record How The Supplied Item Relates To This Instruction")
      .max(5000),
    holdingId: optional,
  })
  .strict();
export type SupplyInput = z.infer<typeof supplyInputSchema>;
export type SupplyView = SupplyInput & {
  publicId: string;
  patientId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  handover?: {
    sourceParty: string;
    sourceTimingText: string;
    recipientContext: string;
    evidence: string;
    stockMovementId?: string;
    recordedAt: string;
    recordedBy: string;
  };
};
export const supplyFields = [
  {
    key: "suppliedDescription",
    label: "Supplied Product As Described",
    mode: "text",
  },
  { key: "quantity", label: "Prepared Quantity", mode: "text" },
  { key: "unitText", label: "Supplied Unit", mode: "text" },
  {
    key: "sourceSupplyReference",
    label: "Source Supply Reference",
    mode: "text",
  },
  { key: "sourceParty", label: "Preparing Source Party", mode: "text" },
  { key: "sourceTimingText", label: "Source Preparation Timing", mode: "text" },
  { key: "sourceContext", label: "Preparation Source", mode: "area" },
  {
    key: "matchBasis",
    label: "Instruction And Product Association Basis",
    mode: "area",
  },
] as const;

export const supplyReturnSchema = z
  .object({
    supplyId: z.string().min(1, "Select The Recorded Handover"),
    requestedQuantity: z
      .string()
      .refine(
        (value) =>
          isDecimalAmount(value) && compareDecimalAmounts(value, "0") > 0,
        "Enter A Positive Exact Requested Quantity",
      ),
    requestedUnit: z.string().trim().min(1, "Record The Requested Return Unit"),
    sourceReturnReference: optional,
    sourceParty: z.string().trim().min(1, "Record The Requesting Source Party"),
    sourceTimingText: z
      .string()
      .trim()
      .min(1, "Record The Source Request Timing"),
    reason: z
      .string()
      .trim()
      .min(1, "Record The Source Return Reason")
      .max(5000),
    sourceContext: z
      .string()
      .trim()
      .min(1, "Record The Return Request Source")
      .max(5000),
  })
  .strict();
export type SupplyReturnInput = z.infer<typeof supplyReturnSchema>;
export const returnReceiptSchema = z
  .object({
    receivedQuantity: z
      .string()
      .refine(
        (value) =>
          isDecimalAmount(value) && compareDecimalAmounts(value, "0") > 0,
        "Enter A Positive Exact Received Quantity",
      ),
    receivedUnit: z.string().trim().min(1, "Record The Received Unit"),
    sourceParty: z.string().trim().min(1, "Record The Receiving Source Party"),
    sourceTimingText: z
      .string()
      .trim()
      .min(1, "Record The Source Receipt Timing"),
    conditionText: z
      .string()
      .trim()
      .min(1, "Record The Received Condition As Supplied"),
    custodyContext: z
      .string()
      .trim()
      .min(1, "Record The Source Custody Context"),
    evidence: z.string().trim().min(1, "Record The Receipt Evidence").max(5000),
  })
  .strict();
export type ReturnReceiptInput = z.infer<typeof returnReceiptSchema>;
export type SupplyReturnView = SupplyReturnInput & {
  publicId: string;
  patientId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  receipt?: ReturnReceiptInput & { recordedAt: string; recordedBy: string };
};
export const supplyReturnFields = [
  {
    key: "requestedQuantity",
    label: "Requested Return Quantity",
    mode: "text",
  },
  { key: "requestedUnit", label: "Requested Return Unit", mode: "text" },
  {
    key: "sourceReturnReference",
    label: "Source Return Reference",
    mode: "text",
  },
  { key: "sourceParty", label: "Requesting Source Party", mode: "text" },
  { key: "sourceTimingText", label: "Source Request Timing", mode: "text" },
  { key: "reason", label: "Return Reason As Supplied", mode: "area" },
  { key: "sourceContext", label: "Return Request Source", mode: "area" },
] as const;
export const returnReceiptFields = [
  { key: "receivedQuantity", label: "Received Quantity", mode: "text" },
  { key: "receivedUnit", label: "Received Unit", mode: "text" },
  { key: "sourceParty", label: "Receiving Source Party", mode: "text" },
  { key: "sourceTimingText", label: "Source Receipt Timing", mode: "text" },
  { key: "conditionText", label: "Condition As Supplied", mode: "area" },
  { key: "custodyContext", label: "Source Custody Context", mode: "area" },
  { key: "evidence", label: "Receipt Evidence", mode: "area" },
] as const;
