import {
  patientInScope,
  type PatientView,
} from "@rikuj/care-contracts/patient-view";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import { pageRegistry } from "../../config/navigation";
import { inLocalScope, type LocalActionContext } from "../local/action-context";
export function clinicalCaptureHref(
  page:
    | "clinical.investigationNew"
    | "clinical.prescriptionNew"
    | "clinical.workNew"
    | "clinical.planNew",
  source?: {
    patientId: string;
    consultationId?: string;
  },
) {
  const path = pageRegistry.build(page);
  if (!source) return path;
  const query = new URLSearchParams({ patient: source.patientId });
  if (source.consultationId) query.set("consultation", source.consultationId);
  return `${path}?${query}`;
}
/** URL context is a selection hint, never a grant or a fabricated patient/consultation. */
export function clinicalCapturePreset(
  query: { patient?: string; consultation?: string },
  context: LocalActionContext,
  patients: readonly PatientView[],
  contacts: readonly ConsultationView[],
) {
  if (query.patient === undefined && query.consultation === undefined)
    return { patientId: "", consultationId: "" };
  const contact =
    query.consultation === undefined
      ? undefined
      : contacts.find(
          (row) =>
            row.publicId === query.consultation &&
            row.clinicianId === context.actorId &&
            inLocalScope(row, context),
        );
  if (query.consultation !== undefined && !contact) return undefined;
  const patientId = query.patient ?? contact?.patientId;
  if (!patientInScope(patients, patientId, context) || !patientId)
    return undefined;
  if (contact && contact.patientId !== patientId) return undefined;
  return { patientId, consultationId: contact?.publicId ?? "" };
}
