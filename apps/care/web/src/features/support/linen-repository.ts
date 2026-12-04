"use client";
import {
  linenMovementSchema,
  linenActivitySchema,
  latestLinenReceipts,
  type LinenMovementInput,
  type LinenActivityInput,
  type LinenMovementView,
} from "@rikuj/care-contracts/linen-view";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
type State = LocalRecordState<LinenMovementView>;
const records = createLocalRecordStore<LinenMovementView>({
  storageKey: "rikuj.local.linen-movements.v1",
  duty: "operations",
  canRead: inLocalScope,
  unavailable: "Linen Movement Is Unavailable",
});
export const linenStore = records.store;
export const linenFor = (state: State, context: LocalActionContext) =>
  records.readable(state, context);
export const linenRepository = {
  record(input: LinenMovementInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = linenMovementSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "dispatch", data },
      undefined,
      (state) => ({
        ...data,
        publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-LNM-${String(state.next).padStart(8, "0")}`,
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
    input: LinenActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = linenActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = linenFor(state, context).find((row) => row.publicId === id);
        if (!row) throw new Error("Linen Movement Not Found In This Workspace");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error(
            "Linen Work Changed; Reload Before Recording Activity",
          );
        const previous = latestLinenReceipts(row).find(
          (event) => event.portionReference === data.portionReference,
        );
        if (data.kind === "receipt" && previous)
          throw new Error(
            "Receipt Portion Already Recorded; Use A Receipt Correction",
          );
        if (
          data.kind === "receipt_correction" &&
          (!previous || previous.publicId !== data.previousEventId)
        )
          throw new Error(
            "Select The Latest Observation For This Receipt Portion",
          );
        const dispatch = [...row.events]
          .reverse()
          .find((event) => event.kind === "dispatch_correction");
        if (
          data.kind === "dispatch_correction" &&
          data.previousEventId !== (dispatch?.publicId ?? "original")
        )
          throw new Error("Select The Latest Dispatch Quantity Basis");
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
