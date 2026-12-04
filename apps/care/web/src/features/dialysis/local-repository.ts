"use client";
import {
  dialysisSchema,
  dialysisAccountSchema,
  type DialysisInput,
  type DialysisAccountInput,
  type DialysisView,
} from "@rikuj/care-contracts/dialysis-view";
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
import {
  localPlanItemSelections,
  localClinicalWorkSelections,
} from "../clinical/source-selections";
export const dialysisPlanOptions = (
  patientId: string,
  context: LocalActionContext,
) => localPlanItemSelections(patientId, context, "dialysis_coordination");
export const dialysisWorkOptions = (
  patientId: string,
  context: LocalActionContext,
) => localClinicalWorkSelections(patientId, context, "dialysis_coordination");
const records = createLocalRecordStore<DialysisView>({
  storageKey: "rikuj.local.dialysis-sessions.v1",
  duty: "dialysis_coordination",
  canRead: (r, c) =>
    inLocalScope(r, c) &&
    profiles.some(
      (p) =>
        p.id === c.actorId &&
        (p.facilities as readonly string[]).includes(c.facilityId) &&
        (p.capabilities as readonly string[]).includes("dialysis_coordination"),
    ) &&
    Boolean(patientRepository.get(c, r.patientId)),
  unavailable: "Session Coordination Is Unavailable",
});
export const dialysisStore = records.store;
export const dialysisFor = (
  state: LocalRecordState<DialysisView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const dialysisRepository = {
  record(input: DialysisInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "dialysis_coordination");
    const data = dialysisSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "record", data },
      undefined,
      (state) => {
        const patient = patientRepository.get(context, data.patientId);
        if (!patient) throw new Error("Patient Not Found In This Workspace");
        const plan = data.planItemKey
          ? dialysisPlanOptions(data.patientId, context).find(
              (p) => p.key === data.planItemKey,
            )
          : undefined;
        if (data.planItemKey && !plan)
          throw new Error(
            "Plan Item Does Not Belong To This Patient And Workspace",
          );
        return {
          ...data,
          planSnapshot: plan ? structuredClone(plan) : undefined,
          patientName: patientDisplayName(patient),
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-DSW-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
          events: [],
        };
      },
    );
  },
  activity(
    id: string,
    input: DialysisAccountInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "dialysis_coordination");
    const data = dialysisAccountSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "account", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = dialysisFor(state, context).find((r) => r.publicId === id);
        if (!row) throw new Error("Session Coordination Is Unavailable");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error("Session History Changed; Reload Before Saving");
        const related = data.relatedActivityId
          ? row.events.find((e) => e.publicId === data.relatedActivityId)
          : undefined;
        if (data.relatedActivityId && !related)
          throw new Error("Earlier Account Does Not Belong To This Session");
        const expected =
          data.kind === "resume"
            ? "interruption"
            : data.kind === "receipt"
              ? "handoff"
              : undefined;
        if (expected && (!related || related.kind !== expected))
          throw new Error("Link The Exact Interruption Or Follow-Up Handoff");
        if (
          data.kind === "session_end" &&
          related &&
          related.kind !== "interruption"
        )
          throw new Error(
            "An End Account May Link Its Exact Outstanding Interruption",
          );
        const work = data.workKey
          ? dialysisWorkOptions(row.patientId, context).find(
              (w) => w.key === data.workKey,
            )
          : undefined;
        if (data.workKey && !work)
          throw new Error(
            "Work Version Does Not Belong To This Patient And Workspace",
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
