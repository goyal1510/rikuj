"use client";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { hospitalStore } from "../hospital/local-repository";
export type MedicationRecord = {
  caseId: string;
  organizationId: string;
  facilityId: string;
  orderText: string;
  orderedAt: string;
  orderedBy: string;
  supply?: { at: string; recordedBy: string };
  administration?: { at: string; actorId: string };
};
const initial: { version: 1; records: MedicationRecord[] } = {
  version: 1,
  records: [],
};
export const pharmacyStore = createBrowserStore(
  "rikuj.local.pharmacy.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 && Array.isArray(state.records)
      ? state
      : initial;
  },
);
export const medicationRepository = {
  order(caseId: string, orderText: string, context: LocalActionContext) {
    assertLocalDuty(context, "hospital_clinical");
    if (
      !hospitalStore
        .read()
        .cases.some(
          (item) =>
            item.publicId === caseId &&
            inLocalScope(item, context) &&
            item.admission &&
            !item.departure,
        )
    )
      throw new Error("Active Hospital Stay Not Found");
    if (!orderText.trim()) throw new Error("Enter The Supplied Order Text");
    const state = pharmacyStore.read();
    if (
      state.records.some(
        (item) => item.caseId === caseId && inLocalScope(item, context),
      )
    )
      return;
    pharmacyStore.write({
      ...state,
      records: [
        ...state.records,
        {
          caseId,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          orderText,
          orderedAt: new Date().toISOString(),
          orderedBy: context.actorId,
        },
      ],
    });
  },
  supply(caseId: string, context: LocalActionContext) {
    assertLocalDuty(context, "hospital");
    const state = pharmacyStore.read();
    if (
      !state.records.some(
        (item) => item.caseId === caseId && inLocalScope(item, context),
      )
    )
      throw new Error("Medicine Order Not Found");
    pharmacyStore.write({
      ...state,
      records: state.records.map((item) =>
        item.caseId === caseId && inLocalScope(item, context) && !item.supply
          ? {
              ...item,
              supply: {
                at: new Date().toISOString(),
                recordedBy: context.actorId,
              },
            }
          : item,
      ),
    });
  },
  administer(caseId: string, context: LocalActionContext) {
    assertLocalDuty(context, "hospital_nursing");
    const state = pharmacyStore.read();
    const record = state.records.find(
      (item) => item.caseId === caseId && inLocalScope(item, context),
    );
    if (!record) throw new Error("Medicine Order Not Found");
    const stay = hospitalStore
      .read()
      .cases.find(
        (item) => item.publicId === caseId && inLocalScope(item, context),
      );
    if (!stay?.admission || stay.departure)
      throw new Error("Active Hospital Stay Not Found");
    if (record.administration) return;
    pharmacyStore.write({
      ...state,
      records: state.records.map((item) =>
        item === record
          ? {
              ...item,
              administration: {
                at: new Date().toISOString(),
                actorId: context.actorId,
              },
            }
          : item,
      ),
    });
  },
};
