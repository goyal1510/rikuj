import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
const text = z.string().trim().min(1, "Describe The Work Context").max(5000);
const optional = z
  .string()
  .trim()
  .max(5000)
  .transform((value) => value || undefined)
  .optional();
export const facilityWorkFields = [
  { key: "title", label: "Work Request", mode: "text" },
  { key: "locationContext", label: "Affected Location", mode: "text" },
  { key: "concern", label: "Reported Concern", mode: "area" },
  {
    key: "impactContext",
    label: "Reported Impact And Interim Arrangement",
    mode: "area",
  },
  {
    key: "requestedTeam",
    label: "Requested Team Or Organisation",
    mode: "text",
  },
] as const;
export const facilityWorkSchema = sourceEvidenceSchema
  .extend({
    title: text,
    locationContext: text,
    concern: text,
    impactContext: optional,
    requestedTeam: text,
  })
  .strict();
export type FacilityWorkInput = z.infer<typeof facilityWorkSchema>;
export const facilityWorkActivityOptions = [
  { value: "clarification", label: "Source Clarification" },
  { value: "allocation", label: "Allocation Reported" },
  { value: "acceptance", label: "Responsibility Accepted" },
  { value: "work_report", label: "Work Reported" },
  { value: "restoration_check", label: "Restoration Check Reported" },
  { value: "continuing_problem", label: "Continuing Problem Reported" },
  { value: "closure_report", label: "Closure Reported" },
] as const;
export const facilityWorkActivityFields = [
  { key: "scopeText", label: "Work Or Check Details", mode: "area" },
  {
    key: "responsibleContext",
    label: "Responsible Or Receiving Person And Team",
    mode: "text",
  },
] as const;
export const facilityWorkActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "clarification",
      "allocation",
      "acceptance",
      "work_report",
      "restoration_check",
      "continuing_problem",
      "closure_report",
    ]),
    scopeText: text,
    responsibleContext: optional,
    documentIds: z
      .array(z.string())
      .max(0, "General Facilities File Storage Is Not Available"),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.kind === "acceptance" && !value.responsibleContext)
      context.addIssue({
        code: "custom",
        path: ["responsibleContext"],
        message: "Name Who Accepted Responsibility",
      });
  });
export type FacilityWorkActivityInput = z.input<
  typeof facilityWorkActivitySchema
>;
export type FacilityWorkActivity = z.output<
  typeof facilityWorkActivitySchema
> & { publicId: string; recordedAt: string; recordedBy: string };
export type FacilityWorkView = FacilityWorkInput &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    events: FacilityWorkActivity[];
  };
export function latestFacilityWorkActivity(row: FacilityWorkView) {
  return [...row.events]
    .reverse()
    .find((event) => event.kind !== "clarification");
}
export function facilityWorkProgress(row: FacilityWorkView) {
  const last = latestFacilityWorkActivity(row);
  return last
    ? facilityWorkActivityOptions.find((option) => option.value === last.kind)!
        .label
    : "Requested";
}
export function facilityWorkResponsibility(row: FacilityWorkView) {
  return (
    [...row.events].reverse().find((event) => event.responsibleContext)
      ?.responsibleContext ?? row.requestedTeam
  );
}
