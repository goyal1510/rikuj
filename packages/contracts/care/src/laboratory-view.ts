import { z } from "zod";
import { sourceWorkOutcomeSchema } from "./source-work-view";
import { isCivilDate } from "@rikuj/values/civil-date";
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
export { diagnosticSubjectSchema as labSubjectSchema } from "./diagnostic-subject-view";
import { diagnosticSubjectSchema as labSubjectSchema } from "./diagnostic-subject-view";
export const labRequestInputSchema = z
  .object({
    subject: labSubjectSchema,
    sourceDescription: z
      .string()
      .trim()
      .min(1, "Record The Request Source")
      .max(5000),
    sourceRequestReference: optional,
    requestingDoctorText: optional,
    sourceRequestedOn: z.preprocess(
      (value) => (value === "" ? undefined : value),
      z.string().refine(isCivilDate, "Enter A Valid Source Date").optional(),
    ),
    sourceTimingText: optional,
    items: z
      .array(
        z
          .object({
            testId: optional,
            name: z
              .string()
              .trim()
              .min(1, "Record The Requested Test")
              .max(300),
            specimenDescription: optional,
            testingPartyText: optional,
            reportingPartyText: optional,
          })
          .strict(),
      )
      .min(1, "Add At Least One Requested Test"),
  })
  .strict();
export type LabRequestInput = z.infer<typeof labRequestInputSchema>;
export type LabItem = LabRequestInput["items"][number] & {
  publicId: string;
  decision?: {
    disposition: "accepted" | "declined";
    reason: string;
    sourceDecisionBy: string;
    recordedAt: string;
    recordedBy: string;
  };
};
export type LabRequestView = Omit<LabRequestInput, "items"> & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  items: LabItem[];
};
export const specimenInputSchema = z
  .object({
    requestId: z.string().min(1),
    itemIds: z.array(z.string()).min(1, "Select The Requested Test Items"),
    labelText: z.string().trim().min(1, "Record The Specimen Label").max(300),
    materialText: z
      .string()
      .trim()
      .min(1, "Record The Specimen Material As Supplied")
      .max(300),
    collectorLabel: optional,
    collectorUnknownReason: optional,
    collectedOn: z.preprocess(
      (value) => (value === "" ? undefined : value),
      z.string().refine(isCivilDate, "Enter A Valid Source Date").optional(),
    ),
    collectionTimingText: optional,
    sourceContext: z
      .string()
      .trim()
      .min(1, "Record The Collection Source")
      .max(5000),
    replacementOf: optional,
    replacementReason: optional,
  })
  .strict()
  .superRefine((value, context) => {
    if (!value.collectorLabel && !value.collectorUnknownReason)
      context.addIssue({
        code: "custom",
        path: ["collectorLabel"],
        message: "Name The Source Collector Or Explain What Is Unknown",
      });
    if (value.collectorLabel && value.collectorUnknownReason)
      context.addIssue({
        code: "custom",
        path: ["collectorLabel"],
        message: "Use A Collector Name Or An Unknown Explanation",
      });
    if (!value.collectedOn && !value.collectionTimingText)
      context.addIssue({
        code: "custom",
        path: ["collectionTimingText"],
        message: "Record The Source Collection Date Or Its Timing Context",
      });
    if (value.replacementOf && !value.replacementReason)
      context.addIssue({
        code: "custom",
        path: ["replacementReason"],
        message: "Record Why This Is A Recollection",
      });
  });
export type SpecimenInput = z.infer<typeof specimenInputSchema>;
export type SpecimenView = SpecimenInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  events: {
    kind: "received" | "rejected";
    sourceParty: string;
    sourceTimingText: string;
    reason?: string;
    recordedAt: string;
    recordedBy: string;
  }[];
};
/** Intake/material UI projections only. No test performance, report release or clinical decision is inferred. */
export const labRequestSourceFields = [
  { key: "sourceDescription", label: "Request Source", mode: "area" },
  {
    key: "sourceRequestReference",
    label: "Source Request Reference",
    mode: "text",
  },
  {
    key: "requestingDoctorText",
    label: "Requesting Doctor As Supplied",
    mode: "text",
  },
  { key: "sourceRequestedOn", label: "Source Request Date", mode: "date" },
  { key: "sourceTimingText", label: "Source Timing Context", mode: "text" },
] as const;
export const specimenSourceFields = [
  { key: "labelText", label: "Specimen Label", mode: "text" },
  { key: "materialText", label: "Material As Supplied", mode: "text" },
  { key: "collectorLabel", label: "Collector As Supplied", mode: "text" },
  {
    key: "collectorUnknownReason",
    label: "Collector Uncertainty",
    mode: "area",
  },
  { key: "collectedOn", label: "Source Collection Date", mode: "date" },
  {
    key: "collectionTimingText",
    label: "Source Collection Timing",
    mode: "text",
  },
  { key: "sourceContext", label: "Collection Source", mode: "area" },
  { key: "replacementReason", label: "Recollection Reason", mode: "area" },
] as const;

export const labWorkInputSchema = z
  .object({
    requestId: z.string().min(1),
    itemId: z.string().min(1),
    specimenIds: z.array(z.string().min(1)),
    sourcePerformer: z.string().trim(),
    sourceTimingText: z.string().trim().min(1, "Record The Source Work Timing"),
    suitabilityBasis: z.string().trim(),
    completion: sourceWorkOutcomeSchema,
    resultText: z
      .string()
      .trim()
      .min(1, "Record The Source Outcome Or Result")
      .max(20000),
    methodText: optional,
    unitText: optional,
    referenceContext: optional,
    correctionOf: optional,
    correctionReason: optional,
  })
  .strict()
  .superRefine((v, c) => {
    if (v.completion !== "not_performed") {
      if (!v.specimenIds.length)
        c.addIssue({
          code: "custom",
          path: ["specimenIds"],
          message: "Select The Examined Specimen",
        });
      if (!v.sourcePerformer)
        c.addIssue({
          code: "custom",
          path: ["sourcePerformer"],
          message: "Record Who Performed The Source Work",
        });
      if (!v.suitabilityBasis)
        c.addIssue({
          code: "custom",
          path: ["suitabilityBasis"],
          message: "Record The Source Suitability Decision",
        });
    }
    if (v.correctionOf && !v.correctionReason)
      c.addIssue({
        code: "custom",
        path: ["correctionReason"],
        message: "Record Why The Earlier Work Entry Is Corrected",
      });
  });
export type LabWorkInput = z.infer<typeof labWorkInputSchema>;
export type LabWorkView = LabWorkInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
};
export const labWorkFields = [
  { key: "sourcePerformer", label: "Source Work Performed By", mode: "text" },
  { key: "sourceTimingText", label: "Source Work Timing", mode: "text" },
  {
    key: "suitabilityBasis",
    label: "Source Suitability Decision And Basis",
    mode: "area",
  },
  { key: "resultText", label: "Source Outcome Or Result", mode: "area" },
  { key: "methodText", label: "Method As Supplied", mode: "text" },
  { key: "unitText", label: "Unit As Supplied", mode: "text" },
  {
    key: "referenceContext",
    label: "Reference Context As Supplied",
    mode: "area",
  },
] as const;

export const labReportInputSchema = z
  .object({
    requestId: z.string().min(1),
    workIds: z
      .array(z.string().min(1))
      .min(1, "Select The Source Work Entries"),
    title: z.string().trim().min(1, "Enter The Report Title").max(300),
    sourceReportReference: optional,
    content: z.string().trim().min(1, "Record The Report Content").max(50000),
    sourceAuthor: z
      .string()
      .trim()
      .min(1, "Record The Report Author As Supplied")
      .max(300),
    sourceContext: z
      .string()
      .trim()
      .min(1, "Record The Report Source And Version Context")
      .max(5000),
    changeReason: optional,
  })
  .strict();
export type LabReportInput = z.infer<typeof labReportInputSchema>;
export type LabSourceAttestation =
  import("./source-evidence-view").RecordedSourceEvidence;
export type LabReportVersion = LabReportInput & {
  version: number;
  recordedBy: string;
  recordedAt: string;
  verification?: LabSourceAttestation;
  issue?: LabSourceAttestation;
};
export type LabReportView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  requestId: string;
  versions: LabReportVersion[];
};
export const labReportFields = [
  { key: "title", label: "Report Title", mode: "text" },
  {
    key: "sourceReportReference",
    label: "Source Report Reference",
    mode: "text",
  },
  { key: "sourceAuthor", label: "Report Author As Supplied", mode: "text" },
  {
    key: "sourceContext",
    label: "Report Source And Version Context",
    mode: "area",
  },
  { key: "content", label: "Report Content", mode: "area" },
] as const;
