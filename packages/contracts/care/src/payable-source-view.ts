import { z } from "zod";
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
function referencePair(
  value: { sourceReference?: string; referenceIssuer?: string },
  ctx: z.RefinementCtx,
) {
  if (!!value.sourceReference !== !!value.referenceIssuer)
    ctx.addIssue({
      code: "custom",
      path: ["referenceIssuer"],
      message: "Record Both Source Reference And Issuer, Or Neither",
    });
}
export const payableSourceInputSchema = sourceEvidenceSchema
  .extend({
    counterpartyName: text("Record The Supplier Or Partner"),
    purposeText: text("Record The Goods Or Services And The Source Obligation"),
    responsiblePartyContext: text(
      "Record Who Is Reported To Owe This Amount Or Its Uncertainty",
    ),
    obligationContext: text(
      "Record Invoice Acceptance, Dispute Or Uncertainty",
    ),
    dueContext: text(
      "Record The Source Due Terms Or That They Are Not Supplied",
    ),
    sourceReference: optional,
    referenceIssuer: optional,
    orderId: optional,
    orderVersion: z.number().int().positive().optional(),
    goodsReceiptId: optional,
    associationBasis: optional,
    ...sourceMoneyShape,
  })
  .superRefine((value, ctx) => {
    validateSourceMoney(value, ctx);
    referencePair(value, ctx);
    if (!!value.orderId !== !!value.orderVersion)
      ctx.addIssue({
        code: "custom",
        path: ["orderVersion"],
        message: "Select An Exact Order Version Or Leave Both Unlinked",
      });
    if ((value.orderId || value.goodsReceiptId) && !value.associationBasis)
      ctx.addIssue({
        code: "custom",
        path: ["associationBasis"],
        message:
          "Record How The Invoice Or Obligation Relates To The Order Or Receipt",
      });
  });
export const payableSourceEventOptions = [
  { value: "acceptance", label: "Acceptance As Reported" },
  { value: "dispute", label: "Dispute Or Query" },
  { value: "credit", label: "Supplier Credit As Reported" },
  { value: "payment", label: "Payment As Reported" },
  { value: "recipient_receipt", label: "Recipient Receipt As Reported" },
  { value: "coordination", label: "Coordination Note" },
] as const;
export const payableSourceEventSchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "acceptance",
      "dispute",
      "credit",
      "payment",
      "recipient_receipt",
      "coordination",
    ]),
    scopeText: text(
      "Record What This Evidence Establishes And What Remains Open",
    ),
    recipientContext: optional,
    sourceReference: optional,
    referenceIssuer: optional,
    documentIds: z
      .array(z.string())
      .max(0, "Supplier Evidence Is Not A Patient Document"),
    ...sourceMoneyShape,
  })
  .superRefine((value, ctx) => {
    validateSourceMoney(value, ctx);
    referencePair(value, ctx);
    if (
      (value.kind === "payment" || value.kind === "recipient_receipt") &&
      !value.recipientContext
    )
      ctx.addIssue({
        code: "custom",
        path: ["recipientContext"],
        message: "Record The Source Recipient Or Its Uncertainty",
      });
  });
export type PayableSourceInput = z.infer<typeof payableSourceInputSchema>;
export type PayableSourceEventInput = z.infer<typeof payableSourceEventSchema>;
export type PayableSourceView = PayableSourceInput &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    orderSnapshot?: {
      publicId: string;
      version: number;
      supplierName: string;
      sourceIssueRecorded: boolean;
      items: {
        lineId: string;
        description: string;
        quantity: string;
        unitText: string;
      }[];
    };
    receiptSnapshot?: {
      publicId: string;
      orderId: string;
      orderVersion: number;
      lineId: string;
      deliveredQuantity: string;
      deliveredUnit: string;
      acceptedQuantity?: string;
      heldQuantity?: string;
      rejectedQuantity?: string;
      decisionUnit?: string;
      acceptanceRecordedAt?: string;
    };
    events: (PayableSourceEventInput &
      RecordedSourceEvidence & { publicId: string; documents: [] })[];
  };
export const payableSourceFields = [
  { key: "counterpartyName", label: "Supplier Or Partner", mode: "text" },
  {
    key: "purposeText",
    label: "Goods Or Services And Obligation",
    mode: "area",
  },
  {
    key: "responsiblePartyContext",
    label: "Responsible Party As Reported",
    mode: "area",
  },
  {
    key: "obligationContext",
    label: "Acceptance Dispute Or Uncertainty",
    mode: "area",
  },
  { key: "dueContext", label: "Due Terms Or Uncertainty", mode: "area" },
  ...sourceMoneyFieldDefinitions,
  {
    key: "sourceReference",
    label: "Invoice Or Source Reference",
    mode: "text",
  },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
  {
    key: "associationBasis",
    label: "Order And Receipt Association Basis",
    mode: "area",
  },
  ...sourceEvidenceFieldDefinitions,
] as const;
export const payableSourceEventFields = [
  { key: "scopeText", label: "Source Outcome And Open Work", mode: "area" },
  ...sourceMoneyFieldDefinitions,
  {
    key: "recipientContext",
    label: "Source Recipient Or Uncertainty",
    mode: "area",
  },
  { key: "sourceReference", label: "Source Reference", mode: "text" },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
  ...sourceEvidenceFieldDefinitions,
] as const;
export function payableSourceProgress(row: PayableSourceView) {
  const kind = row.events.at(-1)?.kind;
  return kind
    ? payableSourceEventOptions.find((option) => option.value === kind)!.label
    : "Obligation Report Recorded";
}
