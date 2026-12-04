"use client";
import {
  maternitySchema,
  maternityAccountSchema,
  type MaternityInput,
  type MaternityAccountInput,
  type MaternityView,
} from "@rikuj/care-contracts/maternity-view";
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
const records = createLocalRecordStore<MaternityView>({
  storageKey: "rikuj.local.maternal-child-context.v1",
  duty: "maternity_coordination",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    profiles.some(
      (p) =>
        p.id === context.actorId &&
        (p.facilities as readonly string[]).includes(context.facilityId) &&
        (p.capabilities as readonly string[]).includes(
          "maternity_coordination",
        ),
    ) &&
    Boolean(patientRepository.get(context, row.maternalPatientId)) &&
    row.events.every(
      (e) =>
        !e.childPatientId ||
        Boolean(patientRepository.get(context, e.childPatientId)),
    ),
  unavailable: "Maternal And Child Context Is Unavailable",
});
export const maternityStore = records.store;
export const maternityFor = (
  state: LocalRecordState<MaternityView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const maternityRepository = {
  record(input: MaternityInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "maternity_coordination");
    const data = maternitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "record", data },
      undefined,
      (state) => {
        const patient = patientRepository.get(context, data.maternalPatientId);
        if (!patient)
          throw new Error(
            "Maternal Patient Is Not Available In This Workspace",
          );
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-MCW-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          maternalName: patientDisplayName(patient),
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
          events: [],
        };
      },
    );
  },
  activity(
    id: string,
    input: MaternityAccountInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "maternity_coordination");
    const data = maternityAccountSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "account", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = maternityFor(state, context).find((r) => r.publicId === id);
        if (!row) throw new Error("Maternal And Child Context Is Unavailable");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error(
            "Maternal And Child History Changed; Reload Before Saving",
          );
        const prior = data.relatedActivityId
          ? row.events.find((e) => e.publicId === data.relatedActivityId)
          : undefined;
        if (data.relatedActivityId && !prior)
          throw new Error(
            "Earlier Account Does Not Belong To This Care Context",
          );
        const expected =
          data.kind === "handoff_receipt"
            ? "handoff"
            : data.kind === "reply"
              ? "query"
              : undefined;
        if (expected && (!prior || prior.kind !== expected))
          throw new Error("Link The Exact Handoff Or Information Request");
        if (
          data.kind === "child_association" &&
          prior &&
          prior.kind !== "child_association"
        )
          throw new Error(
            "A Revised Child Association Must Link Its Exact Earlier Association",
          );
        if (data.childPatientId === row.maternalPatientId)
          throw new Error("Maternal And Child Records Must Remain Separate");
        const child = data.childPatientId
          ? patientRepository.get(context, data.childPatientId)
          : undefined;
        if (data.childPatientId && !child)
          throw new Error("Child Patient Is Not Available In This Workspace");
        if (
          data.childAssociationId &&
          !row.events.some(
            (e) =>
              e.publicId === data.childAssociationId &&
              e.kind === "child_association",
          )
        )
          throw new Error("Select This Context's Exact Child Association");
        return {
          ...row,
          events: [
            ...row.events,
            {
              ...data,
              childNameAtCapture: child ? patientDisplayName(child) : undefined,
              childRevisionAtCapture: child?.revision,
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
