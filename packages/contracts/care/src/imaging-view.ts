import { z } from "zod";
import { sourceWorkOutcomeSchema } from "./source-work-view";
import { diagnosticSubjectSchema } from "./diagnostic-subject-view";
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
export const imagingRequestSchema = z
  .object({
    subject: diagnosticSubjectSchema,
    examination: z
      .string()
      .trim()
      .min(1, "Record The Requested Examination")
      .max(300),
    requestedAnatomy: optional,
    requestedSide: optional,
    requestingDoctor: optional,
    sourceReference: optional,
    sourceTimingText: optional,
    sourceContext: z
      .string()
      .trim()
      .min(1, "Record The Request Source")
      .max(5000),
  })
  .strict();
export type ImagingRequestInput = z.infer<typeof imagingRequestSchema>;
export type ImagingRequestView = ImagingRequestInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  events: ImagingRequestEvent[];
};
export type ImagingRequestEvent = {
  kind:
    | "accepted"
    | "declined"
    | "arrangement_recorded"
    | "arrival_recorded"
    | "cancelled";
  sourceParty: string;
  sourceTimingText: string;
  note: string;
  recordedAt: string;
  recordedBy: string;
};
export const imagingStudySchema = z
  .object({
    requestId: z.string().min(1),
    examination: z.string().trim().min(1, "Record The Source Examination"),
    actualAnatomy: optional,
    actualSide: optional,
    sourcePerformer: optional,
    performerUnknownReason: optional,
    sourceTimingText: z
      .string()
      .trim()
      .min(1, "Record The Source Study Timing"),
    completion: sourceWorkOutcomeSchema,
    sourceOutcome: z
      .string()
      .trim()
      .min(1, "Record The Source Outcome")
      .max(20000),
    sourceStudyReference: optional,
    sourceIssuer: optional,
    archiveReference: optional,
    sourceContext: z
      .string()
      .trim()
      .min(1, "Record The Study Source")
      .max(5000),
    correctionOf: optional,
    correctionReason: optional,
  })
  .strict()
  .superRefine((value, context) => {
    if (
      value.completion !== "not_performed" &&
      !value.sourcePerformer &&
      !value.performerUnknownReason
    )
      context.addIssue({
        code: "custom",
        path: ["sourcePerformer"],
        message: "Name The Source Performer Or Explain What Is Unknown",
      });
    if (value.sourcePerformer && value.performerUnknownReason)
      context.addIssue({
        code: "custom",
        path: ["sourcePerformer"],
        message: "Use A Performer Name Or An Unknown Explanation",
      });
    if (value.sourceStudyReference && !value.sourceIssuer)
      context.addIssue({
        code: "custom",
        path: ["sourceIssuer"],
        message: "Record Who Issued The Study Reference",
      });
    if (value.correctionOf && !value.correctionReason)
      context.addIssue({
        code: "custom",
        path: ["correctionReason"],
        message: "Record Why The Earlier Study Entry Is Corrected",
      });
  });
export type ImagingStudyInput = z.infer<typeof imagingStudySchema>;
export type ImagingStudyView = ImagingStudyInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
};
export const imagingRequestFields = [
  { key: "examination", label: "Requested Examination", mode: "text" },
  { key: "requestedAnatomy", label: "Requested Anatomy", mode: "text" },
  { key: "requestedSide", label: "Requested Side As Supplied", mode: "text" },
  {
    key: "requestingDoctor",
    label: "Requesting Doctor As Supplied",
    mode: "text",
  },
  { key: "sourceReference", label: "Source Request Reference", mode: "text" },
  { key: "sourceTimingText", label: "Source Request Timing", mode: "text" },
  { key: "sourceContext", label: "Request Source", mode: "area" },
] as const;
export const imagingStudyFields = [
  { key: "examination", label: "Source Examination", mode: "text" },
  { key: "actualAnatomy", label: "Actual Anatomy As Supplied", mode: "text" },
  { key: "actualSide", label: "Actual Side As Supplied", mode: "text" },
  { key: "sourcePerformer", label: "Source Performer", mode: "text" },
  {
    key: "performerUnknownReason",
    label: "Performer Uncertainty",
    mode: "area",
  },
  { key: "sourceTimingText", label: "Source Study Timing", mode: "text" },
  { key: "sourceOutcome", label: "Source Study Outcome", mode: "area" },
  {
    key: "sourceStudyReference",
    label: "Source Study Reference",
    mode: "text",
  },
  { key: "sourceIssuer", label: "Study Reference Issuer", mode: "text" },
  {
    key: "archiveReference",
    label: "Source Image Archive Reference",
    mode: "text",
  },
  { key: "sourceContext", label: "Study Source", mode: "area" },
] as const;
export const imagingEventLabels = {
  accepted: "Acceptance Recorded",
  declined: "Decline Recorded",
  arrangement_recorded: "Arrangement Recorded",
  arrival_recorded: "Arrival Recorded",
  cancelled: "Cancellation Recorded",
} as const;

export const imagingReportSchema = z
  .object({
    studyId: z.string().min(1),
    title: z.string().trim().min(1, "Record The Report Title").max(300),
    sourceReference: optional,
    sourceIssuer: z.string().trim().min(1, "Record The Issuing Organisation"),
    sourceVersionText: z
      .string()
      .trim()
      .min(1, "Record The Source Version Context"),
    sourceAuthor: optional,
    sourceIssueContext: z
      .string()
      .trim()
      .min(1, "Record The Source Issue Context")
      .max(5000),
    content: z
      .string()
      .trim()
      .min(1, "Record The Supplied Report Content")
      .max(50000),
    documentId: optional,
    replacesReportId: optional,
    changeReason: optional,
  })
  .strict()
  .superRefine((value, context) => {
    if (value.replacesReportId && !value.changeReason)
      context.addIssue({
        code: "custom",
        path: ["changeReason"],
        message: "Record Why This Report Replaces The Earlier Artifact",
      });
  });
export type ImagingReportInput = z.infer<typeof imagingReportSchema>;
export type ImagingReportView = ImagingReportInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
};
export const imagingReportFields = [
  { key: "title", label: "Report Title", mode: "text" },
  { key: "sourceReference", label: "Source Report Reference", mode: "text" },
  { key: "sourceIssuer", label: "Issuing Organisation", mode: "text" },
  { key: "sourceVersionText", label: "Source Version Context", mode: "text" },
  { key: "sourceAuthor", label: "Reporting Doctor As Supplied", mode: "text" },
  { key: "sourceIssueContext", label: "Source Issue Context", mode: "area" },
  { key: "content", label: "Supplied Report Content", mode: "area" },
] as const;
