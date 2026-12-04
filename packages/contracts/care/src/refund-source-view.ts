import { z } from "zod";
import {
  sourceEvidenceSchema,
  sourceEvidenceFieldDefinitions,
  type RecordedSourceEvidence,
  type SourceDocumentSnapshot,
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
const common = {
  ...sourceMoneyShape,
  sourceReference: optional,
  referenceIssuer: optional,
  documentIds: z.array(z.string().min(1)).max(50),
};
function sourceRef(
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
export const refundSourceInputSchema = sourceEvidenceSchema
  .extend({
    ...common,
    patientId: optional,
    collectionId: optional,
    associationContext: text(
      "Record The Patient And Original Collection Association Or Its Uncertainty",
    ),
    requestKind: z.enum(["refund", "credit"]),
    requestedByContext: text("Record Who Requested The Credit Or Refund"),
    recipientContext: text("Record The Requested Recipient Or Its Uncertainty"),
    reason: text("Record The Request Reason And What Is Unverified"),
  })
  .superRefine((value, ctx) => {
    validateSourceMoney(value, ctx);
    sourceRef(value, ctx);
  });
export const refundSourceEventSchema = sourceEvidenceSchema
  .extend({
    ...common,
    kind: z.enum([
      "decision",
      "internal_credit",
      "payout",
      "recipient_receipt",
      "coordination",
    ]),
    scopeText: text(
      "Record What This Source Establishes And What Remains Open",
    ),
    recipientContext: optional,
  })
  .superRefine((value, ctx) => {
    validateSourceMoney(value, ctx);
    sourceRef(value, ctx);
    if (
      (value.kind === "payout" || value.kind === "recipient_receipt") &&
      !value.recipientContext
    )
      ctx.addIssue({
        code: "custom",
        path: ["recipientContext"],
        message: "Record The Source Recipient Or Its Uncertainty",
      });
  });
export type RefundSourceInput = z.infer<typeof refundSourceInputSchema>;
export type RefundSourceEventInput = z.infer<typeof refundSourceEventSchema>;
export type RefundSourceView = RefundSourceInput &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    collectionSnapshot?: {
      publicId: string;
      reportedAmount: string;
      currency: string;
      payerContext: string;
      recipientContext: string;
      latestSourceEvidence?: {
        publicId: string;
        outcome: string;
        amount?: string;
        currency?: string;
      };
    };
    documents: SourceDocumentSnapshot[];
    events: (RefundSourceEventInput &
      RecordedSourceEvidence & {
        publicId: string;
        documents: SourceDocumentSnapshot[];
      })[];
  };
export const refundRequestKindOptions = [
  { value: "refund", label: "Refund Request" },
  { value: "credit", label: "Internal Credit Request" },
] as const;
export const refundSourceEventOptions = [
  { value: "decision", label: "Supplied Decision" },
  { value: "internal_credit", label: "Internal Credit As Reported" },
  { value: "payout", label: "Payout As Reported" },
  { value: "recipient_receipt", label: "Recipient Receipt As Reported" },
  { value: "coordination", label: "Coordination Note" },
] as const;
export const refundSourceEventFields = [
  { key: "scopeText", label: "Source Outcome And Open Work", mode: "area" },
  ...sourceMoneyFieldDefinitions,
  { key: "sourceReference", label: "Source Reference", mode: "text" },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
  {
    key: "recipientContext",
    label: "Source Recipient Or Uncertainty",
    mode: "area",
  },
  ...sourceEvidenceFieldDefinitions,
] as const;
export function refundSourceProgress(row: RefundSourceView) {
  const kind = row.events.at(-1)?.kind;
  return kind
    ? refundSourceEventOptions.find((option) => option.value === kind)!.label
    : "Request Recorded";
}
