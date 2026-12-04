import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
const text = z
  .string()
  .trim()
  .min(1, "Enter The Responsibility Context")
  .max(2000);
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
export const assignmentFields = [
  { key: "responsibility", label: "Responsibility Or Function", mode: "text" },
  { key: "serviceContext", label: "Service Or Team Context", mode: "area" },
  { key: "locationContext", label: "Room Or Work Location", mode: "text" },
  {
    key: "supervisionContext",
    label: "Reporting And Supervision",
    mode: "area",
  },
  { key: "coverContext", label: "Temporary Cover Context", mode: "area" },
  { key: "effectiveFrom", label: "Effective From", mode: "date" },
  { key: "effectiveThrough", label: "Effective Through", mode: "date" },
  { key: "periodContext", label: "Period And Uncertainty", mode: "area" },
  {
    key: "sourceState",
    label: "Source-Reported Assignment State",
    mode: "text",
  },
  { key: "sourceEvidence", label: "Decision Or Source Evidence", mode: "area" },
] as const;
export const assignmentInputSchema = z
  .object({
    engagementId: text,
    engagementVersion: z.number().int().positive(),
    responsibility: text,
    serviceContext: optional,
    locationContext: optional,
    supervisionContext: optional,
    coverContext: optional,
    effectiveFrom: date,
    effectiveThrough: date,
    periodContext: text,
    sourceState: text,
    sourceEvidence: text,
  })
  .strict()
  .superRefine((value, context) => {
    if (!value.serviceContext && !value.locationContext)
      context.addIssue({
        code: "custom",
        path: ["serviceContext"],
        message: "Record The Related Service, Team Or Work Location",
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
export type AssignmentInput = z.input<typeof assignmentInputSchema>;
export type AssignmentVersion = z.output<typeof assignmentInputSchema> & {
  version: number;
  personId: string;
  personName: string;
  engagementDesignation: string;
  recordedAt: string;
  recordedBy: string;
  changeReason?: string;
};
export type AssignmentView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  versions: AssignmentVersion[];
};
