import type { ClinicalAssessment } from "./clinical-assessment-view";
import type {
  ClinicalHistoryStatement,
  MedicineReviewView,
} from "./clinical-history-view";
import type { ClinicalObservation } from "./clinical-observation-view";
/** Read-only UI projections for fictional local clinical work. Not production persistence schemas. */
export type NoteVersionView = {
  publicId: string;
  version: number;
  bodyText: string;
  kind: "consultation" | "addendum";
  reason?: string;
  previousVersionId?: string;
  authorId: string;
  authoredAt: string;
  recordedAt?: string;
  recordedBy?: string;
  attestation?: {
    actorId: string;
    at: string;
    recordedAt?: string;
    recordedBy?: string;
  };
};
export type ConsultationView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  patientId: string;
  attendanceId: string;
  clinicianId: string;
  startedAt: string;
  notes: NoteVersionView[];
  observations?: ClinicalObservation[];
  assessments?: ClinicalAssessment[];
  historyStatements?: ClinicalHistoryStatement[];
  medicineReviews?: MedicineReviewView[];
};
