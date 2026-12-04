import { z } from "zod";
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
