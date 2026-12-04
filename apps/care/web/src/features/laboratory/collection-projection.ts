import type {
  LabRequestView,
  SpecimenView,
  LabWorkView,
} from "@rikuj/care-contracts/laboratory-view";
import type { PatientScope } from "@rikuj/care-contracts/patient-view";
export type CollectionRow = {
  publicId: string;
  requestId: string;
  patient: string;
  name: string;
  specimens: {
    id: string;
    label: string;
    receipt: "Not Recorded" | "Receipt Recorded" | "Rejection Recorded";
  }[];
  rejected: number;
  workCount: number;
};
/** Each row is one accepted requested item. A shared specimen may appear under several items; it is not a unique-specimen total. */
export function labCollectionRows(
  requests: readonly LabRequestView[],
  specimens: readonly SpecimenView[],
  work: readonly LabWorkView[],
  scope: PatientScope,
  subjectLabel: (request: LabRequestView) => string,
): CollectionRow[] {
  const scoped = (r: PatientScope) =>
    r.organizationId === scope.organizationId &&
    r.facilityId === scope.facilityId;
  return requests.filter(scoped).flatMap((request) =>
    request.items
      .filter((item) => item.decision?.disposition === "accepted")
      .map((item) => {
        const material = specimens.filter(
          (s) =>
            scoped(s) &&
            s.requestId === request.publicId &&
            s.itemIds.includes(item.publicId),
        );
        return {
          publicId: item.publicId,
          requestId: request.publicId,
          patient: subjectLabel(request),
          name: item.name,
          specimens: material.map((s) => ({
            id: s.publicId,
            label: s.labelText,
            receipt: s.events.some((e) => e.kind === "rejected")
              ? ("Rejection Recorded" as const)
              : s.events.some((e) => e.kind === "received")
                ? ("Receipt Recorded" as const)
                : ("Not Recorded" as const),
          })),
          rejected: material.filter((s) =>
            s.events.some((e) => e.kind === "rejected"),
          ).length,
          workCount: work.filter(
            (w) =>
              scoped(w) &&
              w.requestId === request.publicId &&
              w.itemId === item.publicId,
          ).length,
        };
      }),
  );
}
