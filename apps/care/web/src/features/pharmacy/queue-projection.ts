import type { PrescriptionView } from "@rikuj/care-contracts/prescription-view";
import type {
  SupplyView,
  SupplyReturnView,
} from "@rikuj/care-contracts/dispensing-view";
import type { PatientScope } from "@rikuj/care-contracts/patient-view";
import { addDecimalAmounts } from "@rikuj/values/decimal";
export type DispensingQueueRow = {
  id: string;
  patient: string;
  product: string;
  quantity: string;
  sourceSupply: string;
  state: string;
  sourceId: string;
  version?: number;
};
/** Latest issued instructions and independent supply accounts; never computes a clinical remainder or converts units. */
export function dispensingRows(
  prescriptions: readonly PrescriptionView[],
  supplies: readonly SupplyView[],
  scope: PatientScope,
  patientName: (id: string) => string | undefined,
) {
  const scoped = (r: PatientScope) =>
    r.organizationId === scope.organizationId &&
    r.facilityId === scope.facilityId;
  const readable = supplies.filter(
    (r) => scoped(r) && patientName(r.patientId),
  );
  const instructions: DispensingQueueRow[] = prescriptions
    .filter((r) => scoped(r) && patientName(r.patientId))
    .flatMap((record) => {
      const version = record.versions.filter((v) => v.issued).at(-1);
      return version
        ? version.data.items.map((line) => {
            const handed = readable.filter(
              (r) =>
                r.patientId === record.patientId &&
                r.prescriptionId === record.publicId &&
                r.prescriptionVersion === version.version &&
                r.lineId === line.lineId &&
                r.handover,
            );
            let quantity = "None Recorded";
            if (handed.length) {
              if (
                !line.quantityUnit ||
                handed.some((r) => r.unitText !== line.quantityUnit)
              )
                quantity = "Unit Context Differs";
              else {
                try {
                  quantity = `${handed.reduce((total, r) => addDecimalAmounts(total, r.quantity), "0")} ${line.quantityUnit}`;
                } catch {
                  quantity = "Recorded Quantity Needs Review";
                }
              }
            }
            return {
              id: JSON.stringify([
                record.publicId,
                version.version,
                line.lineId,
              ]),
              patient: patientName(record.patientId)!,
              product: line.medicationText,
              quantity: line.quantity
                ? `${line.quantity} ${line.quantityUnit ?? "Unit Not Recorded"}`
                : "Not Recorded",
              sourceSupply: quantity,
              state: "Issued Instruction",
              sourceId: record.publicId,
              version: version.version,
            };
          })
        : [];
    });
  const records: DispensingQueueRow[] = readable.map((r) => ({
    id: r.publicId,
    patient: patientName(r.patientId)!,
    product: r.suppliedDescription,
    quantity: `${r.quantity} ${r.unitText}`,
    sourceSupply: r.handover ? `${r.quantity} ${r.unitText}` : "None Recorded",
    state: r.handover ? "Handover Recorded" : "Prepared",
    sourceId: r.publicId,
  }));
  return { instructions, supplies: records };
}
export function pharmacyReturnRows(
  returns: readonly SupplyReturnView[],
  supplies: readonly SupplyView[],
  scope: PatientScope,
  patientName: (id: string) => string | undefined,
) {
  const scoped = (r: PatientScope) =>
    r.organizationId === scope.organizationId &&
    r.facilityId === scope.facilityId;
  return returns.filter(scoped).flatMap((record) => {
    const supply = supplies.find(
        (r) =>
          r.publicId === record.supplyId &&
          scoped(r) &&
          r.patientId === record.patientId,
      ),
      patient = patientName(record.patientId);
    return supply && patient ? [{ record, supply, patient }] : [];
  });
}
