"use client";
import {
  transportSchema,
  transportActivitySchema,
  type TransportInput,
  type TransportActivityInput,
  type TransportView,
} from "@rikuj/care-contracts/transport-view";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { referralStore } from "./referral-repository";
const records = createLocalRecordStore<TransportView>({
  storageKey: "rikuj.local.transport.v1",
  duty: "operations",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    (!row.patientId || Boolean(patientRepository.get(context, row.patientId))),
  unavailable: "Transport Request Is Unavailable",
});
export const transportStore = records.store;
export const transportFor = (
  state: LocalRecordState<TransportView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const transportRepository = {
  record(input: TransportInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = transportSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "request", data },
      undefined,
      (state) => {
        const patient = data.patientId
          ? patientRepository.get(context, data.patientId)
          : undefined;
        if (data.patientId && !patient)
          throw new Error("Patient Not Found In This Workspace");
        const referral = data.referralId
          ? referralStore
              .read()
              .rows.find(
                (row) =>
                  row.publicId === data.referralId &&
                  row.patientId === data.patientId &&
                  inLocalScope(row, context),
              )
          : undefined;
        if (data.referralId && !referral)
          throw new Error("Referral Does Not Match This Patient And Workspace");
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-TRP-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          patientName: patient?.recordedName,
          ...(referral
            ? {
                referralSnapshot: {
                  kind: referral.kind,
                  requestedService: referral.requestedService,
                  destinationContext: referral.destinationContext,
                  knownEventIds: referral.events.map((event) => event.publicId),
                },
              }
            : {}),
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
          events: [],
        };
      },
    );
  },
  activity(
    id: string,
    input: TransportActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = transportActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = transportFor(state, context).find(
          (row) => row.publicId === id,
        );
        if (!row)
          throw new Error("Transport Request Not Found In This Workspace");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          expectedEvents !== row.events.length
        )
          throw new Error(
            "Transport Request Changed; Reload Before Recording Activity",
          );
        if (
          data.relatedActivityId &&
          !row.events.some((event) => event.publicId === data.relatedActivityId)
        )
          throw new Error("Related Account Does Not Belong To This Journey");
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
