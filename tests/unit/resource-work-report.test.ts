import { expect, it } from "vitest";
import {
  buildStockReportRows,
  stockReportCohortRows,
  stockReportFingerprint,
  type StockReportSources,
} from "../../apps/care/web/src/features/reports/resource-projection";
import {
  buildWorkReportRows,
  workReportCohortRows,
  workReportFingerprint,
  type WorkReportSources,
} from "../../apps/care/web/src/features/reports/work-projection";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import type { FollowUpState } from "../../packages/contracts/care/src/follow-up-view";
const scope = { organizationId: "savera", facilityId: "north" },
  at = "2026-12-02T10:00:00Z";
function stock(): StockReportSources {
  return {
    holdings: [
      {
        ...scope,
        publicId: "STK-A",
        productDescription: "Gauze",
        locationText: "Counter A",
        unitText: "Pack",
        openingQuantity: "10",
        sourceTimingText: "Opening Copy A",
        sourceContext: "Supplied Count",
        availability: "held",
        availabilityBasis: "Condition Note",
        recordedAt: at,
        recordedBy: "administrator",
      },
    ],
    movements: [
      {
        ...scope,
        publicId: "MOV-A",
        holdingId: "STK-A",
        direction: "out",
        quantity: "2",
        unitText: "Pack",
        purpose: "department_issue",
        sourceParty: "Counter B",
        sourceTimingText: "Source Day",
        sourceContext: "Issue Evidence",
        recordedAt: at,
        recordedBy: "administrator",
      },
    ],
    conditions: [],
  };
}
function work(): WorkReportSources {
  const person = structuredClone(
    patientStore
      .read()
      .patients.find(
        (row) =>
          row.organizationId === scope.organizationId &&
          row.facilityIds.includes(scope.facilityId),
      )!,
  );
  return {
    patients: [person],
    followups: (
      [
        "proposed",
        "accepted",
        "in_progress",
        "resolved",
        "deferred",
        "cancelled",
      ] as FollowUpState[]
    ).map((state, index) => ({
      ...scope,
      publicId: "FUP-" + index,
      patientId: person.publicId,
      actionText: "Recorded Action " + index,
      reasonText: "Recorded Remaining Work",
      maintainingFunction: "Clinical",
      ownerId: "doctor",
      source: { kind: "patient", id: person.publicId },
      createdBy: "doctor",
      createdAt: at,
      sourceLabel: "Patient Context",
      revision: 1,
      state,
      events: [],
    })),
    conversations: [
      {
        ...scope,
        publicId: "REQ-A",
        patientId: person.publicId,
        subject: "Source Document Request",
        ownerId: "reception",
        createdBy: "doctor",
        contextKind: "patient",
        revision: 1,
        state: "open",
        messages: [],
      },
      {
        ...scope,
        publicId: "REQ-B",
        patientId: person.publicId,
        subject: "Earlier Request",
        ownerId: "reception",
        createdBy: "doctor",
        contextKind: "patient",
        revision: 1,
        state: "closed",
        messages: [],
      },
    ],
  };
}
it("reports exact stock positions, units and source condition without changing the source", () => {
  const data = stock(),
    before = structuredClone(data),
    rows = buildStockReportRows(scope, data);
  expect(rows[0]).toMatchObject({
    balance: "8",
    unitText: "Pack",
    availability: "held",
    movementCount: 1,
    calculationIssue: false,
  });
  expect(stockReportCohortRows(rows, "held")).toHaveLength(1);
  expect(stockReportCohortRows(rows, "negative")).toEqual([]);
  expect(data).toEqual(before);
});
it("keeps negative stock as a review condition and unestablished quantities unknown", () => {
  const data = stock();
  data.movements[0]!.quantity = "12";
  let rows = buildStockReportRows(scope, data);
  expect(rows[0]?.balance).toBe("-2");
  expect(stockReportCohortRows(rows, "negative")).toHaveLength(1);
  data.movements[0]!.unitText = "Each";
  rows = buildStockReportRows(scope, data);
  expect(rows[0]?.balance).toBeUndefined();
  expect(stockReportCohortRows(rows, "calculation")).toHaveLength(1);
});
it("does not include another site's stock or movements in totals or refresh signatures", () => {
  const data = stock(),
    fingerprint = stockReportFingerprint(scope, data);
  data.movements.push({
    ...data.movements[0]!,
    publicId: "OTHER",
    facilityId: "hospital",
    quantity: "100",
  });
  expect(stockReportFingerprint(scope, data)).toBe(fingerprint);
  expect(buildStockReportRows(scope, data)[0]?.balance).toBe("8");
  data.holdings[0]!.openingQuantity = "11";
  expect(stockReportFingerprint(scope, data)).not.toBe(fingerprint);
});
it("separates proposed, accepted, deferred and closed work without treating a message as another assignment", () => {
  const data = work(),
    before = structuredClone(data),
    result = buildWorkReportRows(scope, data);
  expect(workReportCohortRows(result.rows, "all")).toHaveLength(8);
  expect(workReportCohortRows(result.rows, "open_followup")).toHaveLength(4);
  expect(workReportCohortRows(result.rows, "proposed")).toHaveLength(1);
  expect(workReportCohortRows(result.rows, "deferred")).toHaveLength(1);
  expect(workReportCohortRows(result.rows, "open_conversation")).toHaveLength(
    1,
  );
  expect(result.rows[0]?.intendedOn).toBeUndefined();
  expect(data).toEqual(before);
});
it("excludes unavailable patient links and other workspaces without manufacturing a patient", () => {
  const data = work();
  data.followups[0]!.patientId = "unavailable";
  data.conversations.push({
    ...data.conversations[0]!,
    publicId: "OTHER",
    facilityId: "hospital",
  });
  const result = buildWorkReportRows(scope, data);
  expect(result.excludedLinks).toBe(1);
  expect(result.rows).toHaveLength(7);
  expect(
    result.rows.some(
      (row) => row.patientId === "unavailable" || row.sourceId === "OTHER",
    ),
  ).toBe(false);
});
it("preserves captured work while scoped source changes signal refresh", () => {
  const data = work(),
    fingerprint = workReportFingerprint(scope, data),
    snapshot = buildWorkReportRows(scope, data);
  data.followups[0]!.state = "resolved";
  data.followups[0]!.revision = 2;
  expect(workReportFingerprint(scope, data)).not.toBe(fingerprint);
  expect(workReportCohortRows(snapshot.rows, "proposed")).toHaveLength(1);
  expect(buildWorkReportRows(scope, data).rows[0]?.state).toBe("resolved");
});
