import { z } from "zod";
import { sourceEvidenceSchema } from "./source-evidence-view";
import type {
  ClinicalObservation,
  ObservationVersion,
} from "./clinical-observation-view";
const detail = z
  .string()
  .trim()
  .min(1, "Record The Assessment Detail")
  .max(10000);
/** Manually supplied clinical opinion, not an inferred diagnosis or terminology selection. */
export const assessmentSchema = sourceEvidenceSchema
  .extend({
    assessmentText: detail,
    certaintyText: detail.max(1000),
    authorName: detail.max(300),
    diagnosisCode: z.string().trim().max(300).optional(),
    diagnosisCodeSystem: z.string().trim().max(1000).optional(),
    diagnosisCodeVersion: z.string().trim().max(300).optional(),
    observationRefs: z
      .array(
        z
          .object({
            observationId: z.string().trim().min(1),
            version: z.number().int().positive().max(Number.MAX_SAFE_INTEGER),
            expectedCurrentVersion: z
              .number()
              .int()
              .positive()
              .max(Number.MAX_SAFE_INTEGER),
          })
          .strict(),
      )
      .max(100),
    associationBasis: z.string().trim().max(5000).optional(),
  })
  .strict()
  .superRefine((value, ctx) => {
    if (
      Boolean(value.diagnosisCode) !== Boolean(value.diagnosisCodeSystem) ||
      (value.diagnosisCodeVersion && !value.diagnosisCode)
    )
      ctx.addIssue({
        code: "custom",
        path: ["diagnosisCodeSystem"],
        message: "Record Both The Supplied Code And Its System",
      });
    if (value.observationRefs.length && !value.associationBasis)
      ctx.addIssue({
        code: "custom",
        path: ["associationBasis"],
        message: "Record Why These Observations Are Linked",
      });
    if (
      new Set(value.observationRefs.map((row) => row.observationId)).size !==
      value.observationRefs.length
    )
      ctx.addIssue({
        code: "custom",
        path: ["observationRefs"],
        message: "Select Each Observation Only Once",
      });
  });
export type AssessmentInput = z.infer<typeof assessmentSchema>;
export type AssessmentVersion = Omit<AssessmentInput, "observationRefs"> & {
  observations: { observationId: string; version: ObservationVersion }[];
  version: number;
  recordedAt: string;
  recordedBy: string;
  correctionReason?: string;
};
export type ClinicalAssessment = {
  publicId: string;
  versions: AssessmentVersion[];
};
export const assessmentFields = [
  { key: "assessmentText", label: "Assessment", mode: "area" },
  { key: "certaintyText", label: "Certainty As Documented", mode: "text" },
  { key: "authorName", label: "Clinical Author", mode: "text" },
  { key: "diagnosisCode", label: "Supplied Diagnosis Code", mode: "text" },
  { key: "diagnosisCodeSystem", label: "Supplied Code System", mode: "text" },
  {
    key: "diagnosisCodeVersion",
    label: "Supplied Code System Version",
    mode: "text",
  },
  { key: "associationBasis", label: "Observation Link Basis", mode: "area" },
] as const;

/** Caller must resolve patient/context authority first; references never expand that supplied scope. */
export function snapshotAssessmentObservations(
  records: readonly ClinicalObservation[],
  refs: AssessmentInput["observationRefs"],
) {
  return refs.map((ref) => {
    const matches = records.filter((row) => row.publicId === ref.observationId);
    const latest =
      matches.length === 1 ? matches[0]!.versions.at(-1) : undefined;
    const versions =
      matches.length === 1
        ? matches[0]!.versions.filter((row) => row.version === ref.version)
        : [];
    const version = versions.length === 1 ? versions[0] : undefined;
    if (!version || !latest || latest.version !== ref.expectedCurrentVersion)
      throw new Error(
        "Observation Changed Or Is Unavailable; Reopen The Assessment",
      );
    return {
      observationId: ref.observationId,
      version: structuredClone(version),
    };
  });
}
