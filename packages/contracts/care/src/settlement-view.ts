import { z } from "zod";
import {
  isDecimalAmount,
  compareDecimalAmounts,
  subtractDecimalAmounts,
  addDecimalAmounts,
} from "@rikuj/values/decimal";
import {
  sourceEvidenceSchema,
  sourceEvidenceFieldDefinitions,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import {
  sourceMoneyShape,
  sourceMoneyFieldDefinitions,
  validateSourceMoney,
} from "./source-money-view";
const text = (message: string) => z.string().trim().min(1, message).max(5000);
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
const amount = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z
    .string()
    .refine(
      (value) =>
        isDecimalAmount(value) && compareDecimalAmounts(value, "0") >= 0,
      "Enter An Exact Nonnegative Source Amount",
    )
    .optional(),
);
export const settlementInputSchema = sourceEvidenceSchema.extend({
  sourceBatchReference: text("Record The Batch Or Custody Source Reference"),
  referenceIssuer: text("Record The Reference Issuer"),
  providerContext: text("Record The Collection Provider Or Cash Custodian"),
  accountContext: text(
    "Record The Receiving Entity And Account Alias Or Its Uncertainty",
  ),
  periodContext: text("Record The Source Coverage Period Or Its Uncertainty"),
  currency: text("Record The Source Currency"),
  grossAmount: amount,
  feeAmount: amount,
  netAmount: amount,
  amountContext: text(
    "Record What The Gross Fees And Net Amounts Mean Or What Is Unknown",
  ),
  collectionIds: z.array(z.string().min(1)).max(100),
  associationBasis: text(
    "Record The Collection Association Basis Or Its Uncertainty",
  ),
});
export const settlementEventOptions = [
  { value: "custody", label: "Custody Handover As Reported" },
  { value: "bank_credit", label: "Bank Credit As Reported" },
  { value: "bank_reversal", label: "Bank Reversal As Reported" },
  { value: "query", label: "Settlement Query" },
  { value: "coordination", label: "Coordination Note" },
] as const;
export const settlementEventSchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "custody",
      "bank_credit",
      "bank_reversal",
      "query",
      "coordination",
    ]),
    scopeText: text(
      "Record What This Evidence Establishes And What Remains Open",
    ),
    ...sourceMoneyShape,
    sourceReference: optional,
    referenceIssuer: optional,
    recipientContext: optional,
    documentIds: z
      .array(z.string())
      .max(0, "Settlement Evidence Is Not A Patient Document"),
  })
  .superRefine((value, ctx) => {
    validateSourceMoney(value, ctx);
    if (!!value.sourceReference !== !!value.referenceIssuer)
      ctx.addIssue({
        code: "custom",
        path: ["referenceIssuer"],
        message: "Record Both Source Reference And Issuer, Or Neither",
      });
    if (
      (value.kind === "bank_credit" || value.kind === "bank_reversal") &&
      !value.recipientContext
    )
      ctx.addIssue({
        code: "custom",
        path: ["recipientContext"],
        message:
          "Record The Bank Account And Beneficiary Context Or Its Uncertainty",
      });
  });
export const settlementReviewSchema = sourceEvidenceSchema.extend({
  conclusion: z.enum([
    "unresolved",
    "linked_for_review",
    "difference_explained",
  ]),
  basisText: text(
    "Record The Source References, Amounts, Currency, Recipient And Timing Checks",
  ),
  openWork: text(
    "Record Remaining Work Or The Supported Scope Of The Explanation",
  ),
});
export type SettlementInput = z.infer<typeof settlementInputSchema>;
export type SettlementEventInput = z.infer<typeof settlementEventSchema>;
export type SettlementReviewInput = z.infer<typeof settlementReviewSchema>;
export type SettlementView = SettlementInput &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    collectionSnapshots: {
      publicId: string;
      reportedAmount: string;
      currency: string;
      patientId?: string;
      latestEvidenceId?: string;
      receiptOutcome?: string;
      receiptAmount?: string;
      receiptCurrency?: string;
    }[];
    events: (SettlementEventInput &
      RecordedSourceEvidence & { publicId: string; documents: [] })[];
    reviews: (SettlementReviewInput &
      RecordedSourceEvidence & {
        publicId: string;
        basedOnEventIds: string[];
        collectionEvidenceIds: (string | undefined)[];
      })[];
  };
export const settlementFields = [
  {
    key: "sourceBatchReference",
    label: "Batch Or Custody Reference",
    mode: "text",
  },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
  { key: "providerContext", label: "Provider Or Cash Custodian", mode: "text" },
  {
    key: "accountContext",
    label: "Receiving Entity And Account Context",
    mode: "area",
  },
  { key: "periodContext", label: "Source Coverage Period", mode: "area" },
  { key: "currency", label: "Source Currency", mode: "text" },
  { key: "grossAmount", label: "Source Gross If Supplied", mode: "text" },
  { key: "feeAmount", label: "Source Fees If Supplied", mode: "text" },
  { key: "netAmount", label: "Source Net If Supplied", mode: "text" },
  { key: "amountContext", label: "Amount Meaning And Unknowns", mode: "area" },
  {
    key: "associationBasis",
    label: "Collection Association Basis",
    mode: "area",
  },
  ...sourceEvidenceFieldDefinitions,
] as const;
export const settlementEventFields = [
  { key: "scopeText", label: "Source Outcome And Open Work", mode: "area" },
  ...sourceMoneyFieldDefinitions,
  { key: "sourceReference", label: "Source Reference", mode: "text" },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
  {
    key: "recipientContext",
    label: "Source Account And Beneficiary Context",
    mode: "area",
  },
  ...sourceEvidenceFieldDefinitions,
] as const;
export const settlementReviewOptions = [
  { value: "unresolved", label: "Unresolved" },
  { value: "linked_for_review", label: "Source Link Recorded For Review" },
  { value: "difference_explained", label: "Difference Explanation Recorded" },
] as const;
export const settlementReviewFields = [
  { key: "basisText", label: "Source Comparison Basis", mode: "area" },
  {
    key: "openWork",
    label: "Remaining Work Or Explanation Limits",
    mode: "area",
  },
  ...sourceEvidenceFieldDefinitions,
] as const;
/** Numeric comparisons only. Matching amounts never establish purpose, actual bank receipt or reconciliation. */
export function settlementComparison(row: SettlementView) {
  let grossLessFees: string | undefined,
    netDifference: string | undefined,
    linkedReceiptTotal: string | undefined;
  const notes: string[] = [];
  try {
    if (row.grossAmount !== undefined && row.feeAmount !== undefined) {
      grossLessFees = subtractDecimalAmounts(row.grossAmount, row.feeAmount);
      if (compareDecimalAmounts(grossLessFees, "0") < 0)
        notes.push("Source Fees Exceed Gross");
      if (
        row.netAmount !== undefined &&
        compareDecimalAmounts(grossLessFees, row.netAmount) !== 0
      )
        notes.push("Supplied Gross Fees And Net Differ");
    }
    const lastBank = [...row.events]
      .reverse()
      .find(
        (event) =>
          event.kind === "bank_credit" || event.kind === "bank_reversal",
      );
    if (
      lastBank?.kind === "bank_credit" &&
      lastBank.amount !== undefined &&
      lastBank.currency === row.currency &&
      row.netAmount !== undefined
    )
      netDifference = subtractDecimalAmounts(lastBank.amount, row.netAmount);
    if (lastBank?.kind === "bank_reversal")
      notes.push("Later Source Reports A Bank Reversal");
    if (lastBank?.currency && lastBank.currency !== row.currency)
      notes.push("Bank Evidence Currency Differs From Batch");
    if (
      row.collectionSnapshots.length &&
      row.collectionSnapshots.every(
        (item) =>
          item.receiptOutcome === "received" &&
          item.receiptAmount !== undefined &&
          item.receiptCurrency === row.currency,
      )
    )
      linkedReceiptTotal = row.collectionSnapshots.reduce(
        (total, item) => addDecimalAmounts(total, item.receiptAmount!),
        "0",
      );
    if (
      linkedReceiptTotal !== undefined &&
      row.grossAmount !== undefined &&
      compareDecimalAmounts(linkedReceiptTotal, row.grossAmount) !== 0
    )
      notes.push("Captured Collection Receipt Total Differs From Batch Gross");
  } catch {
    notes.push("Comparison Exceeds Supported Decimal Precision");
    grossLessFees = undefined;
    netDifference = undefined;
    linkedReceiptTotal = undefined;
  }
  if (netDifference === undefined)
    notes.push("Bank Comparison Not Established");
  return { grossLessFees, netDifference, linkedReceiptTotal, notes };
}
