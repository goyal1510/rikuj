import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import {
  sourceQuantitySchema,
  optionalSourceText,
} from "./source-quantity-view";
import type {
  ClinicalPlanItemSelection,
  ClinicalWorkSelection,
} from "./clinical-source-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Supplied Session Context")
  .max(5000);
export const dialysisFields = [
  { key: "title", label: "Session Coordination", mode: "text" },
  {
    key: "courseContext",
    label: "Source Course Or Standalone Session Context",
    mode: "area",
  },
  {
    key: "sessionContext",
    label: "Source Intended Session And Clinical Record Context",
    mode: "area",
  },
  {
    key: "slotContext",
    label: "Source Requested Slot, Machine And Timing",
    mode: "area",
  },
  {
    key: "teamContext",
    label: "Source Responsible Team And Known Limits",
    mode: "area",
  },
  {
    key: "pendingContext",
    label: "Remaining Work And Next Responsible Function",
    mode: "area",
  },
] as const;
export const dialysisSchema = sourceEvidenceSchema
  .extend({
    patientId: text,
    title: text,
    courseContext: text,
    sessionContext: text,
    slotContext: text,
    teamContext: text,
    pendingContext: text,
    planItemKey: optionalSourceText,
  })
  .strict();
export const dialysisAccountOptions = [
  { value: "slot", label: "Source Slot Arrangement" },
  { value: "slot_change", label: "Source Slot Change Or Cancellation" },
  { value: "arrival", label: "Source Session Arrival" },
  { value: "session_start", label: "Source Session Start" },
  { value: "interruption", label: "Source Session Interruption" },
  { value: "resume", label: "Source Session Resumption" },
  { value: "session_end", label: "Source Session End" },
  { value: "work_reference", label: "Existing Clinical Work Reference" },
  { value: "handoff", label: "Source Follow-Up Handoff" },
  { value: "receipt", label: "Source Follow-Up Acceptance" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const dialysisAccountFields = [
  {
    key: "scopeText",
    label: "Exact Source Session Event And Limits",
    mode: "area",
  },
  {
    key: "responsibleContext",
    label: "Source Clinician, Nurse Or Technician Context",
    mode: "area",
  },
  {
    key: "remainingWork",
    label: "Remaining Work And Next Responsible Function",
    mode: "area",
  },
] as const;
export const dialysisDurationFields = [
  {
    key: "durationQuantity",
    label: "Reported Duration For This Account",
    mode: "text",
  },
  { key: "durationUnitText", label: "Source Duration Unit", mode: "text" },
  {
    key: "durationContext",
    label: "Duration Scope And Uncertainty",
    mode: "area",
  },
] as const;
export const dialysisAccountSchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "slot",
      "slot_change",
      "arrival",
      "session_start",
      "interruption",
      "resume",
      "session_end",
      "work_reference",
      "handoff",
      "receipt",
      "clarification",
    ]),
    scopeText: text,
    responsibleContext: text,
    remainingWork: text,
    workKey: optionalSourceText,
    durationQuantity: sourceQuantitySchema.shape.quantity,
    durationUnitText: optionalSourceText,
    durationContext: optionalSourceText,
    relatedActivityId: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "Use The Patient Documents Workflow"),
  })
  .strict()
  .superRefine((v, c) => {
    if (v.kind === "work_reference" && !v.workKey)
      c.addIssue({
        code: "custom",
        path: ["workKey"],
        message: "Select The Exact Existing Clinical Work Version",
      });
    if (v.kind !== "work_reference" && v.workKey)
      c.addIssue({
        code: "custom",
        path: ["workKey"],
        message: "Keep The Work Reference With Its Own Account",
      });
    if (
      (v.durationQuantity !== undefined ||
        v.durationUnitText ||
        v.durationContext) &&
      !["interruption", "session_end"].includes(v.kind)
    )
      c.addIssue({
        code: "custom",
        path: ["durationContext"],
        message:
          "Keep Reported Duration With Its Exact Interruption Or End Account",
      });
    if (
      (v.durationQuantity !== undefined || v.durationUnitText) &&
      !v.durationContext
    )
      c.addIssue({
        code: "custom",
        path: ["durationContext"],
        message: "Describe The Source Duration Scope And Uncertainty",
      });
  });
export type DialysisInput = z.input<typeof dialysisSchema>;
export type DialysisAccountInput = z.input<typeof dialysisAccountSchema>;
export type DialysisView = z.output<typeof dialysisSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    patientName: string;
    planSnapshot?: ClinicalPlanItemSelection;
    events: (z.output<typeof dialysisAccountSchema> &
      RecordedSourceEvidence & {
        publicId: string;
        workSnapshot?: ClinicalWorkSelection;
      })[];
  };
export function dialysisReview(row: DialysisView) {
  const flags: string[] = [];
  if (
    row.events.some((e) => e.kind === "session_start") &&
    !row.events.some((e) => e.kind === "session_end")
  )
    flags.push("Source Session End Not Recorded");
  if (
    row.events.some((e) => e.kind === "session_end") &&
    !row.events.some((e) => e.kind === "session_start")
  )
    flags.push("Source Session Start Not Recorded");
  if (
    row.events.some(
      (e) =>
        e.kind === "interruption" &&
        !row.events.some(
          (r) =>
            ["resume", "session_end"].includes(r.kind) &&
            r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Interruption Follow-Up Not Linked");
  if (
    row.events.some(
      (e) =>
        e.kind === "handoff" &&
        !row.events.some(
          (r) => r.kind === "receipt" && r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Follow-Up Acceptance Not Linked");
  if (
    row.events.some((e) => e.kind === "session_end") &&
    !row.events.some((e) => e.kind === "work_reference")
  )
    flags.push("Existing Clinical Work Not Referenced");
  if (
    row.events.some(
      (e) => e.workSnapshot && e.workSnapshot.data.completion !== "complete",
    )
  )
    flags.push("Referenced Work Is Partial, Not Performed Or Uncertain");
  if (
    row.events.some(
      (e) =>
        (e.durationQuantity !== undefined && !e.durationUnitText) ||
        (e.durationUnitText && e.durationQuantity === undefined),
    )
  )
    flags.push("Source Duration Value Or Unit Missing");
  return flags;
}
