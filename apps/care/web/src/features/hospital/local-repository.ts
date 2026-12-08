"use client";
import type {
  HospitalCaseView,
  BedView,
} from "@rikuj/care-contracts/hospital-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
type State = { version: 1; cases: HospitalCaseView[]; beds: BedView[] };
const initial: State = {
  version: 1,
  cases: [
    {
      publicId: "SVR-STY-00000001",
      organizationId: "savera",
      facilityId: "hospital",
      patientId: "SVR-PAT-00000029",
      recommendation: {
        source: "Admission Recommendation Supplied With Referral",
        recordedAt: "2026-12-01T04:00:00Z",
      },
      bedAllocations: [],
      movements: [],
      nursingReceipts: [],
      summaries: [],
    },
  ],
  beds: [
    {
      id: "GW-01",
      facilityId: "hospital",
      ward: "General Ward",
      label: "Bed 01",
      readiness: "ready",
      events: [],
    },
    {
      id: "GW-02",
      facilityId: "hospital",
      ward: "General Ward",
      label: "Bed 02",
      readiness: "ready",
      events: [],
    },
  ],
};
export const hospitalStore = createBrowserStore<State>(
  "rikuj.local.hospital.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.cases) &&
      Array.isArray(state.beds)
      ? state
      : initial;
  },
);
function get(id: string, context: LocalActionContext) {
  const state = hospitalStore.read();
  const record = state.cases.find(
    (item) => item.publicId === id && inLocalScope(item, context),
  );
  if (!record || !patientRepository.get(context, record.patientId))
    throw new Error("Hospital Record Not Found In This Workspace");
  return { state, record };
}
export { get as getLocalHospitalCase };
function save(state: State, record: HospitalCaseView) {
  hospitalStore.write({
    ...state,
    cases: state.cases.map((item) =>
      item.publicId === record.publicId ? record : item,
    ),
  });
  return record;
}
const now = () => new Date().toISOString();
export function currentBed(record: HospitalCaseView) {
  return record.movements
    .slice()
    .reverse()
    .find((item) => !item.toAt);
}
export function occupiedBy(bedId: string, cases: HospitalCaseView[]) {
  return cases.find(
    (item) =>
      item.admission && !item.departure && currentBed(item)?.bedId === bedId,
  );
}
export const hospitalRepository = {
  admit(id: string, context: LocalActionContext) {
    assertLocalDuty(context, "hospital");
    const { state, record } = get(id, context);
    if (record.admission) return record;
    return save(state, {
      ...record,
      admission: { at: now(), actorId: context.actorId },
    });
  },
  allocate(id: string, bedId: string, context: LocalActionContext) {
    assertLocalDuty(context, "hospital");
    const { state, record } = get(id, context);
    if (!record.admission || record.departure)
      throw new Error("An Active Admission Is Required");
    const bed = state.beds.find(
      (item) => item.id === bedId && item.facilityId === context.facilityId,
    );
    if (record.bedAllocations.at(-1)?.bedId === bedId) return record;
    if (
      !bed ||
      bed.readiness !== "ready" ||
      occupiedBy(bedId, state.cases) ||
      state.cases.some(
        (item) =>
          item.publicId !== id &&
          !item.departure &&
          item.bedAllocations.at(-1)?.bedId === bedId,
      )
    )
      throw new Error("This Bed Is Not Available");
    return save(state, {
      ...record,
      bedAllocations: [
        ...record.bedAllocations,
        { bedId, at: now(), actorId: context.actorId },
      ],
    });
  },
  arriveBed(id: string, context: LocalActionContext) {
    assertLocalDuty(context, "hospital");
    const { state, record } = get(id, context);
    const allocation = record.bedAllocations.at(-1);
    if (!allocation || record.departure)
      throw new Error("Allocate An Available Bed First");
    if (currentBed(record)?.bedId === allocation.bedId) return record;
    const bed = state.beds.find(
      (item) =>
        item.id === allocation.bedId && item.facilityId === context.facilityId,
    );
    if (!bed || bed.readiness !== "ready" || occupiedBy(bed.id, state.cases))
      throw new Error("Allocated Bed Is No Longer Available");
    const at = now();
    const previous = currentBed(record);
    const beds = state.beds.map((item) =>
      item.id === previous?.bedId
        ? {
            ...item,
            readiness: "cleaning_needed" as const,
            events: [
              ...item.events,
              { kind: "vacated", at, actorId: context.actorId },
            ],
          }
        : item,
    );
    return save(
      { ...state, beds },
      {
        ...record,
        movements: [
          ...record.movements.map((item) =>
            !item.toAt ? { ...item, toAt: at } : item,
          ),
          { bedId: bed.id, fromAt: at, actorId: context.actorId },
        ],
      },
    );
  },
  receiveNursing(id: string, context: LocalActionContext) {
    assertLocalDuty(context, "hospital_nursing");
    const { state, record } = get(id, context);
    const bed = currentBed(record);
    if (!bed || record.departure)
      throw new Error("Current Bed Occupancy Is Required");
    if (
      record.nursingReceipts.some(
        (item) => item.bedId === bed.bedId && item.at >= bed.fromAt,
      )
    )
      return record;
    return save(state, {
      ...record,
      nursingReceipts: [
        ...record.nursingReceipts,
        { at: now(), actorId: context.actorId, bedId: bed.bedId },
      ],
    });
  },
  decideDischarge(id: string, context: LocalActionContext) {
    assertLocalDuty(context, "hospital_clinical");
    const { state, record } = get(id, context);
    if (!record.admission || record.departure)
      throw new Error("An Active Stay Is Required");
    if (record.decision) return record;
    return save(state, {
      ...record,
      decision: { at: now(), actorId: context.actorId },
    });
  },
  saveSummary(
    id: string,
    bodyText: string,
    expectedVersion: number,
    context: LocalActionContext,
  ) {
    assertLocalDuty(context, "hospital_clinical");
    const { state, record } = get(id, context);
    if (!bodyText.trim()) throw new Error("Enter A Summary");
    if (!record.decision)
      throw new Error("Record The Discharge Decision First");
    if (record.departure)
      throw new Error(
        "Departure Has Been Recorded. Later Information Needs A Separate Clinical Entry.",
      );
    const latest = record.summaries.at(-1);
    if ((latest?.version ?? 0) !== expectedVersion)
      throw new Error("Summary Changed. Reload Before Saving.");
    return save(state, {
      ...record,
      summaries: [
        ...record.summaries,
        {
          version: expectedVersion + 1,
          bodyText,
          at: now(),
          authorId: context.actorId,
        },
      ],
    });
  },
  signSummary(id: string, version: number, context: LocalActionContext) {
    assertLocalDuty(context, "hospital_clinical");
    const { state, record } = get(id, context);
    const latest = record.summaries.at(-1);
    if (!latest || latest.version !== version)
      throw new Error("Review The Latest Saved Summary");
    if (latest.signedAt) return record;
    if (latest.authorId !== context.actorId)
      throw new Error("Only The Author Can Sign This Local Summary");
    return save(state, {
      ...record,
      summaries: record.summaries.map((item) =>
        item.version === version ? { ...item, signedAt: now() } : item,
      ),
    });
  },
  depart(id: string, context: LocalActionContext) {
    assertLocalDuty(context, "hospital");
    const { state, record } = get(id, context);
    if (record.departure) return record;
    if (!record.admission) throw new Error("An Admission Is Required");
    const at = now();
    const bed = currentBed(record);
    const beds = state.beds.map((item) =>
      item.id === bed?.bedId
        ? {
            ...item,
            readiness: "cleaning_needed" as const,
            events: [
              ...item.events,
              { kind: "vacated", at, actorId: context.actorId },
            ],
          }
        : item,
    );
    return save(
      { ...state, beds },
      {
        ...record,
        departure: { at, actorId: context.actorId },
        movements: record.movements.map((item) =>
          !item.toAt ? { ...item, toAt: at } : item,
        ),
      },
    );
  },
  bedReady(
    bedId: string,
    step: "cleaned" | "ready",
    context: LocalActionContext,
  ) {
    assertLocalDuty(context, "hospital");
    const state = hospitalStore.read();
    const bed = state.beds.find(
      (item) => item.id === bedId && item.facilityId === context.facilityId,
    );
    if (!bed || occupiedBy(bedId, state.cases))
      throw new Error("Bed Is Still Occupied Or Unavailable");
    if (step === "cleaned" && bed.readiness !== "cleaning_needed")
      throw new Error("No Cleaning Work Is Pending");
    if (step === "ready" && bed.readiness !== "check_needed")
      throw new Error("Record Cleaning Before Readiness Check");
    hospitalStore.write({
      ...state,
      beds: state.beds.map((item) =>
        item.id === bedId
          ? {
              ...item,
              readiness: step === "cleaned" ? "check_needed" : "ready",
              events: [
                ...item.events,
                { kind: step, at: now(), actorId: context.actorId },
              ],
            }
          : item,
      ),
    });
  },
};
