"use client";
import {
  dietarySchema,
  dietaryActivitySchema,
  dietaryInstructionSources,
  type DietaryInput,
  type DietaryActivityInput,
  type DietaryView,
} from "@rikuj/care-contracts/dietary-view";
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
import { hospitalStore } from "../hospital/local-repository";
const records = createLocalRecordStore<DietaryView>({
  storageKey: "rikuj.local.dietary.v1",
  duty: "operations",
  canRead: inLocalScope,
  unavailable: "Dietary Request Is Unavailable",
});
export const dietaryStore = records.store;
export const dietaryFor = (
  state: LocalRecordState<DietaryView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const dietaryRepository = {
  record(input: DietaryInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = dietarySchema.parse(input);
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
        if (
          data.stayId &&
          !hospitalStore
            .read()
            .cases.some(
              (row) =>
                row.publicId === data.stayId &&
                row.patientId === data.patientId &&
                inLocalScope(row, context),
            )
        )
          throw new Error("Stay Does Not Match This Patient And Workspace");
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-DTR-${String(state.next).padStart(8, "0")}`,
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
    input: DietaryActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = dietaryActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = dietaryFor(state, context).find(
          (row) => row.publicId === id,
        );
        if (!row)
          throw new Error("Dietary Request Not Found In This Workspace");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error(
            "Dietary Request Changed; Reload Before Recording Activity",
          );
        if (!dietaryInstructionSources(row).includes(data.instructionBasis))
          throw new Error("Instruction Basis Does Not Belong To This Request");
        const related = data.relatedActivityId
          ? row.events.find(
              (event) => event.publicId === data.relatedActivityId,
            )
          : undefined;
        if (data.relatedActivityId && !related)
          throw new Error("Related Activity Does Not Belong To This Request");
        if (
          data.kind === "ward_receipt" &&
          related &&
          related.kind !== "dispatch"
        )
          throw new Error("Ward Receipt Must Reference A Dispatch Account");
        if (
          data.kind === "change_acknowledgement" &&
          (!related ||
            !["instruction_change", "cancellation"].includes(related.kind))
        )
          throw new Error(
            "Select The Changed Instruction Or Cancellation Being Acknowledged",
          );
        if (
          data.kind === "change_acknowledgement" &&
          related?.kind === "instruction_change" &&
          data.instructionBasis !== related.publicId
        )
          throw new Error(
            "Acknowledgement Must Name The Same Instruction Basis",
          );
        if (
          data.kind === "change_acknowledgement" &&
          related?.kind === "cancellation" &&
          data.instructionBasis !== related.instructionBasis
        )
          throw new Error(
            "Acknowledgement Must Name The Cancelled Instruction Basis",
          );
        return {
          ...row,
          events: [
            ...row.events,
            {
              ...data,
              publicId: row.publicId + "-A" + (row.events.length + 1),
              knownInstructionIds: dietaryInstructionSources(row),
              recordedAt: new Date().toISOString(),
              recordedBy: context.actorId,
            },
          ],
        };
      },
    );
  },
};
