import { reviewStores } from "./stores";

export type ReviewStates = {
  [Name in keyof typeof reviewStores]: ReturnType<
    (typeof reviewStores)[Name]["read"]
  >;
};
export const reviewDate = "2026-12-02";
export const reviewAt = "2026-12-02T04:00:00Z";
export const reviewLater = "2026-12-02T07:00:00Z";
export const reviewId = (kind: string, n: number, organizationId = "savera") =>
  `${organizationId === "savera" ? "SVR" : "RVB"}-${kind}-${String(900001 + n).padStart(8, "0")}`;
export type ReviewPerson = {
  publicId: string;
  recordedName: string;
  organizationId: string;
  facilityId: "north" | "hospital" | "riverbend";
  index: number;
};
export const sourceEvidence = {
  sourceName: "Care Coordination Register",
  sourceTimingText: "02 Dec 2026, Morning",
  evidence: "Recorded supporting account retained for review.",
};
export const sourceRecord = {
  ...sourceEvidence,
  recordedAt: reviewAt,
  recordedBy: "administrator",
};
export const versionMeta = {
  version: 1,
  recordedAt: reviewAt,
  recordedBy: "administrator",
};
export const scopeOf = (person: ReviewPerson) => ({
  organizationId: person.organizationId,
  facilityId: person.facilityId,
});
