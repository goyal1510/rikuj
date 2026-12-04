"use client";
import {
  bloodRequestSchema,
  bloodActivitySchema,
  bloodRelatedKinds,
  type BloodRequestInput,
  type BloodActivityInput,
  type BloodRequestView,
} from "@rikuj/care-contracts/blood-service-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { profiles } from "../../config/workspace";
import { patientRepository } from "../patients/local-repository";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import { initialRecords } from "./fixtures";
const records = createLocalRecordStore<BloodRequestView>({
  initialRecords,
  storageKey: "rikuj.local.blood-service.v1",
  duty: "blood_coordination",
  unavailable: "Record Is Unavailable",
  canRead: (r, c) =>
    inLocalScope(r, c) &&
    profiles.some(
      (p) =>
        p.id === c.actorId &&
        (p.facilities as readonly string[]).includes(c.facilityId) &&
        (p.capabilities as readonly string[]).includes("blood_coordination"),
    ) &&
    Boolean(patientRepository.get(c, r.patientId)),
});
export const bloodRequestStore = records.store;
export const bloodRequestFor = (
  s: LocalRecordState<BloodRequestView>,
  c: LocalActionContext,
) => records.readable(s, c);
export const bloodRequestRepository = {
  record(input: BloodRequestInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "blood_coordination");
    const data = bloodRequestSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "record", data },
      undefined,
      (state) => {
        const patient = patientRepository.get(context, data.patientId);
        if (!patient) throw new Error("Patient Not Found In This Workspace");
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-BCR-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          patientName: patientDisplayName(patient),
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
          events: [],
        };
      },
    );
  },
  activity(
    id: string,
    input: BloodActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "blood_coordination");
    const data = bloodActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = bloodRequestFor(state, context).find(
          (r) => r.publicId === id,
        );
        if (!row) throw new Error("Record Is Unavailable");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error("History Changed; Reload Before Saving");
        const previous = data.relatedActivityId
          ? row.events.find((e) => e.publicId === data.relatedActivityId)
          : undefined;
        if (data.relatedActivityId && !previous)
          throw new Error("Earlier Account Does Not Belong To This Record");
        const allowed = bloodRelatedKinds[data.kind];
        if (allowed && (!previous || !allowed.includes(previous.kind)))
          throw new Error("Select The Correct Earlier Account For This Action");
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
