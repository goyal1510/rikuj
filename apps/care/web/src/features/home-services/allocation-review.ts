"use client";
import type { HomeServiceView } from "@rikuj/care-contracts/home-service-view";
import { homeRequestLatestDecision } from "@rikuj/care-contracts/home-request-view";
import type { LocalActionContext } from "../local/action-context";
import { homeFieldProfiles } from "./service-repository";
import {
  homeArrangementStore,
  homeArrangementsFor,
} from "./arrangement-repository";
import { homeRequestStore, homeRequestsFor } from "./request-repository";
/** Reuses current allocation prerequisites; warnings never rewrite or close retained source work. */
export function homeAllocationReview(
  row: HomeServiceView,
  context: LocalActionContext,
) {
  const version = row.versions.at(-1);
  if (!version) return ["Allocation Version Is Unavailable"];
  const reasons: string[] = [];
  if (
    !homeFieldProfiles(context).some(
      (profile) => profile.id === version.assignedActorId,
    )
  )
    reasons.push(
      "Assigned Person Is Not Available For Field Allocation In This Clinic",
    );
  const arrangement = homeArrangementsFor(
    homeArrangementStore.read(),
    context,
  ).find((item) => item.publicId === row.arrangementId);
  const basis = arrangement?.versions.at(-1);
  if (!basis) reasons.push("Arrangement Is Unavailable For Review");
  else {
    if (basis.version !== version.arrangementVersion)
      reasons.push("Arrangement Changed Since This Allocation");
    if (basis.accountKind !== "agreed")
      reasons.push("Arrangement Agreement Account Is Not Recorded");
    const request = homeRequestsFor(homeRequestStore.read(), context).find(
      (item) => item.publicId === arrangement!.requestId,
    );
    if (
      !request ||
      homeRequestLatestDecision(request)?.kind !== "acceptance_account"
    )
      reasons.push("Current Request Acceptance Account Is Not Recorded");
  }
  return reasons;
}
