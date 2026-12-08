import { expect, it } from "vitest";
import {
  buildFinancialReport,
  financialMetricValue,
  financialReportCohortRows,
  financialReportFingerprint,
  type FinancialReportSources,
} from "../../apps/care/web/src/features/reports/financial-projection";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
const scope = { organizationId: "savera", facilityId: "north" };
function sources(): FinancialReportSources {
  return {
    patients: patientStore.read().patients,
    stays: hospitalStore.read().cases,
    summaries: [],
    collections: [
      {
        ...scope,
        publicId: "COL-A",
        patientId: "SVR-PAT-00000001",
        reportedAmount: "5000",
        currency: "INR",
        purposeText: "Reported Advance Not Allocated",
        sourceTimingText: "Source Day A",
        events: [{ outcome: "received" }],
      },
    ],
    claims: [
      {
        ...scope,
        publicId: "CLM-A",
        patientId: "SVR-PAT-00000001",
        amount: "12000",
        currency: "INR",
        amountContext: "Original Claim Amount",
        recipientContext: "Patient Reimbursement",
        sourceTimingText: "Source Day A",
        events: [{ kind: "decision" }, { kind: "payout" }],
      },
    ],
    refunds: [],
    obligations: [],
    settlements: [],
  };
}
it("does not infer cash or receivables from reported collections, claim decisions or payouts", () => {
  const data = sources(),
    before = structuredClone(data),
    report = buildFinancialReport(scope, data);
  expect(report.patientBalance).toBeUndefined();
  expect(report.employerBalance).toBeUndefined();
  expect(report.sourceReportCount).toBe(2);
  expect(report.rows.map((row) => [row.kind, row.amount])).toEqual([
    ["collection", "5000"],
    ["claim", "12000"],
  ]);
  expect(report.rows[1]?.latestActivity).toBe("Payout As Reported");
  expect(data).toEqual(before);
});
it("retains source patient and employer balances separately and ignores report amounts for those metrics", () => {
  const data = sources(),
    hospital = { ...scope, facilityId: "hospital" };
  data.summaries = [
    {
      ...hospital,
      caseId: "SVR-STY-00000001",
      billId: "BIL-A",
      billMinor: 1200000,
      patientMinor: 400000,
      employerMinor: 800000,
      collectionMinor: 500000,
      appliedMinor: 400000,
      refundMinor: 100000,
      recordedBy: "administrator",
    },
  ];
  data.collections.push({
    ...data.collections[0]!,
    ...hospital,
    publicId: "COL-H",
    patientId: undefined,
    reportedAmount: "999999",
  });
  const report = buildFinancialReport(hospital, data);
  expect(report.patientBalance).toBe("0");
  expect(report.employerBalance).toBe("8000");
  expect(report.summaryCount).toBe(1);
  expect(report.sourceReportCount).toBe(1);
  expect(
    report.rows
      .filter((row) => row.kind === "balance")
      .map((row) => [row.partyContext, row.amount]),
  ).toEqual([
    ["Patient", "0.00"],
    ["Employer", "8000.00"],
  ]);
});
it("keeps unmatched, currency-only requests and source net amounts separate rather than treating them as zero or cash", () => {
  const data = sources();
  data.refunds = [
    {
      ...scope,
      publicId: "RFD-A",
      sourceTimingText: "Source Day A",
      requestKind: "credit",
      currency: "INR",
      amountContext: "Amount Unknown",
      events: [],
    },
  ];
  data.settlements = [
    {
      ...scope,
      publicId: "SET-A",
      sourceTimingText: "Source Day A",
      currency: "INR",
      netAmount: "4980",
      amountContext: "Source Net After Stated Fees",
      providerContext: "Provider A",
      reviews: [{ conclusion: "unresolved" }],
    },
  ];
  const report = buildFinancialReport(scope, data);
  expect(report.rows.find((row) => row.kind === "refund")).toMatchObject({
    patientName: "Not Associated",
    currency: "INR",
  });
  expect(
    report.rows.find((row) => row.kind === "refund")?.amount,
  ).toBeUndefined();
  expect(report.rows.find((row) => row.kind === "settlement")).toMatchObject({
    amount: "4980",
    latestActivity: "Unresolved",
  });
  expect(report.patientBalance).toBeUndefined();
});
it("excludes other scopes and unavailable patient associations while preserving original source references", () => {
  const data = sources();
  data.claims[0]!.patientId = "not-in-this-clinic";
  data.collections.push({
    ...data.collections[0]!,
    facilityId: "hospital",
    publicId: "OTHER",
  });
  const report = buildFinancialReport(scope, data);
  expect(report.excludedLinks).toBe(1);
  expect(report.sourceReportCount).toBe(1);
  expect(report.rows.map((row) => row.publicId)).toEqual(["COL-A"]);
});
it("retains captured source state while relevant evidence changes signal refresh", () => {
  const data = sources(),
    fingerprint = financialReportFingerprint(scope, data),
    report = buildFinancialReport(scope, data);
  data.claims[0]!.events.push({ kind: "query" });
  expect(financialReportFingerprint(scope, data)).not.toBe(fingerprint);
  expect(report.rows.find((row) => row.kind === "claim")?.latestActivity).toBe(
    "Payout As Reported",
  );
  expect(
    buildFinancialReport(scope, data).rows.find((row) => row.kind === "claim")
      ?.latestActivity,
  ).toBe("Supplied Query");
});

it("keeps overview/report record counts numeric when financial summary balances are unknown", () => {
  const report = buildFinancialReport(scope, sources());
  expect(financialMetricValue(report, "patient")).toBeUndefined();
  expect(financialMetricValue(report, "employer")).toBeUndefined();
  expect(financialMetricValue(report, "summaries")).toBe(0);
  expect(financialMetricValue(report, "reports")).toBe(
    report.sourceReportCount,
  );
  expect(typeof financialMetricValue(report, "reports")).toBe("number");
});

it("drills source-report counts into non-summary records without inventing another financial record kind", () => {
  const report = buildFinancialReport(scope, sources());
  const summary = {
    ...report.rows[0]!,
    id: "summary",
    kind: "balance" as const,
  };
  const rows = [...report.rows, summary],
    before = structuredClone(rows);
  expect(financialReportCohortRows(rows, "reports")).toEqual(report.rows);
  expect(financialReportCohortRows(rows, "reports")).toHaveLength(
    report.sourceReportCount,
  );
  expect(financialReportCohortRows(rows, "balance")).toEqual([summary]);
  expect(financialReportCohortRows(rows, "all")).toEqual(rows);
  expect(rows).toEqual(before);
});

function hospitalFinancialSources() {
  const data = structuredClone(sources());
  data.summaries = [
    {
      organizationId: "savera",
      facilityId: "hospital",
      caseId: "SVR-STY-00000001",
      billId: "BIL-A",
      billMinor: 1200000,
      patientMinor: 400000,
      employerMinor: 800000,
      collectionMinor: 500000,
      appliedMinor: 400000,
      refundMinor: 100000,
      recordedBy: "administrator",
    },
  ];
  return data;
}
it("does not mark an unchanged financial snapshot stale after a ward note or bed-context change", () => {
  const context = { ...scope, facilityId: "hospital" };
  const data = hospitalFinancialSources(),
    before = buildFinancialReport(context, data),
    fingerprint = financialReportFingerprint(context, data);
  expect(before.summaryCount).toBe(1);
  const stay = data.stays.find((row) => row.publicId === "SVR-STY-00000001")!;
  stay.careNotes = [
    {
      id: "internal-note-reference",
      bodyText: "Independent ward care narrative; not a financial source",
      sourceAuthor: "Source Nurse",
      sourceTimingText: "Source Shift",
      sourceContext: "Ward Paperwork",
      recordedAt: "2026-12-08T12:00:00Z",
      recordedBy: "nurse",
    },
  ];
  stay.bedAllocations.push({
    bedId: "another-source-bed",
    at: "2026-12-08T12:01:00Z",
    actorId: "administrator",
  });
  expect(buildFinancialReport(context, data)).toEqual(before);
  expect(financialReportFingerprint(context, data) === fingerprint).toBe(true);
  expect(financialReportFingerprint(context, data)).not.toContain(
    "Independent ward care narrative",
  );
});
it("still marks changed financial totals and changed stay-to-patient association stale while preserving the captured snapshot", () => {
  const context = { ...scope, facilityId: "hospital" },
    data = hospitalFinancialSources();
  const before = buildFinancialReport(context, data),
    original = financialReportFingerprint(context, data);
  data.summaries[0]!.billMinor += 100000;
  data.summaries[0]!.employerMinor += 100000;
  expect(financialReportFingerprint(context, data)).not.toBe(original);
  expect(before.employerBalance).toBe("8000");
  expect(buildFinancialReport(context, data).employerBalance).toBe("9000");
  const newFingerprint = financialReportFingerprint(context, data);
  data.stays.find((row) => row.publicId === "SVR-STY-00000001")!.patientId =
    "unavailable-patient";
  expect(financialReportFingerprint(context, data)).not.toBe(newFingerprint);
  expect(buildFinancialReport(context, data).summaryCount).toBe(0);
});
