import type {
  PatientScope,
  PatientView,
} from "@rikuj/care-contracts/patient-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import type { HospitalCaseView } from "@rikuj/care-contracts/hospital-view";
import {
  collectionOutcomeLabels,
  type CollectionView,
} from "@rikuj/care-contracts/collection-view";
import {
  claimSourceEventOptions,
  type ClaimSourceView,
} from "@rikuj/care-contracts/claim-source-view";
import {
  refundSourceEventOptions,
  type RefundSourceView,
} from "@rikuj/care-contracts/refund-source-view";
import {
  payableSourceEventOptions,
  type PayableSourceView,
} from "@rikuj/care-contracts/payable-source-view";
import {
  settlementReviewOptions,
  type SettlementView,
} from "@rikuj/care-contracts/settlement-view";
import type {
  FinancialReportKind,
  FinancialReportFilter,
} from "@rikuj/care-contracts/reporting-view";
import type { FinancialExample } from "../finance/local-repository";
import {
  sourceFinancialPositions,
  sourceTotal,
} from "../finance/source-balance-projection";
import { inLocalScope } from "../local/action-context";
type Base = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  sourceTimingText: string;
};
export type FinancialReportSources = {
  patients: PatientView[];
  stays: HospitalCaseView[];
  summaries: FinancialExample[];
  collections: (Base &
    Pick<
      CollectionView,
      "patientId" | "reportedAmount" | "currency" | "purposeText"
    > & { events: Pick<CollectionView["events"][number], "outcome">[] })[];
  claims: (Base &
    Pick<
      ClaimSourceView,
      "patientId" | "amount" | "currency" | "amountContext" | "recipientContext"
    > & { events: Pick<ClaimSourceView["events"][number], "kind">[] })[];
  refunds: (Base &
    Pick<
      RefundSourceView,
      "patientId" | "amount" | "currency" | "amountContext" | "requestKind"
    > & { events: Pick<RefundSourceView["events"][number], "kind">[] })[];
  obligations: (Base &
    Pick<
      PayableSourceView,
      "counterpartyName" | "amount" | "currency" | "amountContext"
    > & { events: Pick<PayableSourceView["events"][number], "kind">[] })[];
  settlements: (Base &
    Pick<
      SettlementView,
      "netAmount" | "currency" | "amountContext" | "providerContext"
    > & { reviews: Pick<SettlementView["reviews"][number], "conclusion">[] })[];
};
export type FinancialReportRow = {
  id: string;
  publicId: string;
  kind: FinancialReportKind;
  patientId?: string;
  patientName: string;
  partyContext: string;
  amount?: string;
  currency?: string;
  amountBasis: string;
  sourceTiming: string;
  latestActivity: string;
  targetId: string;
};
function scoped(
  scope: PatientScope,
  sources: FinancialReportSources,
): FinancialReportSources {
  return {
    patients: sources.patients.filter(
      (row) =>
        row.organizationId === scope.organizationId &&
        row.facilityIds.includes(scope.facilityId),
    ),
    stays: sources.stays.filter((row) => inLocalScope(row, scope)),
    summaries: sources.summaries.filter((row) => inLocalScope(row, scope)),
    collections: sources.collections.filter((row) => inLocalScope(row, scope)),
    claims: sources.claims.filter((row) => inLocalScope(row, scope)),
    refunds: sources.refunds.filter((row) => inLocalScope(row, scope)),
    obligations: sources.obligations.filter((row) => inLocalScope(row, scope)),
    settlements: sources.settlements.filter((row) => inLocalScope(row, scope)),
  };
}
export function financialReportFingerprint(
  scope: PatientScope,
  sources: FinancialReportSources,
) {
  const data = scoped(scope, sources);
  // Financial positions use a stay only to associate its patient. Nursing notes,
  // beds and discharge paperwork neither change these figures nor belong in this signature.
  return JSON.stringify({
    ...data,
    stays: data.stays.map(({ publicId, patientId }) => ({
      publicId,
      patientId,
    })),
  });
}
export function buildFinancialReport(
  scope: PatientScope,
  sources: FinancialReportSources,
) {
  const data = scoped(scope, sources),
    positions = sourceFinancialPositions(
      scope,
      data.summaries,
      data.stays,
      data.patients,
    ),
    rows: FinancialReportRow[] = [];
  let excludedLinks = 0;
  for (const position of positions)
    for (const party of ["Patient", "Employer"] as const)
      rows.push({
        id: position.id + "/" + party,
        publicId: position.billId,
        kind: "balance",
        patientId: position.patientId,
        patientName: position.patientName,
        partyContext: party,
        amount:
          party === "Patient"
            ? position.patientRemaining
            : position.employerRemaining,
        currency: position.currency,
        amountBasis:
          "Remaining " + party + " Responsibility From Supplied Summary",
        sourceTiming: position.asOfText,
        latestActivity: position.reviewNotes.length
          ? "Needs Source Review"
          : "Source Totals Agree",
        targetId: position.patientId,
      });
  const add = (row: Omit<FinancialReportRow, "patientName">) => {
    const patient = row.patientId
      ? data.patients.find((patient) => patient.publicId === row.patientId)
      : undefined;
    if (row.patientId && !patient) {
      excludedLinks++;
      return;
    }
    rows.push({
      ...row,
      patientName: patient ? patientDisplayName(patient) : "Not Associated",
    });
  };
  for (const item of data.collections) {
    const last = item.events.at(-1);
    add({
      id: "collection/" + item.publicId,
      publicId: item.publicId,
      kind: "collection",
      patientId: item.patientId,
      partyContext: "Original Collection Report",
      amount: item.reportedAmount,
      currency: item.currency,
      amountBasis: item.purposeText,
      sourceTiming: item.sourceTimingText,
      latestActivity: last ? collectionOutcomeLabels[last.outcome] : "Reported",
      targetId: item.publicId,
    });
  }
  for (const item of data.claims) {
    const kind = item.events.at(-1)?.kind;
    add({
      id: "claim/" + item.publicId,
      publicId: item.publicId,
      kind: "claim",
      patientId: item.patientId,
      partyContext: item.recipientContext,
      amount: item.amount,
      currency: item.currency,
      amountBasis:
        "Original Supplied Claim · " +
        (item.amountContext ?? "Amount Meaning Not Supplied"),
      sourceTiming: item.sourceTimingText,
      latestActivity: kind
        ? claimSourceEventOptions.find((option) => option.value === kind)!.label
        : "Supplied Claim Recorded",
      targetId: item.publicId,
    });
  }
  for (const item of data.refunds) {
    const kind = item.events.at(-1)?.kind;
    add({
      id: "refund/" + item.publicId,
      publicId: item.publicId,
      kind: "refund",
      patientId: item.patientId,
      partyContext:
        item.requestKind === "refund"
          ? "Refund Request"
          : "Internal Credit Request",
      amount: item.amount,
      currency: item.currency,
      amountBasis:
        item.amountContext ?? "Original Requested Amount; Not Approved Or Paid",
      sourceTiming: item.sourceTimingText,
      latestActivity: kind
        ? refundSourceEventOptions.find((option) => option.value === kind)!
            .label
        : "Request Recorded",
      targetId: item.publicId,
    });
  }
  for (const item of data.obligations) {
    const kind = item.events.at(-1)?.kind;
    add({
      id: "obligation/" + item.publicId,
      publicId: item.publicId,
      kind: "obligation",
      partyContext: item.counterpartyName,
      amount: item.amount,
      currency: item.currency,
      amountBasis:
        item.amountContext ??
        "Original Reported Obligation; Not A Verified Payable Balance",
      sourceTiming: item.sourceTimingText,
      latestActivity: kind
        ? payableSourceEventOptions.find((option) => option.value === kind)!
            .label
        : "Obligation Report Recorded",
      targetId: item.publicId,
    });
  }
  for (const item of data.settlements) {
    const review = item.reviews.at(-1);
    add({
      id: "settlement/" + item.publicId,
      publicId: item.publicId,
      kind: "settlement",
      partyContext: item.providerContext,
      amount: item.netAmount,
      currency: item.currency,
      amountBasis: "Stated Settlement Net · " + item.amountContext,
      sourceTiming: item.sourceTimingText,
      latestActivity: review
        ? settlementReviewOptions.find(
            (option) => option.value === review.conclusion,
          )!.label
        : "Not Reviewed",
      targetId: item.publicId,
    });
  }
  return {
    rows,
    excludedLinks,
    summaryCount: positions.length,
    sourceReportCount: rows.filter((row) => row.kind !== "balance").length,
    patientBalance: sourceTotal(positions.map((row) => row.patientRemaining)),
    employerBalance: sourceTotal(positions.map((row) => row.employerRemaining)),
  };
}

/** Shared metric selection keeps record counts separate from unknown monetary balances. */
export function financialMetricValue(
  report: ReturnType<typeof buildFinancialReport>,
  key: "patient" | "employer" | "summaries" | "reports",
) {
  switch (key) {
    case "patient":
      return report.patientBalance;
    case "employer":
      return report.employerBalance;
    case "summaries":
      return report.summaryCount;
    case "reports":
      return report.sourceReportCount;
    default: {
      const unsupported: never = key;
      throw new Error("Unsupported Financial Metric: " + unsupported);
    }
  }
}

/** Reports is a filter cohort, never a financial record kind or another posting. */
export function financialReportCohortRows(
  rows: readonly FinancialReportRow[],
  filter: FinancialReportFilter,
) {
  return rows.filter(
    (row) =>
      filter === "all" ||
      (filter === "reports" ? row.kind !== "balance" : row.kind === filter),
  );
}
