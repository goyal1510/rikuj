import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
const text = z.string().trim().min(1, "Enter The Stated Context").max(2000);
const optional = z
  .string()
  .trim()
  .max(2000)
  .transform((value) => value || undefined)
  .optional();
const date = optional.refine(
  (value) => !value || isCivilDate(value),
  "Enter A Valid Date",
);
export const engagementFields = [
  { key: "relationship", label: "Work Relationship", mode: "text" },
  {
    key: "engagingParty",
    label: "Engaging Organisation Or Person",
    mode: "text",
  },
  { key: "employerContext", label: "Employer Or Agency Context", mode: "area" },
  { key: "designation", label: "Engagement Designation", mode: "text" },
  { key: "sourceReference", label: "Source Reference", mode: "text" },
  { key: "sourceIssuer", label: "Reference Issuer", mode: "text" },
  { key: "effectiveFrom", label: "Effective From", mode: "date" },
  { key: "effectiveThrough", label: "Effective Through", mode: "date" },
  { key: "periodContext", label: "Period And Uncertainty", mode: "area" },
  { key: "sourceEvidence", label: "Source Evidence", mode: "area" },
] as const;
export const engagementInputSchema = z
  .object({
    personId: text,
    personRevision: z.number().int().positive(),
    facilityIds: z
      .array(text)
      .min(1, "Select At Least One Related Clinic")
      .refine(
        (ids) => new Set(ids).size === ids.length,
        "Do Not Repeat Clinics",
      ),
    relationship: text,
    engagingParty: text,
    employerContext: optional,
    designation: text,
    sourceReference: optional,
    sourceIssuer: optional,
    effectiveFrom: date,
    effectiveThrough: date,
    periodContext: text,
    sourceEvidence: text,
  })
  .strict()
  .superRefine((value, context) => {
    if (Boolean(value.sourceReference) !== Boolean(value.sourceIssuer))
      context.addIssue({
        code: "custom",
        path: ["sourceReference"],
        message: "Keep The Source Reference And Issuer Together",
      });
    if (
      value.effectiveFrom &&
      value.effectiveThrough &&
      value.effectiveFrom > value.effectiveThrough
    )
      context.addIssue({
        code: "custom",
        path: ["effectiveThrough"],
        message: "End Date Must Not Precede Start Date",
      });
  });
export type EngagementInput = z.input<typeof engagementInputSchema>;
export type EngagementVersion = z.output<typeof engagementInputSchema> & {
  version: number;
  personName: string;
  recordedAt: string;
  recordedBy: string;
  changeReason?: string;
};
export type EngagementView = {
  publicId: string;
  organizationId: string;
  versions: EngagementVersion[];
};
