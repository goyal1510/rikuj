import type { AssessmentVersion } from "@rikuj/care-contracts/clinical-assessment-view";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import type { ObservationVersion } from "@rikuj/care-contracts/clinical-observation-view";
import type {
  ClinicalHistoryVersion,
  MedicineReviewView,
} from "@rikuj/care-contracts/clinical-history-view";
import { selectRecordVersion } from "@rikuj/values/version-history";
export type ClinicalSourceKind =
  "observation" | "history" | "medicine-review" | "assessment";
export type ClinicalSourceSelection =
  | { kind: "assessment"; value: AssessmentVersion; hasLaterVersion: boolean }
  | { kind: "observation"; value: ObservationVersion; hasLaterVersion: boolean }
  | { kind: "history"; value: ClinicalHistoryVersion; hasLaterVersion: boolean }
  | { kind: "medicine-review"; value: MedicineReviewView };
/** Exact owning contact only; malformed versions and ambiguous references never fall back to current. */
export function selectClinicalSource(
  contact: ConsultationView,
  kind: ClinicalSourceKind,
  recordId: string,
  versionParameter?: string,
): ClinicalSourceSelection | undefined {
  if (
    !recordId ||
    !["observation", "history", "medicine-review", "assessment"].includes(kind)
  )
    return undefined;
  if (kind === "medicine-review") {
    const rows = (contact.medicineReviews ?? []).filter(
      (row) => row.publicId === recordId,
    );
    return rows.length === 1 ? { kind, value: rows[0]! } : undefined;
  }
  if (kind === "assessment") {
    const selected = selectRecordVersion(
      contact.assessments ?? [],
      recordId,
      versionParameter,
    );
    return selected ? { kind, ...selected } : undefined;
  }
  if (kind === "observation") {
    const selected = selectRecordVersion(
      contact.observations ?? [],
      recordId,
      versionParameter,
    );
    return selected ? { kind, ...selected } : undefined;
  }
  const selected = selectRecordVersion(
    contact.historyStatements ?? [],
    recordId,
    versionParameter,
  );
  return selected ? { kind, ...selected } : undefined;
}
