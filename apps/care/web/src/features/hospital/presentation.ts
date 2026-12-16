import { formatInstant } from "@rikuj/values/instant";
import type { HospitalCaseView } from "@rikuj/care-contracts/hospital-view";
export function hospitalLabel(record: HospitalCaseView) {
  return record.departure
    ? "Departed"
    : record.admission
      ? "Admitted"
      : "Recommendation Recorded";
}

/** A departure with recorded occupancy is different from never having occupancy evidence. */
export function noCurrentOccupancyLabel(
  record: Pick<HospitalCaseView, "departure" | "movements">,
  unknownLabel = "Occupancy Not Recorded",
) {
  return record.departure && record.movements.length ? "Vacated" : unknownLabel;
}

/** Shared current local presentation; persisted option/colour configuration remains an integration concern. */
export function hospitalStateTone(label: string) {
  return label === "Admitted"
    ? ("success" as const)
    : label === "Departed"
      ? ("neutral" as const)
      : ("warning" as const);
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

/** Append-only source entries keep their readable ordinal anchor; internal note UUIDs stay out of navigation URLs. */
export function stayCareNoteAnchor(
  record: Pick<HospitalCaseView, "careNotes">,
  noteId: string,
) {
  const index = record.careNotes?.findIndex((note) => note.id === noteId) ?? -1;
  return index < 0 ? undefined : "stay-care-note-" + (index + 1);
}
