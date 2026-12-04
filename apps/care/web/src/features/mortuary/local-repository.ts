"use client";
import {
  mortuarySchema,
  mortuaryActivitySchema,
  mortuaryRelatedKinds,
  type MortuaryInput,
  type MortuaryActivityInput,
  type MortuaryView,
} from "@rikuj/care-contracts/mortuary-view";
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
const records = createLocalRecordStore<MortuaryView>({
  initialRecords,
  storageKey: "rikuj.local.mortuary.v1",
  duty: "mortuary_coordination",
  unavailable: "Record Is Unavailable",
  canRead: (r, c) =>
    inLocalScope(r, c) &&
    profiles.some(
      (p) =>
        p.id === c.actorId &&
        (p.facilities as readonly string[]).includes(c.facilityId) &&
        (p.capabilities as readonly string[]).includes("mortuary_coordination"),
    ) &&
    Boolean(patientRepository.get(c, r.patientId)),
});
export const mortuaryStore = records.store;
export const mortuaryFor = (
  s: LocalRecordState<MortuaryView>,
  c: LocalActionContext,
) => records.readable(s, c);
export const mortuaryRepository = {
  record(input: MortuaryInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "mortuary_coordination");
    const data = mortuarySchema.parse(input);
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
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-MOR-${String(state.next).padStart(8, "0")}`,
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
    input: MortuaryActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "mortuary_coordination");
    const data = mortuaryActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = mortuaryFor(state, context).find((r) => r.publicId === id);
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
        const allowed = mortuaryRelatedKinds[data.kind];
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
