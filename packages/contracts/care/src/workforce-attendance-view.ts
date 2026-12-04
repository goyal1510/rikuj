import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
import { sourceEvidenceSchema } from "./source-evidence-view";
const optional = z
  .string()
  .trim()
  .max(2000)
  .transform((value) => value || undefined)
  .optional();
export const workforceAttendanceOptions = [
  { value: "presence", label: "Reported Presence" },
  { value: "absence", label: "Reported Absence" },
  { value: "return_declaration", label: "Return-After-Leave Declaration" },
  { value: "duty_plan", label: "Planned Duty" },
  { value: "service_confirmation", label: "Reported Service Confirmation" },
] as const;
export const workforceAttendanceFields = [
  { key: "activityDate", label: "Activity Date", mode: "date" },
  {
    key: "workContext",
    label: "Duty, Location Or Service Context",
    mode: "area",
  },
  { key: "sourceReference", label: "Source Reference", mode: "text" },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
] as const;
export const workforceAttendanceSchema = sourceEvidenceSchema
  .extend({
    personId: z.string().trim().min(1, "Select A Person"),
    personRevision: z.number().int().positive(),
    assignmentId: optional,
    assignmentVersion: z.number().int().positive().optional(),
    kind: z.enum([
      "presence",
      "absence",
      "return_declaration",
      "duty_plan",
      "service_confirmation",
    ]),
    activityDate: optional.refine(
      (value) => !value || isCivilDate(value),
      "Enter A Valid Activity Date",
    ),
    workContext: z
      .string()
      .trim()
      .min(1, "Describe The Reported Duty Or Service Context")
      .max(5000),
    sourceReference: optional,
    referenceIssuer: optional,
  })
  .strict()
  .superRefine((value, context) => {
    if (Boolean(value.assignmentId) !== Boolean(value.assignmentVersion))
      context.addIssue({
        code: "custom",
        path: ["assignmentId"],
        message: "Keep The Assignment Reference And Version Together",
      });
    if (Boolean(value.sourceReference) !== Boolean(value.referenceIssuer))
      context.addIssue({
        code: "custom",
        path: ["sourceReference"],
        message: "Keep The Source Reference And Issuer Together",
      });
  });
export type WorkforceAttendanceInput = z.input<
  typeof workforceAttendanceSchema
>;
export type WorkforceAttendanceVersion = z.output<
  typeof workforceAttendanceSchema
> & {
  version: number;
  personName: string;
  assignmentResponsibility?: string;
  recordedAt: string;
  recordedBy: string;
  changeReason?: string;
};
export type WorkforceAttendanceView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  versions: WorkforceAttendanceVersion[];
};
export const workforceAttendanceLabel = (
  kind: WorkforceAttendanceInput["kind"],
) => workforceAttendanceOptions.find((option) => option.value === kind)!.label;
