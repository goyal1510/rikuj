import { formatInstant } from "@rikuj/values/instant";
import type { HospitalCaseView } from "@rikuj/care-contracts/hospital-view";
export function hospitalLabel(record: HospitalCaseView) {
  return record.departure
    ? "Departed"
    : record.admission
      ? "Admitted"
      : "Recommendation Recorded";
}

/** Receipt must concern the current occupancy, not an earlier spell in the same bed. */
export function currentNursingReceipt(record: HospitalCaseView) {
  const bed = record.movements
    .slice()
    .reverse()
    .find((movement) => !movement.toAt);
  if (!bed || record.departure) return undefined;
  return record.nursingReceipts
    .slice()
    .reverse()
    .find(
      (receipt) =>
        receipt.bedId === bed.bedId &&
        Date.parse(receipt.at) >= Date.parse(bed.fromAt),
    );
}

/** The recommendation/request recording time is not the admission or state-change time. */
export function hospitalRequestLabel(
  record: HospitalCaseView,
  timeZone: string,
) {
  return `${hospitalLabel(record)} · Request Recorded ${formatInstant(record.recommendation.recordedAt, timeZone)}`;
}
