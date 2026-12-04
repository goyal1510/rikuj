import { expect, it } from "vitest";
import type {
  HospitalCaseView,
  BedView,
} from "../../packages/contracts/care/src/hospital-view";
import {
  stayHistory,
  stayBedLabel,
} from "../../apps/care/web/src/features/hospital/hospital-history";
const beds: BedView[] = [
  {
    id: "internal-bed",
    facilityId: "hospital",
    ward: "General Ward",
    label: "Bed 01",
    readiness: "ready",
    events: [],
  },
];
const empty: HospitalCaseView = {
  publicId: "stay",
  organizationId: "savera",
  facilityId: "hospital",
  patientId: "patient",
  recommendation: {
    source: "Supplied recommendation",
    recordedAt: "2026-12-04T03:00:00Z",
    recordedBy: "administrator",
  },
  bedAllocations: [],
  movements: [],
  nursingReceipts: [],
  summaries: [],
};
it("does not infer occupancy, nursing receipt, departure or money from an allocation", () => {
  const record = {
    ...structuredClone(empty),
    bedAllocations: [
      {
        bedId: "internal-bed",
        at: "2026-12-04T04:00:00Z",
        actorId: "administrator",
      },
    ],
  };
  expect(stayHistory(record, beds).map((r) => r.label)).toEqual([
    "Bed Allocated",
    "Recommendation Recorded",
  ]);
  expect(stayHistory(record, beds)[0]!.context).toBe("General Ward · Bed 01");
});
it("keeps source versions and refuses to invent occupancy-end or signature actors", () => {
  const record: HospitalCaseView = {
    ...structuredClone(empty),
    admission: { at: "2026-12-04T04:00:00Z", actorId: "administrator" },
    movements: [
      {
        bedId: "internal-bed",
        fromAt: "2026-12-04T05:00:00Z",
        toAt: "2026-12-04T06:00:00Z",
        actorId: "administrator",
      },
    ],
    nursingReceipts: [
      { bedId: "internal-bed", at: "2026-12-04T05:15:00Z", actorId: "nurse" },
    ],
    summaries: [
      {
        version: 1,
        bodyText: "Original",
        at: "2026-12-04T05:30:00Z",
        authorId: "doctor",
        signedAt: "2026-12-04T05:45:00Z",
      },
      {
        version: 2,
        bodyText: "Later draft",
        at: "2026-12-04T06:30:00Z",
        authorId: "doctor",
      },
    ],
  };
  const before = structuredClone(record),
    rows = stayHistory(record, beds);
  expect(
    rows.find((r) => r.label === "Bed Occupancy Ended")?.actorId,
  ).toBeUndefined();
  expect(
    rows.find((r) => r.label === "Summary Version Signed")?.actorId,
  ).toBeUndefined();
  expect(rows.filter((r) => r.label === "Summary Version Signed")).toHaveLength(
    1,
  );
  expect(rows.filter((r) => r.label === "Summary Version Saved")).toHaveLength(
    2,
  );
  expect(rows.some((r) => r.label === "Departure Recorded")).toBe(false);
  expect(rows[0]!.context).toBe("Version 2");
  expect(record).toEqual(before);
});
it("does not expose a technical bed key or another facility's bed description", () => {
  expect(stayBedLabel("internal-bed", beds, "north")).toBe(
    "Bed Details Not Available",
  );
  expect(stayBedLabel("missing", beds, "hospital")).toBe(
    "Bed Details Not Available",
  );
});
