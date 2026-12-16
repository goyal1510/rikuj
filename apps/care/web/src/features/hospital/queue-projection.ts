import type {
  HospitalCaseView,
  BedView,
} from "@rikuj/care-contracts/hospital-view";
import type {
  PatientView,
  PatientScope,
} from "@rikuj/care-contracts/patient-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import {
  hospitalLabel,
  currentNursingReceipt,
  noCurrentOccupancyLabel,
} from "./presentation";
import { stayBedLabel } from "./hospital-history";

export type HospitalQueueRow = {
  id: string;
  patient: string;
  state: string;
  admittedAt?: string;
  ward: string;
  bed: string;
  occupied: boolean;
  summarySigned: boolean;
  allocation: string;
  nursingAt?: string;
  decisionAt?: string;
  summary: string;
  departedAt?: string;
};

/** Administrative facts only: no care priority, clearance or implied receiving acknowledgement. */
export function hospitalQueueRows(
  cases: readonly HospitalCaseView[],
  beds: readonly BedView[],
  patients: readonly PatientView[],
  scope: PatientScope,
): HospitalQueueRow[] {
  return cases.flatMap((record) => {
    if (
      record.organizationId !== scope.organizationId ||
      record.facilityId !== scope.facilityId
    )
      return [];
    const patient = patients.find(
      (p) =>
        p.publicId === record.patientId &&
        p.organizationId === scope.organizationId &&
        p.facilityIds.includes(scope.facilityId),
    );
    if (!patient) return [];
    const occupancy = record.departure
      ? undefined
      : record.movements
          .slice()
          .reverse()
          .find((m) => !m.toAt);
    const bed = beds.find(
      (b) => b.id === occupancy?.bedId && b.facilityId === scope.facilityId,
    );
    const allocation = record.bedAllocations.at(-1);
    const receipt = currentNursingReceipt(record);
    const summary = record.summaries.at(-1);
    return [
      {
        id: record.publicId,
        patient: patientDisplayName(patient),
        state: hospitalLabel(record),
        admittedAt: record.admission?.at,
        ward: occupancy
          ? (bed?.ward ?? "Ward Details Not Available")
          : noCurrentOccupancyLabel(record),
        bed: occupancy
          ? stayBedLabel(occupancy.bedId, beds, scope.facilityId)
          : noCurrentOccupancyLabel(record),
        occupied: Boolean(occupancy),
        summarySigned: Boolean(summary?.signedAt),
        allocation: allocation
          ? stayBedLabel(allocation.bedId, beds, scope.facilityId)
          : "Not Allocated",
        nursingAt: receipt?.at,
        decisionAt: record.decision?.at,
        summary: summary
          ? `Version ${summary.version} · ${summary.signedAt ? "Signed" : "Not Signed"}`
          : "Not Recorded",
        departedAt: record.departure?.at,
      },
    ];
  });
}
