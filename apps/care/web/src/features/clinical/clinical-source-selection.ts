import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import type { ObservationVersion } from "@rikuj/care-contracts/clinical-observation-view";
import type {
  ClinicalHistoryVersion,
  MedicineReviewView,
} from "@rikuj/care-contracts/clinical-history-view";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
export type ClinicalSourceKind = "observation" | "history" | "medicine-review";
export type ClinicalSourceSelection =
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
    !["observation", "history", "medicine-review"].includes(kind)
  )
    return undefined;
  if (kind === "medicine-review") {
    const rows = (contact.medicineReviews ?? []).filter(
      (row) => row.publicId === recordId,
    );
    return rows.length === 1 ? { kind, value: rows[0]! } : undefined;
  }
  const version =
    versionParameter === undefined
      ? undefined
      : recordVersionFromParameter(versionParameter);
  if (version === undefined) return undefined;
  if (kind === "observation") {
    const matches = (contact.observations ?? []).filter(
      (row) => row.publicId === recordId,
    );
    if (matches.length !== 1) return undefined;
    const values = matches[0]!.versions.filter(
      (row) => row.version === version,
    );
    return values.length === 1
      ? {
          kind,
          value: values[0]!,
          hasLaterVersion: matches[0]!.versions.some(
            (row) => row.version > version,
          ),
        }
      : undefined;
  }
  const matches = (contact.historyStatements ?? []).filter(
    (row) => row.publicId === recordId,
  );
  if (matches.length !== 1) return undefined;
  const values = matches[0]!.versions.filter((row) => row.version === version);
  return values.length === 1
    ? {
        kind,
        value: values[0]!,
        hasLaterVersion: matches[0]!.versions.some(
          (row) => row.version > version,
        ),
      }
    : undefined;
}
