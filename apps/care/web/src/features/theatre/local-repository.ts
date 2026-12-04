"use client";
import {
  hasLocalHospitalDuty,
  assertLocalHospitalDuty,
} from "../hospital/hospital-context";
import {
  theatreSchema,
  theatreAccountSchema,
  type TheatreInput,
  type TheatreAccountInput,
  type TheatreView,
  type TheatrePlanSelection,
  type TheatreWorkSelection,
} from "@rikuj/care-contracts/theatre-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { inLocalScope, type LocalActionContext } from "../local/action-context";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import { patientRepository } from "../patients/local-repository";
import {
  localPlanItemSelections,
  localClinicalWorkSelections,
} from "../clinical/source-selections";
const allowed = (context: LocalActionContext) =>
  hasLocalHospitalDuty(context, "theatre_coordination");
const check = (context: LocalActionContext) =>
  assertLocalHospitalDuty(context, "theatre_coordination");
export function theatrePlanOptions(
  patientId: string,
  context: LocalActionContext,
): TheatrePlanSelection[] {
  check(context);
  return localPlanItemSelections(patientId, context, "theatre_coordination");
}
export function theatreWorkOptions(
  patientId: string,
  context: LocalActionContext,
): TheatreWorkSelection[] {
  check(context);
  return localClinicalWorkSelections(
    patientId,
    context,
    "theatre_coordination",
  );
}
const records = createLocalRecordStore<TheatreView>({
  storageKey: "rikuj.local.theatre-coordination.v1",
  duty: "theatre_coordination",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    allowed(context) &&
    Boolean(patientRepository.get(context, row.patientId)),
  unavailable: "Theatre Work Is Unavailable",
});
export const theatreStore = records.store;
export const theatreFor = (
  state: LocalRecordState<TheatreView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const theatreRepository = {
  record(input: TheatreInput, context: LocalActionContext, key: string) {
    check(context);
    const data = theatreSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "record", data },
      undefined,
      (state) => {
        const patient = patientRepository.get(context, data.patientId);
        if (!patient) throw new Error("Patient Not Found In This Workspace");
        const selection = data.planItemKey
          ? theatrePlanOptions(data.patientId, context).find(
              (p) => p.key === data.planItemKey,
            )
          : undefined;
        if (data.planItemKey && !selection)
          throw new Error(
            "Planned Item Does Not Belong To This Patient And Workspace",
          );
        return {
          ...data,
          publicId: `SVR-OTW-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          patientName: patientDisplayName(patient),
          planSnapshot: selection ? structuredClone(selection) : undefined,
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
          events: [],
        };
      },
    );
  },
  activity(
    id: string,
    input: TheatreAccountInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    check(context);
    const data = theatreAccountSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "account", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = theatreFor(state, context).find((r) => r.publicId === id);
        if (!row) throw new Error("Theatre Work Is Unavailable");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error("Theatre History Changed; Reload Before Saving");
        const related = data.relatedActivityId
          ? row.events.find((e) => e.publicId === data.relatedActivityId)
          : undefined;
        if (data.relatedActivityId && !related)
          throw new Error(
            "Earlier Account Does Not Belong To This Theatre Context",
          );
        const expected =
          data.kind === "recovery_receipt"
            ? "recovery_handoff"
            : data.kind === "reply"
              ? "query"
              : undefined;
        if (expected && (!related || related.kind !== expected))
          throw new Error("Link The Exact Recovery Handoff Or Question");
        const work = data.workKey
          ? theatreWorkOptions(row.patientId, context).find(
              (w) => w.key === data.workKey,
            )
          : undefined;
        if (data.workKey && !work)
          throw new Error(
            "Clinical Work Version Does Not Belong To This Patient And Workspace",
          );
        return {
          ...row,
          events: [
            ...row.events,
            {
              ...data,
              workSnapshot: work ? structuredClone(work) : undefined,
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
