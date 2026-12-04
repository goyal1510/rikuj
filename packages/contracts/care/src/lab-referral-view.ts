import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Referral Laboratory Context")
  .max(5000);
export const labReferralFields = [
  { key: "title", label: "Referral Work", mode: "text" },
  {
    key: "destination",
    label: "Outside Laboratory And Receiving Site",
    mode: "text",
  },
  {
    key: "scopeText",
    label: "Requested Outside Work And Known Limits",
    mode: "area",
  },
  {
    key: "materialContext",
    label: "Material And Handoff Context Or Uncertainty",
    mode: "area",
  },
  { key: "sourceReference", label: "Outside Request Reference", mode: "text" },
  { key: "referenceIssuer", label: "Request Reference Issuer", mode: "text" },
] as const;
export const labReferralSchema = sourceEvidenceSchema
  .extend({
    requestId: z.string().min(1),
    itemId: z.string().min(1),
    title: text,
    destination: text,
    scopeText: text,
    materialContext: text,
    specimenIds: z.array(z.string().min(1)),
    expectedSourceStamp: z.string().min(1),
    sourceReference: optionalSourceText,
    referenceIssuer: optionalSourceText,
  })
  .strict()
  .superRefine((v, c) => {
    if (Boolean(v.sourceReference) !== Boolean(v.referenceIssuer))
      c.addIssue({
        code: "custom",
        path: ["sourceReference"],
        message: "Keep The Outside Request Reference And Issuer Together",
      });
    if (new Set(v.specimenIds).size !== v.specimenIds.length)
      c.addIssue({
        code: "custom",
        path: ["specimenIds"],
        message: "Select Each Specimen Once",
      });
  });
export const labReferralActivityOptions = [
  { value: "acceptance", label: "Outside Laboratory Acceptance Account" },
  { value: "dispatch", label: "Material Dispatch Account" },
  { value: "receipt", label: "Outside Material Receipt Account" },
  { value: "report", label: "Outside Report Received" },
  { value: "query", label: "Outside Work Query" },
  { value: "reply", label: "Reply To Query" },
  { value: "cancellation", label: "Cancellation Account" },
  { value: "exception", label: "Referral Exception Or Clarification" },
] as const;
export const labReferralActivityFields = [
  { key: "scopeText", label: "Reported Action And Known Limits", mode: "area" },
  {
    key: "responsibleContext",
    label: "Outside Team Or Responsible Person",
    mode: "text",
  },
  { key: "reportTitle", label: "Report Title If Received", mode: "text" },
  {
    key: "reportAuthor",
    label: "Report Author As Supplied Or Explicitly Unknown",
    mode: "text",
  },
  { key: "reportReference", label: "Source Report Reference", mode: "text" },
  { key: "reportIssuer", label: "Source Report Issuer", mode: "text" },
  {
    key: "reportVersionContext",
    label: "Source Report Version And Association Basis",
    mode: "area",
  },
] as const;
export const labReferralActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "acceptance",
      "dispatch",
      "receipt",
      "report",
      "query",
      "reply",
      "cancellation",
      "exception",
    ]),
    scopeText: text,
    responsibleContext: text,
    relatedActivityId: optionalSourceText,
    reportTitle: optionalSourceText,
    reportAuthor: optionalSourceText,
    reportReference: optionalSourceText,
    reportIssuer: optionalSourceText,
    reportVersionContext: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "General Referral File Storage Is Not Available"),
  })
  .strict()
  .superRefine((v, c) => {
    if (v.kind === "report") {
      for (const key of [
        "reportTitle",
        "reportAuthor",
        "reportVersionContext",
      ] as const)
        if (!v[key])
          c.addIssue({
            code: "custom",
            path: [key],
            message:
              "Record The Outside Report Title, Authorship And Version Basis",
          });
      if (Boolean(v.reportReference) !== Boolean(v.reportIssuer))
        c.addIssue({
          code: "custom",
          path: ["reportReference"],
          message: "Keep The Report Reference And Issuer Together",
        });
    } else if (
      [
        v.reportTitle,
        v.reportAuthor,
        v.reportReference,
        v.reportIssuer,
        v.reportVersionContext,
      ].some(Boolean)
    )
      c.addIssue({
        code: "custom",
        path: ["kind"],
        message: "Use Outside Report Received For Report Metadata",
      });
    if (v.kind === "reply" && !v.relatedActivityId)
      c.addIssue({
        code: "custom",
        path: ["relatedActivityId"],
        message: "Link The Query Being Answered",
      });
  });
export type LabReferralInput = z.input<typeof labReferralSchema>;
export type LabReferralActivityInput = z.input<
  typeof labReferralActivitySchema
>;
export type LabReferralActivity = z.output<typeof labReferralActivitySchema> &
  RecordedSourceEvidence & { publicId: string };
export type LabReferralView = z.output<typeof labReferralSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    subjectLabel: string;
    itemName: string;
    requestSource: string;
    specimenSnapshots: {
      publicId: string;
      labelText: string;
      materialText: string;
      eventCount: number;
    }[];
    events: LabReferralActivity[];
  };
export function labReferralReview(row: LabReferralView) {
  const flags: string[] = [];
  const dispatches = row.events.filter((e) => e.kind === "dispatch");
  if (
    dispatches.some(
      (d) =>
        !row.events.some(
          (e) => e.kind === "receipt" && e.relatedActivityId === d.publicId,
        ),
    )
  )
    flags.push("Dispatch Awaiting Linked Outside Receipt");
  if (row.events.some((e) => e.kind === "receipt" && !e.relatedActivityId))
    flags.push("Outside Receipt Has No Linked Dispatch Account");
  if (
    row.events.some((e) => e.kind === "report") &&
    !row.events.some((e) => e.kind === "receipt")
  )
    flags.push("Report Received Without Material Receipt Evidence");
  if (
    row.events.some(
      (e) =>
        e.kind === "query" &&
        !row.events.some(
          (r) => r.kind === "reply" && r.relatedActivityId === e.publicId,
        ),
    )
  )
    flags.push("Query Awaiting Linked Reply");
  if (
    row.events.some((e) => e.kind === "cancellation") &&
    row.events.some((e) => ["dispatch", "receipt", "report"].includes(e.kind))
  )
    flags.push("Cancellation And Movement Or Report Accounts Need Review");
  return flags;
}
