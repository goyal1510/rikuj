"use client";
import {
  wasteHandoverSchema,
  wasteActivitySchema,
  latestWasteReceipt,
  latestWasteHandover,
  type WasteHandoverInput,
  type WasteActivityInput,
  type WasteHandoverView,
} from "@rikuj/care-contracts/waste-view";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
type State = LocalRecordState<WasteHandoverView>;
const records = createLocalRecordStore<WasteHandoverView>({
  storageKey: "rikuj.local.waste-handovers.v1",
  duty: "operations",
  canRead: inLocalScope,
  unavailable: "Waste Handover Is Unavailable",
});
export const wasteStore = records.store;
export const wasteFor = (state: State, context: LocalActionContext) =>
  records.readable(state, context);
export const wasteRepository = {
  record(input: WasteHandoverInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = wasteHandoverSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "handover", data },
      undefined,
      (state) => ({
        ...data,
        publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-WST-${String(state.next).padStart(8, "0")}`,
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
    input: WasteActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = wasteActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = wasteFor(state, context).find((row) => row.publicId === id);
        if (!row) throw new Error("Waste Handover Not Found In This Workspace");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error(
            "Waste Work Changed; Reload Before Recording Activity",
          );
        const previous = latestWasteReceipt(row);
        if (data.kind === "destination_receipt" && previous)
          throw new Error(
            "Destination Receipt Already Recorded; Use A Receipt Update",
          );
        if (
          data.kind === "receipt_update" &&
          (!previous || previous.publicId !== data.previousEventId)
        )
          throw new Error("Select The Latest Destination Receipt Observation");
        const handover = latestWasteHandover(row);
        if (
          data.kind === "handover_update" &&
          data.previousEventId !==
            (handover === row ? "original" : handover.publicId)
        )
          throw new Error("Select The Latest Handover Quantity Basis");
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
