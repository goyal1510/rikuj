"use client";
import {
  homeHandoverSchema,
  homeHandoverActivitySchema,
  homeHandoverReceiverAccount,
  type HomeHandoverInput,
  type HomeHandoverActivityInput,
  type HomeHandoverView,
} from "@rikuj/care-contracts/home-handover-view";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { profiles } from "../../config/workspace";
import {
  homeServiceStore,
  homeServicesFor,
  homeServicePatientContextAllowed,
} from "./service-repository";
export const homeHandoverReceivers = (context: LocalActionContext) =>
  profiles.filter(
    (profile) =>
      (profile.facilities as readonly string[]).includes(context.facilityId) &&
      (profile.capabilities as readonly string[]).includes("home_service"),
  );
const records = createLocalRecordStore<HomeHandoverView>({
  storageKey: "rikuj.local.home-handovers.v1",
  duty: "home_service",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    homeServicePatientContextAllowed(
      homeServiceStore
        .read()
        .rows.find((service) => service.publicId === row.serviceId),
      context,
    ) &&
    (row.recordedBy === context.actorId ||
      row.receiverActorId === context.actorId ||
      Boolean(
        profiles
          .find((profile) => profile.id === context.actorId)
          ?.capabilities.some((duty) => duty === "operations"),
      )),
  unavailable: "Handover Is Unavailable",
});
export const homeHandoverStore = records.store;
export const homeHandoversFor = (
  state: LocalRecordState<HomeHandoverView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const homeHandoverRepository = {
  record(input: HomeHandoverInput, context: LocalActionContext, key: string) {
    const sender = assertLocalDuty(context, "home_service"),
      data = homeHandoverSchema.parse(input);
    return records.transact(context, key, data, undefined, (state) => {
      const service = homeServicesFor(homeServiceStore.read(), context).find(
          (row) => row.publicId === data.serviceId,
        ),
        version = service?.versions.at(-1);
      if (
        !version ||
        version.version !== data.serviceVersion ||
        service!.events.length !== data.serviceEventCount
      )
        throw new Error(
          "Service Changed Or Is Unavailable; Load The Current Record",
        );
      const receiver = homeHandoverReceivers(context).find(
        (profile) => profile.id === data.receiverActorId,
      );
      if (!receiver) throw new Error("Receiver Is Unavailable In This Clinic");
      if (receiver.id === context.actorId)
        throw new Error("Select Another Receiver For This Handover");
      return {
        ...data,
        publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-HHV-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
        senderName: sender.name,
        receiverName: receiver.name,
        serviceTitle: version.title,
        patientName: version.patientName,
        patientContext: version.patientContext,
        serviceScopeSnapshot: version.scopeText,
        instructionSnapshot: version.instructionContext,
        events: [],
      };
    });
  },
  activity(
    id: string,
    input: HomeHandoverActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "home_service");
    const data = homeHandoverActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = homeHandoversFor(state, context).find(
          (row) => row.publicId === id,
        );
        if (!row) throw new Error("Handover Not Found In This Workspace");
        if (row.events.length !== expectedEvents)
          throw new Error("Handover Changed; Load The Current Record");
        if (data.kind === "withdrawal") {
          if (context.actorId !== row.recordedBy)
            throw new Error("Only The Sender Can Record Their Withdrawal");
        } else if (
          data.kind !== "clarification" &&
          context.actorId !== row.receiverActorId
        )
          throw new Error("Only The Named Receiver Can Record This Response");
        if (
          data.kind === "clarification" &&
          ![row.recordedBy, row.receiverActorId].includes(context.actorId)
        )
          throw new Error(
            "Only Handover Participants Can Clarify This Account",
          );
        const previous = homeHandoverReceiverAccount(row);
        if (
          ["progress", "completed"].includes(data.kind) &&
          previous?.kind !== "accepted"
        )
          throw new Error(
            "Accept The Handover Before Recording Work Or Completion",
          );
        if (
          ["accepted", "declined"].includes(data.kind) &&
          previous?.kind === "completed"
        )
          throw new Error(
            "Completed Handover History Is Preserved; Record A New Handover For New Work",
          );
        return {
          ...row,
          events: [
            ...row.events,
            {
              ...data,
              publicId: row.publicId + "-A" + (row.events.length + 1),
              recordedAt: new Date().toISOString(),
              recordedBy: context.actorId,
            },
          ],
        };
      },
    );
  },
};
