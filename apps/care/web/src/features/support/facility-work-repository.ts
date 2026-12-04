"use client";
import {
  facilityWorkSchema,
  facilityWorkActivitySchema,
  type FacilityWorkInput,
  type FacilityWorkActivityInput,
  type FacilityWorkView,
} from "@rikuj/care-contracts/facility-work-view";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
type State = LocalRecordState<FacilityWorkView>;
const records = createLocalRecordStore<FacilityWorkView>({
  storageKey: "rikuj.local.facility-work.v1",
  duty: "operations",
  canRead: inLocalScope,
  unavailable: "Facilities Work Is Unavailable",
});
export const facilityWorkStore = records.store;
export const facilityWorkFor = (state: State, context: LocalActionContext) =>
  records.readable(state, context);
export const facilityWorkRepository = {
  record(input: FacilityWorkInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = facilityWorkSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "request", data },
      undefined,
      (state) => ({
        ...data,
        publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-FWK-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
        events: [],
      }),
    );
  },
  activity(
    id: string,
    input: FacilityWorkActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = facilityWorkActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = facilityWorkFor(state, context).find(
          (row) => row.publicId === id,
        );
        if (!row)
          throw new Error("Facilities Work Not Found In This Workspace");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          expectedEvents !== row.events.length
        )
          throw new Error("Work Changed; Reload Before Recording Activity");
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
