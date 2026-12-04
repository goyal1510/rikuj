import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Source Care Context")
  .max(5000);
export const criticalStaySnapshotSchema = z
  .object({
    stayId: text,
    patientId: text,
    recommendationText: text,
    recommendedAt: text,
    admissionAt: optionalSourceText,
    departureAt: optionalSourceText,
    currentLocation: z
      .object({ bedId: text, label: text, ward: text, fromAt: text })
      .strict()
      .optional(),
  })
  .strict();
export const criticalCareFields = [
  { key: "title", label: "Care Coordination", mode: "text" },
  {
    key: "unitContext",
    label: "Source Requested Or Receiving Unit And Scope",
    mode: "area",
  },
  {
    key: "teamContext",
    label: "Source Responsible Clinical And Nursing Teams",
    mode: "area",
  },
  {
    key: "careContext",
    label: "Source Current Care Record And Known Limits",
    mode: "area",
  },
  {
    key: "pendingContext",
    label: "Pending Work, Reports And Next Responsible Function",
    mode: "area",
  },
] as const;
export const criticalCareSchema = sourceEvidenceSchema
  .extend({
    stayId: text,
    stayBasis: criticalStaySnapshotSchema.optional(),
    title: text,
    unitContext: text,
    teamContext: text,
    careContext: text,
    pendingContext: text,
  })
  .strict()
  .superRefine((v, c) => {
    if (!v.stayBasis)
      c.addIssue({
        code: "custom",
        path: ["stayBasis"],
        message: "Select The Exact Stay Context",
      });
  });
export const criticalCareAccountOptions = [
  { value: "request", label: "Source Care Request" },
  { value: "team_acceptance", label: "Source Team Responsibility Acceptance" },
  { value: "task_handoff", label: "Source Pending Work Handoff" },
  { value: "task_acceptance", label: "Source Pending Work Acceptance" },
  { value: "transfer_request", label: "Source Unit Transfer Request" },
  { value: "transfer_acceptance", label: "Source Destination Acceptance" },
  { value: "departure", label: "Source Transfer Departure" },
  { value: "arrival", label: "Source Destination Arrival" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const criticalCareAccountFields = [
  { key: "scopeText", label: "Exact Source Event And Scope", mode: "area" },
  {
    key: "responsibleContext",
    label: "Source Sender, Receiver And Accepted Responsibility",
    mode: "area",
  },
  {
    key: "remainingWork",
    label: "Outstanding Work And Next Responsible Function",
    mode: "area",
  },
] as const;
export const criticalCareAccountSchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "request",
      "team_acceptance",
      "task_handoff",
      "task_acceptance",
      "transfer_request",
      "transfer_acceptance",
      "departure",
      "arrival",
      "clarification",
    ]),
    scopeText: text,
    responsibleContext: text,
    remainingWork: text,
    relatedActivityId: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "Use The Existing Patient Documents Workflow"),
  })
  .strict();
export type CriticalCareInput = z.input<typeof criticalCareSchema>;
export type CriticalCareAccountInput = z.input<
  typeof criticalCareAccountSchema
>;
export type CriticalStaySnapshot = z.output<typeof criticalStaySnapshotSchema>;
export type CriticalCareView = Omit<
  z.output<typeof criticalCareSchema>,
  "stayBasis"
> &
  RecordedSourceEvidence & {
    stayBasis: CriticalStaySnapshot;
    publicId: string;
    organizationId: string;
    facilityId: string;
    patientId: string;
    patientName: string;
    events: (z.output<typeof criticalCareAccountSchema> &
      RecordedSourceEvidence & { publicId: string })[];
  };
export function criticalCareReview(row: CriticalCareView) {
  const flags: string[] = [];
  if (!row.events.some((e) => e.kind === "team_acceptance"))
    flags.push("Source Team Responsibility Not Recorded");
  if (
    row.events.some(
      (e) =>
        e.kind === "task_handoff" &&
        !row.events.some(
          (r) =>
            r.kind === "task_acceptance" && r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Pending Work Acceptance Not Linked");
  if (
    row.events.some(
      (e) =>
        e.kind === "transfer_request" &&
        !row.events.some(
          (r) =>
            r.kind === "transfer_acceptance" &&
            r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Destination Acceptance Not Linked To Transfer Request");
  if (
    row.events.some(
      (e) => e.kind === "transfer_acceptance" && !e.relatedActivityId,
    )
  )
    flags.push("Destination Acceptance Basis Not Linked");
  if (
    row.events.some(
      (e) =>
        e.kind === "departure" &&
        !row.events.some(
          (r) => r.kind === "arrival" && r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Destination Arrival Not Linked To Departure");
  if (row.events.some((e) => e.kind === "arrival" && !e.relatedActivityId))
    flags.push("Arrival Basis Not Linked");
  return flags;
}
