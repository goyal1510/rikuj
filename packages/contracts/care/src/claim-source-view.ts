import { z } from "zod";
import { sourceFinancialObservationSchema } from "./source-financial-observation-view";
import type {
  RecordedSourceEvidence,
  SourceDocumentSnapshot,
} from "./source-evidence-view";
const text = (message: string) => z.string().trim().min(1, message).max(5000);
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
export const claimSourceInputSchema =
  sourceFinancialObservationSchema.safeExtend({
    patientId: text("Select A Local Patient"),
    sourceReference: text("Record The Supplied Claim Reference"),
    referenceIssuer: text("Record Who Issued The Claim Reference"),
    claimRouteText: text("Record The Claim Route As Supplied"),
    payerContext: text("Record The Payer Or Administrator As Supplied"),
    claimantContext: text("Record Who Made The Claim"),
    recipientContext: text(
      "Record The Intended Payment Recipient Or Its Uncertainty",
    ),
    fundingCaseId: optional,
  });
export const claimSourceEventSchema = sourceFinancialObservationSchema
  .safeExtend({
    kind: z.enum([
      "receipt",
      "query",
      "response",
      "decision",
      "payout",
      "coordination",
    ]),
    recipientContext: optional,
  })
  .superRefine((value, ctx) => {
    if (value.kind === "payout" && !value.recipientContext)
      ctx.addIssue({
        code: "custom",
        path: ["recipientContext"],
        message: "Record The Source Payout Recipient Or Its Uncertainty",
      });
  });
export type ClaimSourceInput = z.infer<typeof claimSourceInputSchema>;
export type ClaimSourceEventInput = z.infer<typeof claimSourceEventSchema>;
export type ClaimSourceView = ClaimSourceInput &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    fundingSnapshot?: {
      publicId: string;
      purpose: string;
      serviceScope: string;
      eventIds: string[];
    };
    documents: SourceDocumentSnapshot[];
    events: (ClaimSourceEventInput &
      RecordedSourceEvidence & {
        publicId: string;
        documents: SourceDocumentSnapshot[];
      })[];
  };
export const claimSourceEventOptions = [
  { value: "receipt", label: "Source Receipt" },
  { value: "query", label: "Supplied Query" },
  { value: "response", label: "Supplied Response" },
  { value: "decision", label: "Source Decision" },
  { value: "payout", label: "Payout As Reported" },
  { value: "coordination", label: "Coordination Note" },
] as const;
export function claimSourceProgress(row: ClaimSourceView) {
  const kind = row.events.at(-1)?.kind;
  return kind
    ? claimSourceEventOptions.find((option) => option.value === kind)!.label
    : "Supplied Claim Recorded";
}
