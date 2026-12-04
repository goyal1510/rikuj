import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Reported Case Context")
  .max(10000);
export const supportCaseFields = [
  { key: "title", label: "Report Title", mode: "text" },
  {
    key: "reportedCategory",
    label: "Reported Category Or Uncertainty",
    mode: "text",
  },
  { key: "locationContext", label: "Reported Place Or Service", mode: "text" },
  {
    key: "occurrenceContext",
    label: "Reported Occurrence Timing",
    mode: "text",
  },
  {
    key: "subjectContext",
    label: "Affected Person Or Complaint Context",
    mode: "area",
  },
  {
    key: "narrative",
    label: "Source Reported Facts And Uncertainties",
    mode: "area",
  },
  {
    key: "immediateActions",
    label: "Actions Already Reported Or Unknown",
    mode: "area",
  },
  {
    key: "responseContext",
    label: "Response Contact, Language And Purpose Or Uncertainty",
    mode: "area",
  },
  {
    key: "restrictionContext",
    label: "Source Restrictions And Disclosure Limits",
    mode: "area",
  },
] as const;
export const supportCaseSchema = sourceEvidenceSchema
  .extend({
    kind: z.enum(["incident", "grievance"]),
    ownerId: z.string().min(1, "Choose A Receiving Function"),
    patientId: optionalSourceText,
    title: text,
    reportedCategory: text,
    locationContext: text,
    occurrenceContext: text,
    subjectContext: text,
    narrative: text,
    immediateActions: text,
    responseContext: text,
    restrictionContext: text,
  })
  .strict();
export const supportCaseActivityOptions = [
  { value: "acceptance", label: "Receiving Function Acceptance" },
  { value: "information_request", label: "Information Request" },
  { value: "reply", label: "Reply To Information Request" },
  { value: "investigation", label: "Investigation Account" },
  { value: "action", label: "Action Implementation Account" },
  { value: "effectiveness", label: "Effectiveness Review Account" },
  { value: "response_prepared", label: "Response Prepared Account" },
  { value: "response_sent", label: "Response Communication Account" },
  { value: "response_received", label: "Response Receipt Account" },
  { value: "resolution", label: "Source Resolution Or Closure Account" },
  { value: "reopen", label: "Source Reopening Account" },
  { value: "withdrawal", label: "Reporter Withdrawal Account" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const supportCaseActivityFields = [
  {
    key: "scopeText",
    label: "Reported Action, Finding And Known Limits",
    mode: "area",
  },
  {
    key: "responsibleContext",
    label: "Source Responsible Person Or Function",
    mode: "text",
  },
  {
    key: "nextWork",
    label: "Unresolved Work And Next Responsible Function",
    mode: "area",
  },
  {
    key: "decisionBasis",
    label: "Source Decision Or Evidence Basis",
    mode: "area",
  },
] as const;
export const supportCaseActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "acceptance",
      "information_request",
      "reply",
      "investigation",
      "action",
      "effectiveness",
      "response_prepared",
      "response_sent",
      "response_received",
      "resolution",
      "reopen",
      "withdrawal",
      "clarification",
    ]),
    audience: z.enum(["owner_only", "reporter_and_owner"]),
    scopeText: text,
    responsibleContext: text,
    nextWork: text,
    decisionBasis: text,
    relatedActivityId: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "General Restricted Case File Storage Is Not Available"),
  })
  .strict()
  .superRefine((v, c) => {
    if (
      ["reply", "response_sent", "response_received", "effectiveness"].includes(
        v.kind,
      ) &&
      !v.relatedActivityId
    )
      c.addIssue({
        code: "custom",
        path: ["relatedActivityId"],
        message: "Link The Exact Earlier Source Account",
      });
  });
export type SupportCaseInput = z.input<typeof supportCaseSchema>;
export type SupportCaseActivityInput = z.input<
  typeof supportCaseActivitySchema
>;
export type SupportCaseActivity = z.output<typeof supportCaseActivitySchema> &
  RecordedSourceEvidence & { publicId: string };
export type SupportCaseView = z.output<typeof supportCaseSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    ownerName: string;
    patientName?: string;
    events: SupportCaseActivity[];
  };
export function supportCaseEvents(row: SupportCaseView, actorId: string) {
  return row.events.filter(
    (event) =>
      actorId === row.ownerId ||
      event.audience === "reporter_and_owner" ||
      event.recordedBy === actorId,
  );
}
export function supportCaseReview(row: SupportCaseView, actorId: string) {
  const events = supportCaseEvents(row, actorId),
    flags: string[] = [];
  if (
    events.some(
      (e) =>
        e.kind === "response_sent" &&
        !events.some(
          (r) =>
            r.kind === "response_received" &&
            r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Response Communication Awaiting Linked Receipt Account");
  if (
    events.some(
      (e) =>
        e.kind === "information_request" &&
        !events.some(
          (r) => r.kind === "reply" && r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Information Request Awaiting Linked Reply");
  if (
    row.kind === "incident" &&
    events.some(
      (e) =>
        e.kind === "action" &&
        !events.some(
          (r) =>
            r.kind === "effectiveness" && r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Implementation Reported; Effectiveness Review Not Recorded");
  if (events.some((e) => e.kind === "withdrawal"))
    flags.push("Withdrawal Does Not Establish Resolution Or Safety Closure");
  return flags;
}
