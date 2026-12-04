import {
  claimSourceEventOptions,
  type ClaimSourceEventInput,
} from "@rikuj/care-contracts/claim-source-view";
/** UI availability only. Real command authorisation remains a separate integration contract. */
export const claimSourceActivityCapabilities = {
  receipt: "care.claim.open",
  query: "care.claim.record_query",
  response: "care.claim.respond_query",
  decision: "care.claim.record_decision",
  payout: "care.claim.record_settlement",
  coordination: "care.claim.open",
} as const satisfies Readonly<Record<ClaimSourceEventInput["kind"], string>>;
export const claimSourceActivityAccess = {
  allOf: ["care.funding.claims.detail"],
  anyOf: Object.values(claimSourceActivityCapabilities),
} as const;
export function allowedClaimSourceActivities(
  capabilities: ReadonlySet<string>,
) {
  return claimSourceEventOptions.filter((option) =>
    capabilities.has(claimSourceActivityCapabilities[option.value]),
  );
}
