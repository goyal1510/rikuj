import { z } from "zod";
import {
  sourceEvidenceSchema,
  sourceDocumentSnapshotSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Stewardship Review Context")
  .max(5000);
export const stewardshipPurposeOptions = [
  { value: "preservation_review", label: "Preservation Review" },
  { value: "retention_review", label: "Retention Review" },
  { value: "export_review", label: "Export Review" },
  { value: "recovery_review", label: "Recovery Review" },
] as const;
export const stewardshipFields = [
  { key: "title", label: "Review Request", mode: "text" },
  {
    key: "selectionContext",
    label: "Records, Versions, Copies And Exclusions",
    mode: "area",
  },
  {
    key: "custodianContext",
    label: "Source Custodian And Responsible Function",
    mode: "text",
  },
  {
    key: "policyContext",
    label: "Source Policy Or Authority And Uncertainty",
    mode: "area",
  },
  {
    key: "periodContext",
    label: "Record Period And Review Timing Context",
    mode: "area",
  },
  {
    key: "recipientContext",
    label: "Proposed Export Recipient And Purpose",
    mode: "area",
  },
  {
    key: "environmentContext",
    label: "Source Copy, Recovery Environment And Limits",
    mode: "area",
  },
] as const;
export const stewardshipSchema = sourceEvidenceSchema
  .extend({
    purpose: z.enum([
      "preservation_review",
      "retention_review",
      "export_review",
      "recovery_review",
    ]),
    title: text,
    selectionContext: text,
    custodianContext: text,
    policyContext: text,
    periodContext: text,
    recipientContext: optionalSourceText,
    environmentContext: optionalSourceText,
    patientId: optionalSourceText,
    documents: z.array(sourceDocumentSnapshotSchema).max(100),
  })
  .strict()
  .superRefine((v, c) => {
    if (v.documents.length && !v.patientId)
      c.addIssue({
        code: "custom",
        path: ["patientId"],
        message: "Keep Selected Patient Documents With Their Actual Patient",
      });
    if (v.purpose === "export_review" && !v.recipientContext)
      c.addIssue({
        code: "custom",
        path: ["recipientContext"],
        message:
          "Describe The Proposed Export Recipient And Purpose Or Its Uncertainty",
      });
    if (v.purpose === "recovery_review" && !v.environmentContext)
      c.addIssue({
        code: "custom",
        path: ["environmentContext"],
        message: "Describe The Source Copy And Proposed Recovery Environment",
      });
  });
export const stewardshipAccountOptions = [
  { value: "review", label: "Custodian Review Account" },
  { value: "query", label: "Information Request" },
  { value: "reply", label: "Reply To Information Request" },
  { value: "hold", label: "Source Preservation Account" },
  { value: "hold_release", label: "Source Preservation Release Account" },
  { value: "export", label: "Source Export Account" },
  { value: "export_receipt", label: "Source Export Receipt" },
  { value: "recovery", label: "Source Recovery Account" },
  { value: "verification", label: "Source Recovery Verification Account" },
  { value: "disposition", label: "Source Disposition Account" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const stewardshipAccountFields = [
  {
    key: "scopeText",
    label: "Source Action, Exact Selection And Known Limits",
    mode: "area",
  },
  {
    key: "responsibleContext",
    label: "Source Decision Maker Or Custodian Context",
    mode: "text",
  },
  {
    key: "recipientContext",
    label: "Actual Recipient Or Recovery Environment Context",
    mode: "area",
  },
  {
    key: "remainingWork",
    label: "Remaining Work And Unestablished Authority",
    mode: "area",
  },
] as const;
export const stewardshipAccountSchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "review",
      "query",
      "reply",
      "hold",
      "hold_release",
      "export",
      "export_receipt",
      "recovery",
      "verification",
      "disposition",
      "clarification",
    ]),
    scopeText: text,
    responsibleContext: text,
    recipientContext: text,
    remainingWork: text,
    relatedActivityId: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "General Stewardship Evidence Upload Is Not Available"),
  })
  .strict();
export type StewardshipInput = z.input<typeof stewardshipSchema>;
export type StewardshipAccountInput = z.input<typeof stewardshipAccountSchema>;
export type StewardshipView = z.output<typeof stewardshipSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    patientName?: string;
    events: (z.output<typeof stewardshipAccountSchema> &
      RecordedSourceEvidence & { publicId: string })[];
  };
export function stewardshipReview(row: StewardshipView) {
  const flags: string[] = [];
  if (
    row.events.some(
      (e) =>
        e.kind === "hold" &&
        !row.events.some(
          (r) =>
            r.kind === "hold_release" && r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Source Preservation Account Needs Custodian Follow-Up");
  if (row.events.some((e) => e.kind === "hold_release" && !e.relatedActivityId))
    flags.push("Preservation Release Basis Not Linked");
  if (
    row.events.some(
      (e) =>
        e.kind === "export" &&
        !row.events.some(
          (r) =>
            r.kind === "export_receipt" && r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Export Account Awaiting Linked Receipt");
  if (
    row.events.some((e) => e.kind === "export_receipt" && !e.relatedActivityId)
  )
    flags.push("Export Receipt Basis Not Linked");
  if (
    row.events.some(
      (e) =>
        e.kind === "recovery" &&
        !row.events.some(
          (r) =>
            r.kind === "verification" && r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Recovery Account Awaiting Linked Verification");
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
  if (
    row.events.some((e) => e.kind === "hold") &&
    row.events.some((e) => ["export", "disposition"].includes(e.kind))
  )
    flags.push("Preservation And Export Or Disposition Scope Needs Review");
  return flags;
}
