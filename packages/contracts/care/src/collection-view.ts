import { z } from "zod";
import { isDecimalAmount, compareDecimalAmounts } from "@rikuj/values/decimal";
import { sourceEvidenceSchema } from "./source-evidence-view";
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
const amount = z
  .string()
  .refine(
    (value) => isDecimalAmount(value) && compareDecimalAmounts(value, "0") > 0,
    "Enter An Exact Positive Amount",
  );
export const collectionInputSchema = sourceEvidenceSchema
  .extend({
    patientId: optional,
    patientAssociationContext: z
      .string()
      .trim()
      .min(1, "Record The Patient Association Or Why It Is Unmatched")
      .max(5000),
    payerContext: z
      .string()
      .trim()
      .min(1, "Record Who Is Reported To Have Paid")
      .max(5000),
    recipientContext: z
      .string()
      .trim()
      .min(1, "Record The Intended Receiving Account Or Counter")
      .max(5000),
    reportedAmount: amount,
    currency: z.string().trim().min(1, "Record The Reported Currency").max(20),
    purposeText: z
      .string()
      .trim()
      .min(1, "Record The Payment Or Advance Purpose")
      .max(5000),
    modeText: z
      .string()
      .trim()
      .min(1, "Record The Reported Payment Mode")
      .max(300),
    transactionReference: optional,
    referenceIssuer: optional,
    receiptReference: optional,
    receiptIssuer: optional,
  })
  .superRefine((value, ctx) => {
    if (!!value.transactionReference !== !!value.referenceIssuer)
      ctx.addIssue({
        code: "custom",
        path: ["referenceIssuer"],
        message: "Record Both Transaction Reference And Its Issuer, Or Neither",
      });
    if (!!value.receiptReference !== !!value.receiptIssuer)
      ctx.addIssue({
        code: "custom",
        path: ["receiptIssuer"],
        message: "Record Both Receipt Reference And Its Issuer, Or Neither",
      });
  });
export const collectionEvidenceSchema = sourceEvidenceSchema
  .extend({
    outcome: z.enum([
      "received",
      "not_received",
      "reversal_reported",
      "uncertain",
    ]),
    amount: z.preprocess(
      (value) => (value === "" ? undefined : value),
      amount.optional(),
    ),
    currency: optional,
    recipientContext: z
      .string()
      .trim()
      .min(1, "Record The Receiving Context Established By This Evidence")
      .max(5000),
    reconciliationContext: z
      .string()
      .trim()
      .min(1, "Record What This Evidence Establishes And What Remains Open")
      .max(10000),
  })
  .superRefine((value, ctx) => {
    if ((value.amount !== undefined) !== !!value.currency)
      ctx.addIssue({
        code: "custom",
        path: ["currency"],
        message: "Record Both Evidenced Amount And Currency, Or Neither",
      });
    if (value.outcome === "received" && value.amount === undefined)
      ctx.addIssue({
        code: "custom",
        path: ["amount"],
        message: "Record The Actual Received Amount And Currency",
      });
  });
export type CollectionInput = z.infer<typeof collectionInputSchema>;
export type CollectionEvidenceInput = z.infer<typeof collectionEvidenceSchema>;
export type CollectionEvidenceView = CollectionEvidenceInput & {
  publicId: string;
  recordedAt: string;
  recordedBy: string;
};
export type CollectionView = CollectionInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  events: CollectionEvidenceView[];
};
export const collectionOutcomeLabels = {
  received: "Receipt Confirmed",
  not_received: "Not Received",
  reversal_reported: "Reversal Reported",
  uncertain: "Uncertain",
} as const;
export const collectionFields = [
  {
    key: "patientAssociationContext",
    label: "Patient Association Or Unmatched Context",
    mode: "area",
  },
  { key: "payerContext", label: "Reported Paying Party", mode: "text" },
  {
    key: "recipientContext",
    label: "Intended Receiving Account Or Counter",
    mode: "text",
  },
  { key: "reportedAmount", label: "Reported Amount", mode: "text" },
  { key: "currency", label: "Reported Currency", mode: "text" },
  { key: "purposeText", label: "Payment Or Advance Purpose", mode: "area" },
  { key: "modeText", label: "Reported Payment Mode", mode: "text" },
  {
    key: "transactionReference",
    label: "Transaction Reference If Supplied",
    mode: "text",
  },
  {
    key: "referenceIssuer",
    label: "Transaction Reference Issuer",
    mode: "text",
  },
  {
    key: "receiptReference",
    label: "Receipt Reference If Supplied",
    mode: "text",
  },
  { key: "receiptIssuer", label: "Receipt Issuer", mode: "text" },
  { key: "sourceName", label: "Report Source", mode: "text" },
  { key: "sourceTimingText", label: "Source Payment Timing", mode: "text" },
  { key: "evidence", label: "Reported Payment Evidence", mode: "area" },
] as const;
export const collectionEvidenceFields = [
  { key: "amount", label: "Evidenced Amount If Established", mode: "text" },
  { key: "currency", label: "Evidenced Currency", mode: "text" },
  {
    key: "recipientContext",
    label: "Evidenced Receiving Account Or Counter",
    mode: "text",
  },
  {
    key: "sourceName",
    label: "Confirmation Or Exception Source",
    mode: "text",
  },
  {
    key: "sourceTimingText",
    label: "Source Confirmation Or Exception Timing",
    mode: "text",
  },
  {
    key: "evidence",
    label: "Supporting Confirmation Or Exception Evidence",
    mode: "area",
  },
  {
    key: "reconciliationContext",
    label: "Established Facts And Open Differences",
    mode: "area",
  },
] as const;
