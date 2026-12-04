import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Source Procedure Context")
  .max(5000);
export const theatreFields = [
  { key: "title", label: "Procedure Coordination", mode: "text" },
  {
    key: "procedureContext",
    label: "Proposed Procedure And Anatomical Scope As Supplied",
    mode: "area",
  },
  {
    key: "scheduleContext",
    label: "Requested Or Arranged Slot, Room And Timing",
    mode: "area",
  },
  {
    key: "teamContext",
    label: "Proposed Team And Responsibility Context",
    mode: "area",
  },
  {
    key: "readinessContext",
    label: "Source Readiness, Consent And Missing Evidence",
    mode: "area",
  },
  {
    key: "pendingContext",
    label: "Remaining Work And Next Responsible Function",
    mode: "area",
  },
] as const;
export const theatreSchema = sourceEvidenceSchema
  .extend({
    patientId: text,
    title: text,
    procedureContext: text,
    scheduleContext: text,
    teamContext: text,
    readinessContext: text,
    pendingContext: text,
    planItemKey: optionalSourceText,
  })
  .strict();
export const theatreAccountOptions = [
  { value: "slot", label: "Source Slot Arrangement" },
  { value: "schedule_change", label: "Source Reschedule Or Cancellation" },
  { value: "readiness", label: "Source Readiness Evidence Review" },
  { value: "performance_reference", label: "Existing Clinical Work Reference" },
  { value: "recovery_handoff", label: "Source Recovery Handoff" },
  { value: "recovery_receipt", label: "Source Recovery Acceptance" },
  { value: "query", label: "Information Request" },
  { value: "reply", label: "Reply To Information Request" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const theatreAccountFields = [
  {
    key: "scopeText",
    label: "Exact Source Event, Scope And Limits",
    mode: "area",
  },
  {
    key: "responsibleContext",
    label: "Source Team, Sender And Receiver",
    mode: "area",
  },
  {
    key: "remainingWork",
    label: "Remaining Work And Unverified Readiness",
    mode: "area",
  },
] as const;
export const theatreAccountSchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "slot",
      "schedule_change",
      "readiness",
      "performance_reference",
      "recovery_handoff",
      "recovery_receipt",
      "query",
      "reply",
      "clarification",
    ]),
    scopeText: text,
    responsibleContext: text,
    remainingWork: text,
    workKey: optionalSourceText,
    relatedActivityId: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "Use The Existing Patient Documents Workflow"),
  })
  .strict()
  .superRefine((v, c) => {
    if (v.kind === "performance_reference" && !v.workKey)
      c.addIssue({
        code: "custom",
        path: ["workKey"],
        message: "Select The Exact Existing Clinical Work Version",
      });
    if (v.kind !== "performance_reference" && v.workKey)
      c.addIssue({
        code: "custom",
        path: ["workKey"],
        message: "Keep Clinical Work References With Their Own Account",
      });
  });
export type TheatreInput = z.input<typeof theatreSchema>;
export type TheatreAccountInput = z.input<typeof theatreAccountSchema>;
export type {
  ClinicalPlanItemSelection as TheatrePlanSelection,
  ClinicalWorkSelection as TheatreWorkSelection,
} from "./clinical-source-view";
import type {
  ClinicalPlanItemSelection as TheatrePlanSelection,
  ClinicalWorkSelection as TheatreWorkSelection,
} from "./clinical-source-view";
export type TheatreView = z.output<typeof theatreSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    patientName: string;
    planSnapshot?: TheatrePlanSelection;
    events: (z.output<typeof theatreAccountSchema> &
      RecordedSourceEvidence & {
        publicId: string;
        workSnapshot?: TheatreWorkSelection;
      })[];
  };
export function theatreReview(row: TheatreView) {
  const flags: string[] = [];
  if (!row.events.some((e) => e.kind === "performance_reference"))
    flags.push("Existing Clinical Work Not Referenced");
  if (
    row.events.some(
      (e) => e.workSnapshot && e.workSnapshot.data.completion !== "complete",
    )
  )
    flags.push(
      "Referenced Clinical Work Is Partial, Not Performed Or Uncertain",
    );
  if (
    row.events.some(
      (e) =>
        e.kind === "recovery_handoff" &&
        !row.events.some(
          (r) =>
            r.kind === "recovery_receipt" && r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Recovery Acceptance Not Linked");
  if (
    row.events.some(
      (e) =>
        e.kind === "query" &&
        !row.events.some(
          (r) => r.kind === "reply" && r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Information Request Awaiting Linked Reply");
  if (row.events.some((e) => e.kind === "schedule_change"))
    flags.push("Changed Slot Context Needs Source Review");
  return flags;
}
