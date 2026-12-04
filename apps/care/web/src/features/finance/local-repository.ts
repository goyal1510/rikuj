"use client";
import { formatINRAmount, minorUnitsToDecimal } from "@rikuj/values/decimal";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { hospitalStore } from "../hospital/local-repository";
/** Fixed source facts for the bounded financial-presentation scenario, not a tariff or posting policy. */
export type FinancialExample = {
  caseId: string;
  organizationId: string;
  facilityId: string;
  billId: string;
  billMinor: number;
  patientMinor: number;
  employerMinor: number;
  collectionMinor: number;
  appliedMinor: number;
  refundMinor: number;
  recordedBy: string;
};
const initial: { version: 1; records: FinancialExample[] } = {
  version: 1,
  records: [],
};
export const financeStore = createBrowserStore(
  "rikuj.local.finance.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 && Array.isArray(state.records)
      ? state
      : initial;
  },
);
export const formatINR = (minor: number) =>
  formatINRAmount(minorUnitsToDecimal(minor));
export function financePosition(record: FinancialExample) {
  if (
    ![
      record.billMinor,
      record.patientMinor,
      record.employerMinor,
      record.collectionMinor,
      record.appliedMinor,
      record.refundMinor,
    ].every((value) => Number.isSafeInteger(value) && value >= 0) ||
    record.patientMinor + record.employerMinor !== record.billMinor ||
    record.appliedMinor > record.patientMinor ||
    record.appliedMinor + record.refundMinor > record.collectionMinor
  )
    throw new Error("Financial Control Totals Do Not Agree");
  return {
    patientRemaining: record.patientMinor - record.appliedMinor,
    employerRemaining: record.employerMinor,
    unapplied:
      record.collectionMinor - record.appliedMinor - record.refundMinor,
  };
}
/** The fixed source scenario belongs only to this documented stay/person, not every newly captured admission. */
export function hasSuppliedFinancialSource(
  caseId: string,
  context: LocalActionContext,
) {
  return (
    context.organizationId === "savera" &&
    context.facilityId === "hospital" &&
    caseId === "SVR-STY-00000001" &&
    hospitalStore
      .read()
      .cases.some(
        (stay) =>
          stay.publicId === caseId &&
          stay.patientId === "SVR-PAT-00000029" &&
          inLocalScope(stay, context) &&
          stay.admission,
      )
  );
}
export function recordFinancialExample(
  caseId: string,
  context: LocalActionContext,
) {
  assertLocalDuty(context, "finance");
  if (
    !hospitalStore
      .read()
      .cases.some(
        (item) =>
          item.publicId === caseId &&
          inLocalScope(item, context) &&
          item.admission,
      )
  )
    throw new Error("Hospital Stay Not Found");
  if (!hasSuppliedFinancialSource(caseId, context))
    throw new Error("No Supplied Financial Summary Is Available For This Stay");
  const state = financeStore.read();
  if (
    state.records.some(
      (item) => item.caseId === caseId && inLocalScope(item, context),
    )
  )
    return;
  const record: FinancialExample = {
    caseId,
    organizationId: context.organizationId,
    facilityId: context.facilityId,
    billId: "SVR-BIL-00000001",
    billMinor: 1200000,
    patientMinor: 400000,
    employerMinor: 800000,
    collectionMinor: 500000,
    appliedMinor: 400000,
    refundMinor: 100000,
    recordedBy: context.actorId,
  };
  financePosition(record);
  financeStore.write({ ...state, records: [...state.records, record] });
}
