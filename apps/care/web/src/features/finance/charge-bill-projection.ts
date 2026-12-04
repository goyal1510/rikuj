import type {
  ChargeView,
  BillDraftView,
} from "@rikuj/care-contracts/billing-preparation-view";
/** A related bill version must actually contain this exact charge version; later drafts are not substituted. */
export function chargeBillVersions(
  charge: ChargeView,
  version: number,
  bills: readonly BillDraftView[],
) {
  return bills
    .filter(
      (bill) =>
        bill.organizationId === charge.organizationId &&
        bill.facilityId === charge.facilityId &&
        bill.patientId === charge.patientId,
    )
    .flatMap((bill) =>
      bill.versions.flatMap((value) => {
        const lines =
          value.data.patientId === charge.patientId
            ? value.lines.filter(
                (line) =>
                  line.chargeId === charge.publicId &&
                  line.chargeVersion === version,
              )
            : [];
        return lines.length
          ? [{ billId: bill.publicId, version: value, lines }]
          : [];
      }),
    );
}
