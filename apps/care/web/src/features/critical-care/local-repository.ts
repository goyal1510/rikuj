"use client";
import {
  criticalCareSchema,
  criticalCareAccountSchema,
  type CriticalCareInput,
  type CriticalCareAccountInput,
  type CriticalCareView,
  type CriticalStaySnapshot,
} from "@rikuj/care-contracts/critical-care-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import {
  assertLocalHospitalDuty,
  hasLocalHospitalDuty,
} from "../hospital/hospital-context";
import { hospitalStore, currentBed } from "../hospital/local-repository";
import { patientRepository } from "../patients/local-repository";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import { inLocalScope, type LocalActionContext } from "../local/action-context";
export function criticalStaySnapshot(
  id: string,
  context: LocalActionContext,
): CriticalStaySnapshot {
  assertLocalHospitalDuty(context, "critical_care_coordination");
  const state = hospitalStore.read(),
    stay = state.cases.find(
      (s) => s.publicId === id && inLocalScope(s, context),
    );
  if (!stay || !patientRepository.get(context, stay.patientId))
    throw new Error("Stay Not Found In This Workspace");
  const movement = stay.departure ? undefined : currentBed(stay),
    bed = state.beds.find(
      (b) => b.id === movement?.bedId && b.facilityId === context.facilityId,
    );
  return {
    stayId: stay.publicId,
    patientId: stay.patientId,
    recommendationText: stay.recommendation.source,
    recommendedAt: stay.recommendation.recordedAt,
    admissionAt: stay.admission?.at,
    departureAt: stay.departure?.at,
    currentLocation: movement
      ? {
          bedId: movement.bedId,
          label: bed?.label ?? movement.bedId,
          ward: bed?.ward ?? "Source Ward Not Established",
          fromAt: movement.fromAt,
        }
      : undefined,
  };
}
export const sameCriticalStaySnapshot = (
  a: CriticalStaySnapshot,
  b: CriticalStaySnapshot,
) => JSON.stringify(a) === JSON.stringify(b);
const records = createLocalRecordStore<CriticalCareView>({
  storageKey: "rikuj.local.critical-care-context.v1",
  duty: "critical_care_coordination",
  canRead: (r, c) =>
    inLocalScope(r, c) &&
    hasLocalHospitalDuty(c, "critical_care_coordination") &&
    Boolean(patientRepository.get(c, r.patientId)),
  unavailable: "Critical Care Context Is Unavailable",
});
export const criticalCareStore = records.store;
export const criticalCareFor = (
  state: LocalRecordState<CriticalCareView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const criticalCareRepository = {
  record(input: CriticalCareInput, context: LocalActionContext, key: string) {
    assertLocalHospitalDuty(context, "critical_care_coordination");
    const data = criticalCareSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "record", data },
      undefined,
      (state) => {
        const basis = criticalStaySnapshot(data.stayId, context);
        if (!data.stayBasis || !sameCriticalStaySnapshot(basis, data.stayBasis))
          throw new Error("Stay Context Changed; Select A Fresh Source Basis");
        const patient = patientRepository.get(context, basis.patientId)!;
        return {
          ...data,
          stayBasis: structuredClone(basis),
          patientId: patient.publicId,
          patientName: patientDisplayName(patient),
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          publicId: `SVR-CCW-${String(state.next).padStart(8, "0")}`,
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
          events: [],
        };
      },
    );
  },
  activity(
    id: string,
    input: CriticalCareAccountInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalHospitalDuty(context, "critical_care_coordination");
    const data = criticalCareAccountSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "account", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = criticalCareFor(state, context).find(
          (r) => r.publicId === id,
        );
        if (!row) throw new Error("Critical Care Context Is Unavailable");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error("Care Context History Changed; Reload Before Saving");
        const prior = data.relatedActivityId
          ? row.events.find((e) => e.publicId === data.relatedActivityId)
          : undefined;
        if (data.relatedActivityId && !prior)
          throw new Error(
            "Earlier Account Does Not Belong To This Care Context",
          );
        const expected =
          data.kind === "task_acceptance"
            ? "task_handoff"
            : data.kind === "transfer_acceptance"
              ? "transfer_request"
              : data.kind === "arrival"
                ? "departure"
                : undefined;
        if (data.kind === "task_acceptance" && !prior)
          throw new Error("Link The Exact Pending Work Handoff");
        if (prior && expected && prior.kind !== expected)
          throw new Error("Link The Exact Task, Transfer Request Or Departure");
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
