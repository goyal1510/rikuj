import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Supplied Maternal Or Child Context")
  .max(5000);
export const maternityFields = [
  { key: "title", label: "Care Coordination", mode: "text" },
  {
    key: "pregnancyContext",
    label: "Source Pregnancy Or Maternal Care Context",
    mode: "area",
  },
  {
    key: "timingContext",
    label: "Source Care Period And Timing Uncertainty",
    mode: "area",
  },
  {
    key: "maternalContext",
    label: "Maternal Records And Responsibility Context",
    mode: "area",
  },
  {
    key: "childContext",
    label: "Source Child Records And Known Limits",
    mode: "area",
  },
  {
    key: "pendingContext",
    label: "Pending Work And Next Responsible Function",
    mode: "area",
  },
] as const;
export const maternitySchema = sourceEvidenceSchema
  .extend({
    maternalPatientId: text,
    title: text,
    pregnancyContext: text,
    timingContext: text,
    maternalContext: text,
    childContext: text,
    pendingContext: text,
  })
  .strict();
export const maternityAccountOptions = [
  { value: "maternal_review", label: "Source Maternal Record Review" },
  { value: "birth_account", label: "Source Birth Account" },
  { value: "child_association", label: "Source Child Association" },
  { value: "child_review", label: "Source Child Record Review" },
  { value: "handoff", label: "Source Care Information Handoff" },
  { value: "handoff_receipt", label: "Source Care Information Acceptance" },
  { value: "query", label: "Information Request" },
  { value: "reply", label: "Reply To Information Request" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const maternityAccountFields = [
  {
    key: "scopeText",
    label: "Exact Maternal Or Child Scope And Limits",
    mode: "area",
  },
  {
    key: "responsibleContext",
    label: "Source Clinical, Nursing Or Records Function",
    mode: "area",
  },
  {
    key: "remainingWork",
    label: "Remaining Work And Next Responsible Function",
    mode: "area",
  },
] as const;
export const maternityChildFields = [
  {
    key: "childDescription",
    label: "Source Child Identity, Association And Uncertainty",
    mode: "area",
  },
] as const;
export const maternityAccountSchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "maternal_review",
      "birth_account",
      "child_association",
      "child_review",
      "handoff",
      "handoff_receipt",
      "query",
      "reply",
      "clarification",
    ]),
    scopeText: text,
    responsibleContext: text,
    remainingWork: text,
    childPatientId: optionalSourceText,
    childDescription: optionalSourceText,
    childAssociationId: optionalSourceText,
    relatedActivityId: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "Use Each Patient's Own Documents Workflow"),
  })
  .strict()
  .superRefine((v, c) => {
    if (v.kind === "child_association" && !v.childDescription)
      c.addIssue({
        code: "custom",
        path: ["childDescription"],
        message: "Describe The Source Child And Association Uncertainty",
      });
    if (
      v.kind !== "child_association" &&
      (v.childPatientId || v.childDescription)
    )
      c.addIssue({
        code: "custom",
        path: ["childPatientId"],
        message: "Keep Child Identity With Its Specific Source Association",
      });
    if (v.kind === "child_review" && !v.childAssociationId)
      c.addIssue({
        code: "custom",
        path: ["childAssociationId"],
        message: "Select The Exact Child Association Being Reviewed",
      });
    if (v.kind !== "child_review" && v.childAssociationId)
      c.addIssue({
        code: "custom",
        path: ["childAssociationId"],
        message: "Keep The Child Review Association With Its Review",
      });
  });
export type MaternityInput = z.input<typeof maternitySchema>;
export type MaternityAccountInput = z.input<typeof maternityAccountSchema>;
export type MaternityView = z.output<typeof maternitySchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    maternalName: string;
    events: (z.output<typeof maternityAccountSchema> &
      RecordedSourceEvidence & {
        publicId: string;
        childNameAtCapture?: string;
        childRevisionAtCapture?: number;
      })[];
  };
/** An explicitly linked later association clarifies that source child; no name/tooth/phone matching is performed. */
export function currentMaternityChildren(row: MaternityView) {
  return row.events.filter(
    (e) =>
      e.kind === "child_association" &&
      !row.events.some(
        (next) =>
          next.kind === "child_association" &&
          next.relatedActivityId === e.publicId,
      ),
  );
}
export function maternityReview(row: MaternityView) {
  const flags: string[] = [];
  if (
    row.events.some((e) => e.kind === "birth_account") &&
    !row.events.some((e) => e.kind === "child_association")
  )
    flags.push("Child Association Not Recorded");
  if (currentMaternityChildren(row).some((e) => !e.childPatientId))
    flags.push("Source Child Has No Local Patient Association");
  if (
    row.events.some(
      (e) =>
        e.kind === "handoff" &&
        !row.events.some(
          (r) =>
            r.kind === "handoff_receipt" && r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Care Information Acceptance Not Linked");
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
  return flags;
}
