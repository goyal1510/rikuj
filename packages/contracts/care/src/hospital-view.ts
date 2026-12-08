import type {
  ClinicalObservation,
  ObservationVersion,
} from "./clinical-observation-view";
import type {
  ClinicalAssessment,
  AssessmentVersion,
} from "./clinical-assessment-view";
export type StayClinicalSourceVersion = ObservationVersion | AssessmentVersion;
export type StayClinicalReceipt = { signature: string; recordId: string };
import { z } from "zod";
import { sourceEvidenceSchema } from "./source-evidence-view";
/** Local intake projection; supplied recommendation is not actual admission. */
export const hospitalIntakeSchema = sourceEvidenceSchema.extend({
  patientId: z.string().trim().min(1, "Select A Patient"),
  recommendationText: z
    .string()
    .trim()
    .min(1, "Record The Supplied Recommendation")
    .max(10000),
});
export type HospitalIntakeInput = z.infer<typeof hospitalIntakeSchema>;
/** Attributed care-note capture only; recording does not attest clinical assessment or create a medicine event. */
export const stayCareNoteSchema = z
  .object({
    bodyText: z.string().trim().min(1, "Record The Care Note").max(20000),
    sourceAuthor: z
      .string()
      .trim()
      .min(1, "Record The Note Author As Supplied")
      .max(300),
    sourceTimingText: z
      .string()
      .trim()
      .min(1, "Record The Note Timing As Supplied")
      .max(1000),
    sourceContext: z.string().trim().min(1, "Record The Note Source").max(5000),
    correctionOf: z.string().min(1).optional(),
    correctionReason: z
      .string()
      .trim()
      .min(1, "Record The Correction Reason")
      .max(5000)
      .optional(),
  })
  .strict()
  .superRefine((value, context) => {
    if (Boolean(value.correctionOf) !== Boolean(value.correctionReason))
      context.addIssue({
        code: "custom",
        path: ["correctionReason"],
        message: "Select The Original Note And Record Its Correction Reason",
      });
  });
export type StayCareNoteInput = z.infer<typeof stayCareNoteSchema>;
export type StayCareNoteView = StayCareNoteInput & {
  id: string;
  recordedAt: string;
  recordedBy: string;
  receipt?: { key: string; signature: string };
};
export type HospitalCaseView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  patientId: string;
  recommendation: {
    source: string;
    recordedAt: string;
    recordedBy?: string;
    sourceName?: string;
    sourceTimingText?: string;
    evidence?: string;
  };
  intakeReceipt?: { key: string; signature: string };
  admission?: { at: string; actorId: string };
  bedAllocations: { bedId: string; at: string; actorId: string }[];
  movements: {
    bedId: string;
    fromAt: string;
    toAt?: string;
    actorId: string;
  }[];
  careNotes?: StayCareNoteView[];
  observations?: ClinicalObservation[];
  assessments?: ClinicalAssessment[];
  clinicalReceipts?: Record<string, StayClinicalReceipt>;
  nursingReceipts: { at: string; actorId: string; bedId: string }[];
  decision?: { at: string; actorId: string };
  summaries: {
    version: number;
    bodyText: string;
    at: string;
    authorId: string;
    signedAt?: string;
  }[];
  departure?: { at: string; actorId: string };
};
export type BedView = {
  id: string;
  facilityId: string;
  ward: string;
  label: string;
  readiness: "ready" | "cleaning_needed" | "check_needed";
  events: { kind: string; at: string; actorId: string }[];
};

export const stayCareNoteSourceFields = [
  { key: "sourceAuthor", label: "Note Author As Supplied" },
  { key: "sourceTimingText", label: "Note Timing As Supplied" },
  { key: "sourceContext", label: "Note Source" },
] as const;
