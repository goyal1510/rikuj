"use client";
import { homeServiceAssignmentAccount } from "@rikuj/care-contracts/home-service-view";
import {
  homeHandoverLabel,
  homeHandoverPending,
  homeHandoverReceiverAccount,
} from "@rikuj/care-contracts/home-handover-view";
import { homeAllocationReview } from "./allocation-review";
import { pageRegistry } from "../../config/navigation";
import {
  assertLocalContext,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { homeServiceStore, homeServicesFor } from "./service-repository";
import { homeHandoverStore, homeHandoversFor } from "./handover-repository";
export type HomeWorkRow = {
  id: string;
  sourceId: string;
  kind: "service" | "handover";
  patientName: string;
  workLabel: string;
  ownerId: string;
  state: string;
  stateLabel: string;
  pending: boolean;
  href: string;
  action: string;
  sourceVersion?: number;
  recordedActions: number;
  reviewReasons: string[];
};
/** Read-only work navigation, not a new allocation/clinical completion authority. */
export function homeWorkRows(
  context: LocalActionContext,
  services = homeServiceStore.read(),
  handovers = homeHandoverStore.read(),
): HomeWorkRow[] {
  const profile = assertLocalContext(context);
  if (!(profile.capabilities as readonly string[]).includes("home_service"))
    return [];
  const rows: HomeWorkRow[] = [];
  for (const service of homeServicesFor(services, context)) {
    if (!inLocalScope(service, context)) continue;
    const version = service.versions.at(-1);
    if (!version) continue;
    const account = homeServiceAssignmentAccount(service);
    const reviewReasons = homeAllocationReview(service, context);
    const stateLabel =
      account?.kind === "cancellation"
        ? "Cancellation Recorded"
        : account?.kind === "assignment_declined"
          ? "Assignment Declined"
          : account?.kind === "assignment_accepted"
            ? "Assignment Accepted"
            : "Awaiting Acceptance";
    rows.push({
      id: `home-service/${service.publicId}`,
      sourceId: service.publicId,
      kind: "service",
      patientName:
        version.patientName ??
        version.patientContext ??
        "Patient Context Not Recorded",
      workLabel: version.title,
      ownerId: version.assignedActorId,
      state: account?.kind ?? "awaiting",
      stateLabel,
      pending: account?.kind !== "cancellation",
      href: pageRegistry.build("home.service", { service: service.publicId }),
      action: reviewReasons.length
        ? "Review Allocation"
        : account
          ? "Open Service Account"
          : "Review Assignment",
      reviewReasons,
      sourceVersion: version.version,
      recordedActions: service.events.length,
    });
  }
  for (const handover of homeHandoversFor(handovers, context)) {
    if (!inLocalScope(handover, context)) continue;
    const account = homeHandoverReceiverAccount(handover);
    rows.push({
      id: `home-handover/${handover.publicId}`,
      sourceId: handover.publicId,
      kind: "handover",
      patientName:
        handover.patientName ??
        handover.patientContext ??
        "Patient Context Not Recorded",
      workLabel: handover.title,
      ownerId: handover.receiverActorId,
      state: account?.kind ?? "awaiting",
      stateLabel: homeHandoverLabel(handover),
      pending: homeHandoverPending(handover),
      href: pageRegistry.build("home.handover", {
        handover: handover.publicId,
      }),
      action: account ? "Open Handover Account" : "Review Handover",
      sourceVersion: handover.serviceVersion,
      recordedActions: handover.events.length,
      reviewReasons: [],
    });
  }
  return rows;
}
/** A recorded decline is unresolved coordination context, not accepted field work. */
export function personalHomeWork(rows: HomeWorkRow[], actorId: string) {
  return rows.filter(
    (row) =>
      row.ownerId === actorId &&
      row.pending &&
      !["assignment_declined", "declined"].includes(row.state),
  );
}

export const initialHomeWorkFilters = {
  owner: "all",
  kind: "all",
  state: "pending",
};
export function filterHomeWork(
  rows: HomeWorkRow[],
  filters: typeof initialHomeWorkFilters,
) {
  return rows.filter(
    (row) =>
      (filters.owner === "all" || row.ownerId === filters.owner) &&
      (filters.kind === "all" || row.kind === filters.kind) &&
      (filters.state === "all" ||
        (filters.state === "pending"
          ? row.pending
          : filters.state === "review_needed"
            ? row.reviewReasons.length > 0
            : filters.state === `${row.kind}:${row.state}`)),
  );
}
