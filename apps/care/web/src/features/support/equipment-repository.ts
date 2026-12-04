"use client";
import {
  equipmentSchema,
  equipmentActivitySchema,
  type EquipmentInput,
  type EquipmentActivityInput,
  type EquipmentView,
} from "@rikuj/care-contracts/equipment-view";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { directoryRepository } from "../directories/local-repository";
type State = LocalRecordState<EquipmentView>;
const records = createLocalRecordStore<EquipmentView>({
  storageKey: "rikuj.local.equipment.v1",
  duty: "operations",
  canRead: inLocalScope,
  unavailable: "Equipment Is Unavailable",
});
export const equipmentStore = records.store;
export const equipmentFor = (state: State, context: LocalActionContext) =>
  records.readable(state, context);
export const equipmentRepository = {
  record(input: EquipmentInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = equipmentSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "unit", data },
      undefined,
      (state) => {
        const product = data.productId
          ? directoryRepository.get("products", data.productId, context)
          : undefined;
        if (
          data.productId &&
          (!product || product.revision !== data.productRevision)
        )
          throw new Error(
            "Product Record Changed Or Is Unavailable; Reload Before Saving",
          );
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-EQU-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          productName: product?.name,
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
          events: [],
        };
      },
    );
  },
  activity(
    id: string,
    input: EquipmentActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = equipmentActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = equipmentFor(state, context).find(
          (row) => row.publicId === id,
        );
        if (!row) throw new Error("Equipment Not Found In This Workspace");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          expectedEvents !== row.events.length
        )
          throw new Error(
            "Equipment Changed; Reload Before Recording Activity",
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
