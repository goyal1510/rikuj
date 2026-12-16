import { hospitalRequestLabel } from "../../apps/care/web/src/features/hospital/presentation";
import { expect, it } from "vitest";
import type { HospitalCaseView } from "../../packages/contracts/care/src/hospital-view";
import type { PatientView } from "../../packages/contracts/care/src/patient-view";
import { hospitalQueueRows } from "../../apps/care/web/src/features/hospital/queue-projection";
const scope = { organizationId: "savera", facilityId: "hospital" };
const patient: PatientView = {
  publicId: "patient",
  organizationId: "savera",
  facilityIds: ["hospital"],
  recordedName: "Sanjay Garg",
  relatedPeople: [],
  registrationStatus: "registered",
  revision: 1,
  createdAt: "2026-12-01T03:00:00Z",
  updatedAt: "2026-12-01T03:00:00Z",
};
const record: HospitalCaseView = {
  publicId: "stay",
  ...scope,
  patientId: "patient",
  recommendation: { source: "Supplied", recordedAt: "2026-12-01T03:00:00Z" },
  bedAllocations: [],
  movements: [],
  nursingReceipts: [],
  summaries: [],
};
it("excludes cross-scope stays and unavailable patient registration rather than exposing a cached name", () => {
  expect(
    hospitalQueueRows(
      [
        record,
        { ...record, organizationId: "other" },
        { ...record, facilityId: "north" },
      ],
      [],
      [patient],
      scope,
    ),
  ).toHaveLength(1);
  expect(
    hospitalQueueRows(
      [record],
      [],
      [{ ...patient, facilityIds: ["north"] }],
      scope,
    ),
  ).toEqual([]);
  expect(
    hospitalQueueRows(
      [record],
      [],
      [{ ...patient, organizationId: "other" }],
      scope,
    ),
  ).toEqual([]);
});
it("does not turn allocation, an old nursing receipt or an old signed summary into current facts", () => {
  const input: HospitalCaseView = {
    ...structuredClone(record),
    admission: { at: "2026-12-02T03:00:00Z", actorId: "admin" },
    bedAllocations: [
      { bedId: "bed-key", at: "2026-12-02T04:00:00Z", actorId: "admin" },
    ],
    movements: [
      {
        bedId: "bed-key",
        fromAt: "2026-12-02T05:00:00Z",
        toAt: "2026-12-02T06:00:00Z",
        actorId: "admin",
      },
      { bedId: "bed-key", fromAt: "2026-12-03T05:00:00Z", actorId: "admin" },
    ],
    nursingReceipts: [
      { bedId: "bed-key", at: "2026-12-02T05:15:00Z", actorId: "nurse" },
    ],
    summaries: [
      {
        version: 1,
        bodyText: "Old",
        at: "2026-12-02T05:20:00Z",
        authorId: "doctor",
        signedAt: "2026-12-02T05:25:00Z",
      },
      {
        version: 2,
        bodyText: "Revised",
        at: "2026-12-03T05:20:00Z",
        authorId: "doctor",
      },
    ],
  };
  const beds = [
    {
      id: "bed-key",
      facilityId: "hospital",
      ward: "General Ward",
      label: "Bed 01",
      readiness: "ready" as const,
      events: [],
    },
  ];
  const before = structuredClone(input);
  const row = hospitalQueueRows([input], beds, [patient], scope)[0]!;
  expect(row.bed).toBe("General Ward · Bed 01");
  expect(row.nursingAt).toBeUndefined();
  expect(row.summary).toBe("Version 2 · Not Signed");
  expect(row.summarySigned).toBe(false);
  expect(row.decisionAt).toBeUndefined();
  expect(row.departedAt).toBeUndefined();
  const allocatedOnly = hospitalQueueRows(
    [{ ...input, movements: [] }],
    beds,
    [patient],
    scope,
  )[0]!;
  expect(allocatedOnly.occupied).toBe(false);
  expect(allocatedOnly.bed).toBe("Occupancy Not Recorded");
  expect(allocatedOnly.allocation).toBe("General Ward · Bed 01");
  expect(input).toEqual(before);
});

it("labels an admitted stay with its original request recording time rather than implying that time was the admission", () => {
  expect(
    hospitalRequestLabel(
      {
        ...record,
        admission: { at: "2026-12-04T03:30:00Z", actorId: "administrator" },
      },
      "Asia/Kolkata",
    ),
  ).toBe("Admitted · Request Recorded 1 Dec 2026, 8:30 am");
  expect(record.admission).toBeUndefined();
});

it("distinguishes a documented vacated occupancy from an unrecorded occupancy after departure", () => {
  const departed: HospitalCaseView = {
    ...structuredClone(record),
    admission: { at: "2026-12-02T03:00:00Z", actorId: "admin" },
    bedAllocations: [
      { bedId: "previous-bed", at: "2026-12-02T04:00:00Z", actorId: "admin" },
    ],
    movements: [
      {
        bedId: "previous-bed",
        fromAt: "2026-12-02T05:00:00Z",
        toAt: "2026-12-02T10:00:00Z",
        actorId: "admin",
      },
    ],
    departure: { at: "2026-12-02T10:00:00Z", actorId: "admin" },
  };
  const before = structuredClone(departed);
  const row = hospitalQueueRows([departed], [], [patient], scope)[0]!;
  expect(row.state).toBe("Departed");
  expect(row.ward).toBe("Vacated");
  expect(row.bed).toBe("Vacated");
  expect(row.occupied).toBe(false);
  expect(row.departedAt).toBe(departed.departure!.at);
  const withoutOccupancy = hospitalQueueRows(
    [{ ...departed, movements: [] }],
    [],
    [patient],
    scope,
  )[0]!;
  expect(withoutOccupancy.ward).toBe("Occupancy Not Recorded");
  expect(withoutOccupancy.bed).toBe("Occupancy Not Recorded");
  expect(withoutOccupancy.occupied).toBe(false);
  expect(departed).toEqual(before);
});
