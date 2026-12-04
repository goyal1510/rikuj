import type {
  PatientView,
  PatientScope,
} from "@rikuj/care-contracts/patient-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import type { HospitalCaseView } from "@rikuj/care-contracts/hospital-view";
import { minorUnitsToDecimal, addDecimalAmounts } from "@rikuj/values/decimal";
import { financePosition, type FinancialExample } from "./local-repository";
import { inLocalScope } from "../local/action-context";
export type SourceFinancialPosition = {
  id: string;
  billId: string;
  caseId: string;
  patientId: string;
  patientName: string;
  currency: "INR";
  sourceLabel: string;
  asOfText: string;
  billAmount?: string;
  collectionAmount?: string;
  appliedAmount?: string;
  refundAmount?: string;
  patientResponsibility?: string;
  employerResponsibility?: string;
  patientRemaining?: string;
  employerRemaining?: string;
  unapplied?: string;
  reviewNotes: string[];
};
const decimal = (value: number) =>
  Number.isSafeInteger(value) && value >= 0
    ? minorUnitsToDecimal(value)
    : undefined;
/** Projection of supplied summary facts only. Claim reports, review bills and receipt evidence are not ledger balances. */
export function sourceFinancialPositions(
  scope: PatientScope,
  records: FinancialExample[],
  stays: HospitalCaseView[],
  patients: PatientView[],
): SourceFinancialPosition[] {
  return records.flatMap((record, index) => {
    if (!inLocalScope(record, scope)) return [];
    const stay = stays.find(
      (stay) => stay.publicId === record.caseId && inLocalScope(stay, scope),
    );
    const patient = patients.find(
      (patient) =>
        patient.publicId === stay?.patientId &&
        patient.organizationId === scope.organizationId &&
        patient.facilityIds.includes(scope.facilityId),
    );
    if (!stay || !patient) return [];
    const reviewNotes: string[] = [];
    let remaining: ReturnType<typeof financePosition> | undefined;
    try {
      remaining = financePosition(record);
    } catch {
      reviewNotes.push("Supplied Financial Control Totals Need Review");
    }
    if (
      records.filter(
        (other) => other.caseId === record.caseId && inLocalScope(other, scope),
      ).length > 1
    ) {
      reviewNotes.push(
        "More Than One Summary Uses This Stay; Balance Not Established",
      );
      remaining = undefined;
    }
    return [
      {
        id: record.caseId + "/" + record.billId + "/" + index,
        billId: record.billId,
        caseId: record.caseId,
        patientId: patient.publicId,
        patientName: patientDisplayName(patient),
        currency: "INR" as const,
        sourceLabel: "Supplied Financial Summary",
        asOfText: "Not Supplied",
        billAmount: decimal(record.billMinor),
        collectionAmount: decimal(record.collectionMinor),
        appliedAmount: decimal(record.appliedMinor),
        refundAmount: decimal(record.refundMinor),
        patientResponsibility: decimal(record.patientMinor),
        employerResponsibility: decimal(record.employerMinor),
        patientRemaining: remaining
          ? decimal(remaining.patientRemaining)
          : undefined,
        employerRemaining: remaining
          ? decimal(remaining.employerRemaining)
          : undefined,
        unapplied: remaining ? decimal(remaining.unapplied) : undefined,
        reviewNotes,
      },
    ];
  });
}
export type SourceReceivable = {
  id: string;
  source: SourceFinancialPosition;
  party: "Patient" | "Employer";
  responsibility?: string;
  remaining?: string;
};
export function sourceReceivables(
  rows: SourceFinancialPosition[],
): SourceReceivable[] {
  return rows.flatMap((source) => [
    {
      id: source.id + "/patient",
      source,
      party: "Patient" as const,
      responsibility: source.patientResponsibility,
      remaining: source.patientRemaining,
    },
    {
      id: source.id + "/employer",
      source,
      party: "Employer" as const,
      responsibility: source.employerResponsibility,
      remaining: source.employerRemaining,
    },
  ]);
}
export function sourceTotal(
  values: (string | undefined)[],
): string | undefined {
  if (!values.length || values.some((value) => value === undefined))
    return undefined;
  try {
    return values.reduce<string>(
      (total, value) => addDecimalAmounts(total, value!),
      "0",
    );
  } catch {
    return undefined;
  }
}
