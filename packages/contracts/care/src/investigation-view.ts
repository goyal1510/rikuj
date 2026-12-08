import { z } from "zod";
import type { ImagingReportView } from "./imaging-view";
import type { LabReportVersion, LabSourceAttestation } from "./laboratory-view";
/** Exact received local source, not a laboratory order or clinical interpretation. */
export type ReceivedLaboratoryReport = {
  kind: "laboratory";
  reportId: string;
  requestId: string;
  sourceVersion: number;
  associationBasis: string;
  snapshot: Pick<
    LabReportVersion,
    | "title"
    | "content"
    | "sourceAuthor"
    | "sourceContext"
    | "sourceReportReference"
    | "workIds"
    | "recordedAt"
    | "recordedBy"
    | "verification"
  > & {
    issue: LabSourceAttestation;
  };
};
/** A supplied imaging artifact retains its own text version and replacement history. */
export type ReceivedImagingReport = {
  kind: "imaging";
  reportId: string;
  studyId: string;
  requestId: string;
  associationBasis: string;
  snapshot: Omit<
    ImagingReportView,
    "publicId" | "organizationId" | "facilityId" | "studyId"
  >;
};
export type ReceivedInvestigationSource =
  ReceivedLaboratoryReport | ReceivedImagingReport;
export const investigationReceiptLabels = {
  version: "Receipt Version",
  laboratoryVersion: "Laboratory Source Version",
  imagingVersion: "Imaging Source Version",
  sourceReference: "Source Reference",
} as const;
/** Browser-local request capture, not a production ordering API or persistence schema. */
const optionalText = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().trim().min(1).max(2000).optional(),
);
export const investigationCaptureSchema = z
  .object({
    patientId: z.string().min(1, "Select A Patient"),
    consultationId: optionalText,
    contextText: optionalText,
    items: z
      .array(
        z
          .object({
            label: z
              .string()
              .trim()
              .min(1, "Enter An Investigation Description")
              .max(2000),
            catalogueEntryId: optionalText,
            catalogueRevision: z.number().int().positive().optional(),
            requestNote: optionalText,
          })
          .strict()
          .superRefine((item, ctx) => {
            if (
              Boolean(item.catalogueEntryId) !== Boolean(item.catalogueRevision)
            )
              ctx.addIssue({
                code: "custom",
                message: "Select The Current Catalogue Entry Again",
              });
          }),
      )
      .min(1, "Add At Least One Investigation"),
  })
  .strict();
export type InvestigationCaptureInput = z.infer<
  typeof investigationCaptureSchema
>;
export type InvestigationItemView = {
  id: string;
  label: string;
  catalogueEntryId?: string;
  catalogueRevision?: number;
  requestNote?: string;
  cancelledAt?: string;
  cancelReason?: string;
  reports: {
    version: number;
    sourceReference: string;
    receivedAt: string;
    recordedBy: string;
    source?: ReceivedInvestigationSource;
    review?: { at: string; actorId: string; note: string };
  }[];
};
export type InvestigationRequestView = {
  publicId: string;
  caseId?: string;
  consultationId?: string;
  sourceKind?: "patient" | "consultation";
  patientId: string;
  organizationId: string;
  facilityId: string;
  contextText?: string;
  requestedAt: string;
  requestedBy: string;
  items: InvestigationItemView[];
};
