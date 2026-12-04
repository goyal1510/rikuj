import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
import { sourceEvidenceSchema } from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Planned Service Context")
  .max(5000);
const date = optionalSourceText.refine(
  (value) => !value || isCivilDate(value),
  "Enter A Valid Date",
);
const time = optionalSourceText.refine(
  (value) => !value || /^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(value),
  "Enter A Valid Local Time",
);
export const homeServiceFields = [
  { key: "title", label: "Planned Home Service", mode: "text" },
  { key: "scopeText", label: "Allocated Work And Limits", mode: "area" },
  {
    key: "locationContext",
    label: "Home Location And Access Context",
    mode: "area",
  },
  {
    key: "timingContext",
    label: "Planned Timing And Uncertainty",
    mode: "area",
  },
  { key: "plannedFromDate", label: "Planned Start Date", mode: "date" },
  { key: "plannedFromTime", label: "Planned Start Time", mode: "text" },
  { key: "plannedThroughDate", label: "Planned End Date", mode: "date" },
  { key: "plannedThroughTime", label: "Planned End Time", mode: "text" },
  {
    key: "instructionContext",
    label: "Instruction Basis And Review Context",
    mode: "area",
  },
  {
    key: "assignmentContext",
    label: "Assignment, Competence And Cover Context",
    mode: "area",
  },
] as const;
export const homeServiceSchema = sourceEvidenceSchema
  .extend({
    arrangementId: text,
    arrangementVersion: z.number().int().positive(),
    title: text,
    assignedActorId: text,
    scopeText: text,
    locationContext: text,
    timingContext: text,
    plannedFromDate: date,
    plannedThroughDate: date,
    plannedFromTime: time,
    plannedThroughTime: time,
    instructionContext: text,
    assignmentContext: text,
  })
  .strict()
  .superRefine((value, ctx) => {
    for (const [timeKey, dateKey] of [
      ["plannedFromTime", "plannedFromDate"],
      ["plannedThroughTime", "plannedThroughDate"],
    ] as const)
      if (value[timeKey] && !value[dateKey])
        ctx.addIssue({
          code: "custom",
          path: [timeKey],
          message: "A Local Time Needs Its Own Planned Date",
        });
    if (value.plannedFromDate && value.plannedThroughDate) {
      if (
        value.plannedFromDate > value.plannedThroughDate ||
        (value.plannedFromDate === value.plannedThroughDate &&
          value.plannedFromTime &&
          value.plannedThroughTime &&
          value.plannedFromTime >= value.plannedThroughTime)
      )
        ctx.addIssue({
          code: "custom",
          path: ["plannedThroughDate"],
          message: "Planned End Must Follow Start",
        });
    }
  });
export const homeServiceActivityOptions = [
  { value: "assignment_accepted", label: "Assignment Accepted" },
  { value: "assignment_declined", label: "Assignment Declined" },
  { value: "arrival", label: "Arrival Account" },
  { value: "service_account", label: "Actual Service Account" },
  { value: "interrupted", label: "Service Interruption Account" },
  { value: "departure", label: "Departure Account" },
  { value: "cancellation", label: "Planned Service Cancelled" },
  { value: "coordination", label: "Coordination Note" },
] as const;
export const homeServiceActivityFields = [
  { key: "scopeText", label: "Action And Actual Scope", mode: "area" },
  {
    key: "remainingContext",
    label: "Remaining Work And Next Responsibility",
    mode: "area",
  },
] as const;
export const homeServiceActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "assignment_accepted",
      "assignment_declined",
      "arrival",
      "service_account",
      "interrupted",
      "departure",
      "cancellation",
      "coordination",
    ]),
    scopeText: text,
    remainingContext: text,
    documentIds: z
      .array(z.string())
      .max(0, "Home-Service Activity Files Are Not Available"),
  })
  .strict();
export type HomeServiceInput = z.input<typeof homeServiceSchema>;
export type HomeServiceActivityInput = z.input<
  typeof homeServiceActivitySchema
>;
export type HomeServiceVersion = z.output<typeof homeServiceSchema> & {
  version: number;
  recordedAt: string;
  recordedBy: string;
  changeReason?: string;
  timeZone: string;
  patientId?: string;
  patientName?: string;
  patientContext?: string;
  arrangementTitle: string;
  assignedName: string;
};
export type HomeServiceActivity = z.output<typeof homeServiceActivitySchema> & {
  publicId: string;
  serviceVersion: number;
  recordedAt: string;
  recordedBy: string;
};
export type HomeServiceView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  arrangementId: string;
  versions: HomeServiceVersion[];
  events: HomeServiceActivity[];
};
export function homeServiceAssignmentAccount(row: HomeServiceView) {
  return row.events
    .slice()
    .reverse()
    .find(
      (event) =>
        event.serviceVersion === row.versions.at(-1)?.version &&
        ["assignment_accepted", "assignment_declined", "cancellation"].includes(
          event.kind,
        ),
    );
}
