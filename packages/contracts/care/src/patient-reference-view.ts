import { z } from "zod";
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(2000).optional(),
);
/** Supplied source references for fictional local UI. Recording does not verify identity or link another business's record. */
export const patientReferenceInputSchema = z
  .object({
    issuerName: z
      .string()
      .trim()
      .min(1, "Enter The Issuing Organisation")
      .max(300),
    referenceValue: z
      .string()
      .trim()
      .min(1, "Enter The Source Reference")
      .max(300),
    referenceSystem: optional,
    sourceContext: optional,
  })
  .strict();
export type PatientReferenceInput = z.infer<typeof patientReferenceInputSchema>;
export type PatientReferenceView = PatientReferenceInput & {
  publicId: string;
  patientId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  reviewFlags: { at: string; actorId: string; reason: string }[];
};
