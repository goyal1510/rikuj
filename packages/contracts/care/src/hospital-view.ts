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
