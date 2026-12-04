import { expect, it } from "vitest";
import {
  sourceFinancialPositions,
  sourceReceivables,
  sourceTotal,
} from "../../apps/care/web/src/features/finance/source-balance-projection";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import type { FinancialExample } from "../../apps/care/web/src/features/finance/local-repository";
const scope = { organizationId: "savera", facilityId: "hospital" };
const record: FinancialExample = {
  ...scope,
  caseId: "SVR-STY-00000001",
  billId: "SVR-BIL-00000001",
  billMinor: 1200000,
  patientMinor: 400000,
  employerMinor: 800000,
  collectionMinor: 500000,
  appliedMinor: 400000,
  refundMinor: 100000,
  recordedBy: "administrator",
};
const project = (records: FinancialExample[], selected = scope) =>
  sourceFinancialPositions(
    selected,
    records,
    hospitalStore.read().cases,
    patientStore.read().patients,
  );
it("keeps patient and employer responsibility separate without creating aging dates", () => {
  const before = structuredClone(record),
    rows = project([record]);
  expect(rows).toHaveLength(1);
  expect(rows[0]).toMatchObject({
    patientRemaining: "0.00",
    employerRemaining: "8000.00",
    unapplied: "0.00",
    asOfText: "Not Supplied",
    reviewNotes: [],
  });
  expect(
    sourceReceivables(rows).map((row) => [row.party, row.remaining]),
  ).toEqual([
    ["Patient", "0.00"],
    ["Employer", "8000.00"],
  ]);
  expect(record).toEqual(before);
});
it("excludes summaries without a scoped stay and patient", () => {
  expect(project([record], { ...scope, facilityId: "north" })).toEqual([]);
  expect(project([{ ...record, organizationId: "riverbend" }])).toEqual([]);
  expect(project([{ ...record, caseId: "unknown" }])).toEqual([]);
  expect(
    sourceFinancialPositions(scope, [record], hospitalStore.read().cases, []),
  ).toEqual([]);
});
it("keeps conflicting totals unknown instead of zero or an inferred patient debt", () => {
  const rows = project([{ ...record, appliedMinor: 500000 }]);
  expect(rows[0]?.patientRemaining).toBeUndefined();
  expect(rows[0]?.employerRemaining).toBeUndefined();
  expect(rows[0]?.unapplied).toBeUndefined();
  expect(rows[0]?.billAmount).toBe("12000.00");
  expect(rows[0]?.reviewNotes).toHaveLength(1);
});
it("flags repeated stay summaries rather than silently merging or summing their balances", () => {
  const rows = project([record, { ...record, billId: "another-source" }]);
  expect(rows).toHaveLength(2);
  expect(
    rows.every(
      (row) =>
        row.employerRemaining === undefined && row.reviewNotes.length === 1,
    ),
  ).toBe(true);
  expect(sourceTotal(rows.map((row) => row.employerRemaining))).toBeUndefined();
});
it("distinguishes an empty or partly unknown total from a known zero", () => {
  expect(sourceTotal([])).toBeUndefined();
  expect(sourceTotal(["0", undefined])).toBeUndefined();
  expect(sourceTotal(["0", "0"])).toBe("0");
  expect(sourceTotal(["0.1", "0.2"])).toBe("0.3");
});
