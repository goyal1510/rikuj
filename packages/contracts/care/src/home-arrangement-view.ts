import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
import { sourceEvidenceSchema } from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Arrangement Context")
  .max(5000);
const date = optionalSourceText.refine(
  (value) => !value || isCivilDate(value),
  "Enter A Valid Date",
);
export const homeArrangementOptions = [
  { value: "proposed", label: "Proposed Arrangement Account" },
  { value: "agreed", label: "Source Agreement Account" },
  { value: "ended", label: "Source End Of Arrangement Account" },
] as const;
export const homeArrangementFields = [
  { key: "title", label: "Service Arrangement", mode: "text" },
  {
    key: "partiesContext",
    label: "Patient, Purchaser And Operating Parties",
    mode: "area",
  },
  { key: "serviceScope", label: "Service Scope And Exclusions", mode: "area" },
  {
    key: "careResponsibility",
    label: "Responsible Care Team And Limits",
    mode: "area",
  },
  {
    key: "locationContext",
    label: "Home Location And Access Context",
    mode: "area",
  },
  { key: "timingContext", label: "Period And Schedule Context", mode: "area" },
  { key: "effectiveFrom", label: "Source Period From", mode: "date" },
  { key: "effectiveThrough", label: "Source Period Through", mode: "date" },
  {
    key: "instructionContext",
    label: "Clinical Instruction Basis And Review Gaps",
    mode: "area",
  },
  {
    key: "staffingContext",
    label: "Staff Model And Cover Context",
    mode: "area",
  },
  {
    key: "payerContext",
    label: "Payer And Purchaser Responsibility",
    mode: "area",
  },
  {
    key: "commercialContext",
    label: "Commercial Scope And Uncertainty",
    mode: "area",
  },
  {
    key: "equipmentContext",
    label: "Equipment And Supply Responsibility",
    mode: "area",
  },
  {
    key: "sourceReference",
    label: "Source Arrangement Reference",
    mode: "text",
  },
  { key: "sourceIssuer", label: "Source Reference Issuer", mode: "text" },
] as const;
export const homeArrangementSchema = sourceEvidenceSchema
  .extend({
    requestId: text,
    requestEventCount: z.number().int().nonnegative(),
    title: text,
    accountKind: z.enum(["proposed", "agreed", "ended"]),
    partiesContext: text,
    serviceScope: text,
    careResponsibility: text,
    locationContext: text,
    timingContext: text,
    effectiveFrom: date,
    effectiveThrough: date,
    instructionContext: text,
    staffingContext: text,
    payerContext: text,
    commercialContext: text,
    equipmentContext: text,
    sourceReference: optionalSourceText,
    sourceIssuer: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "Home-Service Arrangement Files Are Not Available"),
  })
  .strict()
  .superRefine((value, ctx) => {
    if (Boolean(value.sourceReference) !== Boolean(value.sourceIssuer))
      ctx.addIssue({
        code: "custom",
        path: ["sourceReference"],
        message: "Keep The Source Reference And Issuer Together",
      });
    if (
      value.effectiveFrom &&
      value.effectiveThrough &&
      value.effectiveFrom > value.effectiveThrough
    )
      ctx.addIssue({
        code: "custom",
        path: ["effectiveThrough"],
        message: "End Date Must Not Precede Start Date",
      });
  });
export type HomeArrangementInput = z.input<typeof homeArrangementSchema>;
export type HomeArrangementVersion = z.output<typeof homeArrangementSchema> & {
  version: number;
  recordedAt: string;
  recordedBy: string;
  changeReason?: string;
  requestTitle: string;
  patientId?: string;
  patientName?: string;
  requestDecisionSnapshot?: {
    publicId: string;
    kind: string;
    scopeText: string;
    responsibleContext: string;
    instructionContext: string;
  };
};
export type HomeArrangementView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  requestId: string;
  versions: HomeArrangementVersion[];
};
