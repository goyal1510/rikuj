"use client";
import {
  homeRequestSchema,
  homeRequestActivitySchema,
  type HomeRequestInput,
  type HomeRequestActivityInput,
  type HomeRequestView,
} from "@rikuj/care-contracts/home-request-view";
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
const records = createLocalRecordStore<HomeRequestView>({
  storageKey: "rikuj.local.home-requests.v1",
  duty: "operations",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    (!row.patientId || Boolean(patientRepository.get(context, row.patientId))),
  unavailable: "Home-Service Request Is Unavailable",
});
export const homeRequestStore = records.store;
export const homeRequestsFor = (
  state: LocalRecordState<HomeRequestView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const homeRequestRepository = {
  record(input: HomeRequestInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = homeRequestSchema.parse(input);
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
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-HCR-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          patientName: patient?.recordedName,
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
          events: [],
        };
      },
    );
  },
  activity(
    id: string,
    input: HomeRequestActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = homeRequestActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = homeRequestsFor(state, context).find(
          (row) => row.publicId === id,
        );
        if (!row)
          throw new Error("Home-Service Request Not Found In This Workspace");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          expectedEvents !== row.events.length
        )
          throw new Error("Home-Service Request Changed; Reload Before Saving");
        if (
          data.relatedActivityId &&
          !row.events.some((event) => event.publicId === data.relatedActivityId)
        )
          throw new Error("Related Account Does Not Belong To This Request");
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
