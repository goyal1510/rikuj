import type { HospitalCaseView } from "@rikuj/care-contracts/hospital-view";
import {
  patientInScope,
  type PatientView,
} from "@rikuj/care-contracts/patient-view";
import { compareInstants } from "@rikuj/values/instant";
import { displayCapabilities, enabledModules } from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import {
  assertLocalContext,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { hospitalLabel } from "./presentation";
export type PatientStayCareRow = {
  publicId: string;
  admissionAt?: string;
  state: string;
  observations: number;
  assessments: number;
  noteEntries: number;
};
function admissionTime(record: HospitalCaseView) {
  const at = record.admission?.at;
  if (!at) return undefined;
  try {
    compareInstants(at, at);
    return at;
  } catch {
    return undefined;
  }
}
/** Narrow summary only. Both the patient page and the target hospital care page must be visible in this exact fixture scope. */
export function patientStayCareRows(
  cases: readonly HospitalCaseView[],
  patients: readonly PatientView[],
  patientId: string,
  context: LocalActionContext,
): PatientStayCareRow[] {
  try {
    assertLocalContext(context);
  } catch {
    return [];
  }
  const visibility = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  if (
    !pageRegistry.isVisible("patient.care", visibility) ||
    !pageRegistry.isVisible("hospital.care", visibility) ||
    !patientInScope(patients, patientId, context)
  )
    return [];
  return cases
    .filter(
      (row) =>
        inLocalScope(row, context) &&
        row.patientId === patientId &&
        row.admission,
    )
    .map((row) => ({
      publicId: row.publicId,
      admissionAt: admissionTime(row),
      state: hospitalLabel(row),
      observations: row.observations?.length ?? 0,
      assessments: row.assessments?.length ?? 0,
      noteEntries: row.careNotes?.length ?? 0,
    }))
    .sort((a, b) =>
      a.admissionAt && b.admissionAt
        ? compareInstants(b.admissionAt, a.admissionAt) ||
          a.publicId.localeCompare(b.publicId)
        : a.admissionAt
          ? -1
          : b.admissionAt
            ? 1
            : a.publicId.localeCompare(b.publicId),
    );
}
