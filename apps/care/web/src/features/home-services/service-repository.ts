"use client";
import {
  homeServiceSchema,
  homeServiceActivitySchema,
  homeServiceAssignmentAccount,
  type HomeServiceInput,
  type HomeServiceActivityInput,
  type HomeServiceView,
} from "@rikuj/care-contracts/home-service-view";
import { homeRequestLatestDecision } from "@rikuj/care-contracts/home-request-view";
import { homeRequestStore, homeRequestsFor } from "./request-repository";
import { appendVersion } from "@rikuj/values/version-history";
import {
  createLocalRecordStore,
  type LocalRecordState,
  type LocalRecordRevision,
} from "../local/record-store";
import {
  assertLocalContext,
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { profiles, facilities } from "../../config/workspace";
import {
  homeArrangementStore,
  homeArrangementsFor,
} from "./arrangement-repository";
export function homeFieldProfiles(context: LocalActionContext) {
  return profiles.filter(
    (profile) =>
      (profile.facilities as readonly string[]).includes(context.facilityId) &&
      (profile.capabilities as readonly string[]).some((duty) =>
        ["clinical", "hospital_nursing"].includes(duty),
      ) &&
      profile.id !== "administrator",
  );
}
/** Check a retained source's patient; a missing parent does not revoke separately authorised historical handover access. Each owner still checks its own scope and duties. */
export function homeServicePatientContextAllowed(
  row: HomeServiceView | undefined,
  context: LocalActionContext,
) {
  if (!row) return true;
  const version = row.versions.at(-1);
  return Boolean(
    row &&
    version &&
    inLocalScope(row, context) &&
    (!version.patientId || patientRepository.get(context, version.patientId)),
  );
}
const records = createLocalRecordStore<HomeServiceView>({
  storageKey: "rikuj.local.home-services.v1",
  duty: "home_service",
  canRead: (row, context) =>
    homeServicePatientContextAllowed(row, context) &&
    Boolean(
      profiles
        .find((profile) => profile.id === context.actorId)
        ?.capabilities.some((duty) => duty === "operations") ||
      row.versions.at(-1)?.assignedActorId === context.actorId,
    ),
  unavailable: "Planned Home Service Is Unavailable",
});
export const homeServiceStore = records.store;
export const homeServicesFor = (
  state: LocalRecordState<HomeServiceView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const homeServiceRepository = {
  save(
    input: HomeServiceInput,
    context: LocalActionContext,
    key: string,
    current?: LocalRecordRevision,
  ) {
    assertLocalDuty(context, "operations");
    const data = homeServiceSchema.parse(input);
    return records.transact(context, key, data, current, (state) => {
      const arrangement = homeArrangementsFor(
          homeArrangementStore.read(),
          context,
        ).find((row) => row.publicId === data.arrangementId),
        basis = arrangement?.versions.at(-1);
      if (!basis || basis.version !== data.arrangementVersion)
        throw new Error(
          "Arrangement Changed Or Is Unavailable; Load The Current Version",
        );
      if (basis.accountKind !== "agreed")
        throw new Error(
          "Record The Source Agreement Account Before Allocating Work",
        );
      const request = homeRequestsFor(homeRequestStore.read(), context).find(
        (row) => row.publicId === arrangement!.requestId,
      );
      if (
        !request ||
        homeRequestLatestDecision(request)?.kind !== "acceptance_account"
      )
        throw new Error(
          "Review The Current Request Acceptance Before Allocating Work",
        );
      const assigned = homeFieldProfiles(context).find(
        (profile) => profile.id === data.assignedActorId,
      );
      if (!assigned)
        throw new Error("Assigned Person Is Unavailable For This Clinic");
      const prior = current
        ? homeServicesFor(state, context).find(
            (row) => row.publicId === current.id,
          )
        : undefined;
      if (current && !prior)
        throw new Error("Planned Service Not Found In This Workspace");
      if (prior && prior.arrangementId !== data.arrangementId)
        throw new Error("A Service Cannot Move To Another Arrangement");
      if (current && !current.reason.trim())
        throw new Error("Enter A Change Reason");
      return {
        publicId:
          prior?.publicId ??
          `${context.organizationId === "savera" ? "SVR" : "RVB"}-HSV-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        arrangementId: data.arrangementId,
        events: prior?.events ?? [],
        versions: appendVersion(
          prior?.versions ?? [],
          current?.expectedVersion ?? 0,
          {
            ...data,
            patientId: basis.patientId,
            patientName: basis.patientName,
            patientContext: basis.partiesContext,
            arrangementTitle: basis.title,
            assignedName: assigned.name,
            timeZone: facilities.find((site) => site.id === context.facilityId)!
              .timezone,
            recordedAt: new Date().toISOString(),
            recordedBy: context.actorId,
            ...(current ? { changeReason: current.reason.trim() } : {}),
          },
        ),
      };
    });
  },
  activity(
    id: string,
    input: HomeServiceActivityInput,
    expectedVersion: number,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalContext(context);
    const data = homeServiceActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedVersion, expectedEvents },
      undefined,
      (state) => {
        const row = homeServicesFor(state, context).find(
            (row) => row.publicId === id,
          ),
          version = row?.versions.at(-1);
        if (!row || !version)
          throw new Error("Planned Service Not Found In This Workspace");
        if (
          version.version !== expectedVersion ||
          row.events.length !== expectedEvents
        )
          throw new Error("Service Changed; Load The Current Record");
        if (["cancellation", "coordination"].includes(data.kind))
          assertLocalDuty(context, "operations");
        else if (version.assignedActorId !== context.actorId)
          throw new Error(
            "Only The Currently Assigned Person Can Record Their Contribution",
          );
        const account = homeServiceAssignmentAccount(row);
        if (
          data.kind === "assignment_accepted" &&
          row.events.some(
            (event) =>
              event.serviceVersion === version.version &&
              event.kind === "cancellation",
          )
        )
          throw new Error("Review And Revise The Cancelled Allocation First");
        if (
          ["arrival", "service_account", "interrupted", "departure"].includes(
            data.kind,
          ) &&
          account?.kind !== "assignment_accepted"
        )
          throw new Error(
            "Accept The Current Assignment Before Recording Your Contribution",
          );
        return {
          ...row,
          events: [
            ...row.events,
            {
              ...data,
              publicId: row.publicId + "-A" + (row.events.length + 1),
              serviceVersion: version.version,
              recordedAt: new Date().toISOString(),
              recordedBy: context.actorId,
            },
          ],
        };
      },
    );
  },
};
