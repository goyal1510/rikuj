import { sourceFinancialObservationSchema } from "./source-financial-observation-view";
import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
  type SourceDocumentSnapshot,
} from "./source-evidence-view";
import { isCivilDate } from "@rikuj/values/civil-date";
const text = (message: string) => z.string().trim().min(1, message).max(5000);
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
const date = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().refine(isCivilDate, "Enter A Valid Source Date").optional(),
);
export const fundingCaseInputSchema = sourceEvidenceSchema
  .extend({
    patientId: text("Select A Local Patient"),
    purpose: text("Record The Funding Work Purpose"),
    routeText: text("Record The Funding Route As Supplied"),
    serviceScope: text("Record The Care Or Service Scope"),
    coordinatingParty: text(
      "Record The Payer, Scheme, Employer Or Responsible Source Context",
    ),
    arrangementId: optional,
    arrangementVersion: z.number().int().positive().optional(),
    sourceFrom: date,
    sourceThrough: date,
    periodContext: text(
      "Record The Requested Service Period Or Its Uncertainty",
    ),
    coordinationContext: text(
      "Record Who Handles The Next Administrative Work",
    ),
    documentIds: z.array(z.string().min(1)).max(50),
  })
  .superRefine((value, ctx) => {
    if (!!value.arrangementId !== !!value.arrangementVersion)
      ctx.addIssue({
        code: "custom",
        path: ["arrangementId"],
        message: "Select Both Arrangement And Its Exact Version, Or Neither",
      });
    if (
      value.sourceFrom &&
      value.sourceThrough &&
      value.sourceThrough < value.sourceFrom
    )
      ctx.addIssue({
        code: "custom",
        path: ["sourceThrough"],
        message: "Source End Cannot Precede Its Start",
      });
  });
export const fundingCaseEventSchema =
  sourceFinancialObservationSchema.safeExtend({
    kind: z.enum(["query", "response", "decision", "coordination"]),
  });
export type FundingCaseInput = z.infer<typeof fundingCaseInputSchema>;
export type FundingCaseEventInput = z.infer<typeof fundingCaseEventSchema>;
export type FundingCaseView = FundingCaseInput &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    arrangementSnapshot?: {
      name: string;
      arrangementTypeText: string;
      version: number;
      policyReference?: string;
      memberReference?: string;
    };
    documents: SourceDocumentSnapshot[];
    events: (FundingCaseEventInput &
      RecordedSourceEvidence & {
        publicId: string;
        documents: SourceDocumentSnapshot[];
      })[];
  };
export const fundingCaseEventOptions = [
  { value: "query", label: "Supplied Query" },
  { value: "response", label: "Supplied Response" },
  { value: "decision", label: "Source Decision" },
  { value: "coordination", label: "Coordination Note" },
] as const;
export function fundingCaseProgress(row: FundingCaseView) {
  const kind = row.events.at(-1)?.kind;
  return kind
    ? fundingCaseEventOptions.find((option) => option.value === kind)!.label
    : "Work Recorded";
}
