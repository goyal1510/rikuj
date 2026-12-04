import type { FollowUpSource } from "@rikuj/care-contracts/follow-up-view";
/** Older generated source labels embedded the internal link reference. Preserve the captured wording while omitting only an exact reference token in presentation. */
export function followUpDisplaySource(label: string, source: FollowUpSource) {
  return (
    label
      .split(" · ")
      .filter((part) => part !== source.id)
      .join(" · ") ||
    (
      {
        patient: "Patient Record",
        consultation: "Consultation",
        report: "Report Version",
        work: "Recorded Work",
        prescription: "Prescription",
      } as const
    )[source.kind]
  );
}
