import { stayClinicalSourceHref } from "./clinical-source-links";
import type {
  HospitalCaseView,
  BedView,
} from "@rikuj/care-contracts/hospital-view";
export type StayHistoryItem = {
  id: string;
  label: string;
  at: string;
  actorId?: string;
  context: string;
  careNoteId?: string;
  sourceHref?: string;
};
export function stayBedLabel(
  id: string,
  beds: readonly BedView[],
  facilityId: string,
) {
  const bed = beds.find((b) => b.id === id && b.facilityId === facilityId);
  return bed ? `${bed.ward} · ${bed.label}` : "Bed Details Not Available";
}
/** A read projection of recorded facts. It never infers clinical completion, financial clearance or an unrecorded actor. */
export function stayHistory(
  record: HospitalCaseView,
  beds: readonly BedView[],
): StayHistoryItem[] {
  const rows: StayHistoryItem[] = [];
  const add = (
    id: string,
    label: string,
    at: string,
    actorId: string | undefined,
    context: string,
  ) => rows.push({ id, label, at, actorId, context });
  add(
    "recommendation",
    "Recommendation Recorded",
    record.recommendation.recordedAt,
    record.recommendation.recordedBy,
    record.recommendation.sourceName ?? "Supplied Admission Recommendation",
  );
  if (record.admission)
    add(
      "admission",
      "Admission Recorded",
      record.admission.at,
      record.admission.actorId,
      "Hospital Stay",
    );
  record.bedAllocations.forEach((r, i) =>
    add(
      `allocation-${i}`,
      "Bed Allocated",
      r.at,
      r.actorId,
      stayBedLabel(r.bedId, beds, record.facilityId),
    ),
  );
  record.movements.forEach((r, i) => {
    add(
      `arrival-${i}`,
      "Bed Occupancy Began",
      r.fromAt,
      r.actorId,
      stayBedLabel(r.bedId, beds, record.facilityId),
    );
    // The movement keeps its original arrival actor; it has no separate occupancy-end actor.
    if (r.toAt)
      add(
        `vacancy-${i}`,
        "Bed Occupancy Ended",
        r.toAt,
        undefined,
        stayBedLabel(r.bedId, beds, record.facilityId),
      );
  });
  record.nursingReceipts.forEach((r, i) =>
    add(
      `nursing-${i}`,
      "Nursing Receipt Recorded",
      r.at,
      r.actorId,
      stayBedLabel(r.bedId, beds, record.facilityId),
    ),
  );
  for (const note of record.careNotes ?? [])
    rows.push({
      id: "care-note/" + note.id,
      careNoteId: note.id,
      label: note.correctionOf
        ? "Care Note Correction Recorded"
        : "Care Note Recorded",
      at: note.recordedAt,
      actorId: note.recordedBy,
      context: note.sourceAuthor + " · " + note.sourceTimingText,
    });
  for (const [kind, sources] of [
    ["observation", record.observations ?? []],
    ["assessment", record.assessments ?? []],
  ] as const)
    for (const source of sources)
      for (const value of source.versions)
        rows.push({
          id: `${kind}/${source.publicId}/${value.version}`,
          label: `${kind === "observation" ? "Observation" : "Assessment"} ${value.version === 1 ? "Recorded" : "Updated"}`,
          at: value.recordedAt,
          actorId: value.recordedBy,
          context: `Version ${value.version}`,
          sourceHref: stayClinicalSourceHref(
            kind,
            record.publicId,
            source.publicId,
            value.version,
          ),
        });
  if (record.decision)
    add(
      "discharge-decision",
      "Discharge Decision Recorded",
      record.decision.at,
      record.decision.actorId,
      "Clinical Decision",
    );
  record.summaries.forEach((r, i) => {
    add(
      `summary-${i}`,
      "Summary Version Saved",
      r.at,
      r.authorId,
      `Version ${r.version}`,
    );
    if (r.signedAt)
      add(
        `summary-signature-${i}`,
        "Summary Version Signed",
        r.signedAt,
        undefined,
        `Version ${r.version} · Signatory Not Captured Separately`,
      );
  });
  if (record.departure)
    add(
      "departure",
      "Departure Recorded",
      record.departure.at,
      record.departure.actorId,
      "Physical Departure",
    );
  return rows.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
}
