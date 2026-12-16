import { expect, it } from "vitest";
import { dataTableFeatures } from "../../packages/web/ui/src/lib/table-features";
import { latestReceiptColumn } from "../../apps/care/web/src/features/finance/collection-list-columns";
import {
  collectionEvidenceSchema,
  type CollectionView,
} from "../../packages/contracts/care/src/collection-view";

function collection(amount: string, currency = "INR"): CollectionView {
  const evidence = collectionEvidenceSchema.parse({
    outcome: "received",
    amount,
    currency,
    recipientContext: "Source counter",
    reconciliationContext: "Receipt only; no allocation",
    sourceName: "Receipt",
    sourceTimingText: "Source date unknown",
    evidence: "Source receipt copy",
  });
  return {
    publicId: amount + currency,
    organizationId: "savera",
    facilityId: "north",
    patientAssociationContext: "Unmatched source report",
    payerContext: "Reported payer",
    recipientContext: "Reported counter",
    reportedAmount: "999",
    currency: "USD",
    purposeText: "Reported advance",
    modeText: "Source mode",
    sourceName: "Report",
    sourceTimingText: "Source date unknown",
    evidence: "Source report",
    recordedAt: "2026-12-08T12:00:00Z",
    recordedBy: "administrator",
    events: [
      {
        ...evidence,
        publicId: "source",
        recordedAt: "2026-12-08T12:01:00Z",
        recordedBy: "administrator",
      },
    ],
  };
}
function cell(original: CollectionView) {
  return {
    original,
    getValue: () => latestReceiptColumn.accessorFn(original, 0),
  };
}
function sorted(rows: CollectionView[], descending = false) {
  const configured = latestReceiptColumn.sortFn;
  const compare =
    typeof configured === "function"
      ? configured
      : dataTableFeatures.sortFns.alphanumeric;
  return [...rows].sort(
    (a, b) =>
      (descending ? -1 : 1) *
      compare(cell(a) as never, cell(b) as never, "receipt"),
  );
}
it("sorts actual receipt decimals exactly in both directions, including unequal fractional widths and values beyond Number precision", () => {
  const rows = [
    "10.9",
    "10.10",
    "999999999999999999.000002",
    "999999999999999999.000001",
  ].map((value) => collection(value));
  expect(sorted(rows).map((row) => row.events[0]!.amount)).toEqual([
    "10.10",
    "10.9",
    "999999999999999999.000001",
    "999999999999999999.000002",
  ]);
  expect(sorted(rows, true).map((row) => row.events[0]!.amount)).toEqual([
    "999999999999999999.000002",
    "999999999999999999.000001",
    "10.9",
    "10.10",
  ]);
});
it("keeps receipt currency independent of reported currency and groups currencies without conversion", () => {
  const rows = [
    collection("1", "USD"),
    collection("999", "INR"),
    collection("2", "INR"),
  ];
  expect(
    sorted(rows).map((row) => latestReceiptColumn.accessorFn(row, 0)),
  ).toEqual(["2 INR", "999 INR", "1 USD"]);
});
it("does not resurrect an earlier receipt or substitute reported money after the latest source reports uncertainty or reversal", () => {
  for (const outcome of [
    "uncertain",
    "not_received",
    "reversal_reported",
  ] as const) {
    const row = collection("10.9");
    row.events.push({
      ...row.events[0]!,
      publicId: "later",
      outcome,
      amount: undefined,
      currency: undefined,
    });
    const before = structuredClone(row);
    expect(latestReceiptColumn.accessorFn(row, 0)).toBe("Not Established");
    expect(sorted([row, collection("10.10")])[0]!.events.at(-1)!.outcome).toBe(
      "received",
    );
    expect(row).toEqual(before);
  }
});

it("retains equal-amount order and unknown source evidence without inventing zero or falling back to an earlier report", () => {
  const rows = [collection("10.1"), collection("10.10")];
  expect(sorted(rows)).toEqual(rows);
  const missingCurrency = collection("20");
  missingCurrency.events[0]!.currency = undefined;
  const missingAmount = collection("30");
  missingAmount.events[0]!.amount = undefined;
  const empty = collection("40");
  empty.events = [];
  for (const row of [missingCurrency, missingAmount, empty]) {
    expect(latestReceiptColumn.accessorFn(row, 0)).toBe("Not Established");
  }
  const before = structuredClone([missingCurrency, missingAmount, empty]);
  expect(sorted([missingCurrency, missingAmount, empty])).toEqual(before);
});
