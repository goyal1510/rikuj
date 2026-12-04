"use client";
import {
  fulfilmentSchema,
  fulfilmentActivitySchema,
  type FulfilmentInput,
  type FulfilmentActivityInput,
  type FulfilmentView,
} from "@rikuj/care-contracts/fulfilment-view";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { supplyStore, supplyInScope } from "./supply-repository";
import { prescriptionStore } from "../clinical/prescription-repository";
import { patientRepository } from "../patients/local-repository";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
export function fulfilmentSupply(id: string, context: LocalActionContext) {
  const supply = supplyStore
    .read()
    .supplies.find((r) => r.publicId === id && supplyInScope(r, context));
  const prescription = prescriptionStore
    .read()
    .prescriptions.find(
      (r) => r.publicId === supply?.prescriptionId && inLocalScope(r, context),
    );
  const version = prescription?.versions.find(
    (v) => v.version === supply?.prescriptionVersion && v.issued,
  );
  if (
    !supply ||
    !version ||
    !version.data.items.some((i) => i.lineId === supply.lineId)
  )
    throw new Error(
      "Prepared Supply And Exact Issued Instruction Are Unavailable",
    );
  return { supply, stamp: JSON.stringify({ supply, version }) };
}
const records = createLocalRecordStore<FulfilmentView>({
  storageKey: "rikuj.local.fulfilment.v1",
  duty: "operations",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    Boolean(patientRepository.get(context, row.supplySnapshot.patientId)),
  unavailable: "Fulfilment Work Is Unavailable",
});
export const fulfilmentStore = records.store;
export const fulfilmentsFor = (
  state: LocalRecordState<FulfilmentView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const fulfilmentRepository = {
  record(input: FulfilmentInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = fulfilmentSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "record", data },
      undefined,
      (state) => {
        const source = fulfilmentSupply(data.supplyId, context);
        if (source.stamp !== data.expectedSupplyStamp)
          throw new Error("Supply Source Changed; Reload Before Saving");
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-PFL-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          patientName: patientDisplayName(
            patientRepository.get(context, source.supply.patientId) ?? {},
          ),
          supplySnapshot: structuredClone(source.supply),
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
          events: [],
        };
      },
    );
  },
  activity(
    id: string,
    input: FulfilmentActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = fulfilmentActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = fulfilmentsFor(state, context).find(
          (r) => r.publicId === id,
        );
        if (!row)
          throw new Error("Fulfilment Work Not Found In This Workspace");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error("Fulfilment History Changed; Reload Before Saving");
        const related = data.relatedActivityId
          ? row.events.find((e) => e.publicId === data.relatedActivityId)
          : undefined;
        if (data.relatedActivityId && !related)
          throw new Error("Linked Movement Does Not Belong To This Fulfilment");
        if (
          data.kind === "receipt" &&
          related &&
          !["dispatch", "handover"].includes(related.kind)
        )
          throw new Error(
            "Recipient Receipt Must Link To Dispatch Or Counter Handover",
          );
        if (
          data.kind === "return_receipt" &&
          related &&
          related.kind !== "return"
        )
          throw new Error("Returned Receipt Must Link To Its Return Movement");
        if (
          data.relatedActivityId &&
          !["receipt", "return_receipt", "exception"].includes(data.kind)
        )
          throw new Error("This Action Does Not Use A Linked Movement");
        if (data.correctionOf) {
          const prior = row.events.find(
            (e) => e.publicId === data.correctionOf,
          );
          if (
            !prior ||
            prior.kind !== data.kind ||
            prior.relatedActivityId !== data.relatedActivityId
          )
            throw new Error(
              "Correction Must Preserve The Same Action And Linked Movement",
            );
          if (row.events.some((e) => e.correctionOf === prior.publicId))
            throw new Error(
              "This Account Already Has A Correction; Use Its Latest Entry",
            );
        }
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
