"use client";
import {
  hasLocalHospitalDuty,
  assertLocalHospitalDuty,
} from "../hospital/hospital-context";
import {
  emergencySchema,
  emergencyAccountSchema,
  type EmergencyInput,
  type EmergencyAccountInput,
  type EmergencyView,
} from "@rikuj/care-contracts/emergency-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import { inLocalScope, type LocalActionContext } from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
const allowed = (context: LocalActionContext) =>
  hasLocalHospitalDuty(context, "emergency_coordination");
const records = createLocalRecordStore<EmergencyView>({
  storageKey: "rikuj.local.emergency-coordination.v1",
  duty: "emergency_coordination",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    allowed(context) &&
    (!row.patientId || Boolean(patientRepository.get(context, row.patientId))),
  unavailable: "Emergency Work Is Unavailable",
});
export const emergencyStore = records.store;
export const emergencyFor = (
  state: LocalRecordState<EmergencyView>,
  context: LocalActionContext,
) => records.readable(state, context);
const check = (context: LocalActionContext) =>
  assertLocalHospitalDuty(context, "emergency_coordination");
export const emergencyRepository = {
  record(input: EmergencyInput, context: LocalActionContext, key: string) {
    check(context);
    const data = emergencySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "record", data },
      undefined,
      (state) => {
        const patient = data.patientId
          ? patientRepository.get(context, data.patientId)
          : undefined;
        if (data.patientId && !patient)
          throw new Error("Patient Not Found In This Workspace");
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-EMW-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          patientName: patient ? patientDisplayName(patient) : undefined,
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
          events: [],
        };
      },
    );
  },
  activity(
    id: string,
    input: EmergencyAccountInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    check(context);
    const data = emergencyAccountSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "account", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = emergencyFor(state, context).find((r) => r.publicId === id);
        if (!row) throw new Error("Emergency Work Is Unavailable");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error("Emergency History Changed; Reload Before Saving");
        const related = data.relatedActivityId
          ? row.events.find((e) => e.publicId === data.relatedActivityId)
          : undefined;
        if (data.relatedActivityId && !related)
          throw new Error(
            "Earlier Account Does Not Belong To This Work Context",
          );
        const expected =
          data.kind === "packet_receipt"
            ? "packet_sent"
            : data.kind === "handoff_receipt"
              ? "handoff"
              : undefined;
        if (expected && (!related || related.kind !== expected))
          throw new Error("Link The Exact Packet Or Pending Work Handoff");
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
