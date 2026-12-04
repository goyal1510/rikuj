import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  homeEquipmentRepository as repository,
  homeEquipmentStore,
  homeEquipmentFor,
} from "../../apps/care/web/src/features/home-services/equipment-repository";
import {
  equipmentRepository,
  equipmentStore,
} from "../../apps/care/web/src/features/support/equipment-repository";
import { homeServiceStore } from "../../apps/care/web/src/features/home-services/service-repository";
import {
  homeEquipmentSchema,
  homeEquipmentGaps,
  type HomeEquipmentActivityInput,
} from "../../packages/contracts/care/src/home-equipment-view";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  source = {
    sourceName: "Equipment desk",
    sourceTimingText: "Original timing uncertain",
    evidence: "Supplied unit account",
  };
const input = {
  ...source,
  title: "Home Equipment Request",
  recipientContext: "Recipient supplied by requester",
  equipmentContext: "One unit, physical identity not established",
  locationContext: "Home area; exact access pending",
  scopeText: "Source-requested supply only",
  commercialContext: "No hire fee, deposit or payment evidenced",
};
const snapshots = [
  structuredClone(homeEquipmentStore.read()),
  structuredClone(equipmentStore.read()),
  structuredClone(homeServiceStore.read()),
] as const;
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  homeEquipmentStore.write(structuredClone(snapshots[0]));
  equipmentStore.write(structuredClone(snapshots[1]));
  homeServiceStore.write(structuredClone(snapshots[2]));
});
afterEach(() => vi.unstubAllGlobals());
function activity(
  kind: HomeEquipmentActivityInput["kind"],
  relatedActivityId?: string,
): HomeEquipmentActivityInput {
  return {
    ...source,
    kind,
    scopeText: "Supplied action and its limited meaning",
    unitContext: "Source-described unit; condition separately reported",
    custodyContext: "Named source sending/receiving person",
    relatedActivityId,
    documentIds: [],
  };
}
it("keeps unknown physical identity and independent supply possible without fake units, service or money", () => {
  const row = repository.record(input, context, "request");
  expect(row.equipmentId).toBeUndefined();
  expect(row.serviceId).toBeUndefined();
  expect(row.events).toEqual([]);
  expect(row).not.toHaveProperty("payment");
  expect(row).not.toHaveProperty("clinicallyReady");
});
it("links each recipient receipt to the specific delivery without interpreting dispatch or installation as receipt", () => {
  const row = repository.record(input, context, "request");
  repository.activity(
    row.publicId,
    activity("dispatch"),
    0,
    context,
    "dispatch",
  );
  const delivered = repository.activity(
      row.publicId,
      activity("delivery"),
      1,
      context,
      "delivery",
    ),
    delivery = delivered.events[1]!;
  repository.activity(
    row.publicId,
    activity("installation"),
    2,
    context,
    "install",
  );
  const unlinked = repository.activity(
    row.publicId,
    activity("receipt"),
    3,
    context,
    "unlinked",
  );
  expect(homeEquipmentGaps(unlinked)).toHaveLength(1);
  const received = repository.activity(
    row.publicId,
    activity("receipt", delivery.publicId),
    4,
    context,
    "receipt",
  );
  expect(homeEquipmentGaps(received)).toEqual([]);
  expect(received.events).toHaveLength(5);
  expect(() =>
    repository.activity(
      row.publicId,
      activity("receipt", delivered.events[0]!.publicId),
      5,
      context,
      "wrongbasis",
    ),
  ).toThrow("Delivery Account");
});
it("preserves pickup separately from returned receipt and never creates refund, stock or readiness", () => {
  const row = repository.record(input, context, "request"),
    picked = repository.activity(
      row.publicId,
      activity("pickup"),
      0,
      context,
      "pickup",
    );
  expect(homeEquipmentGaps(picked)[0]?.message).toContain(
    "No Linked Return Receipt",
  );
  const returned = repository.activity(
    row.publicId,
    activity("return_receipt", picked.events[0]!.publicId),
    1,
    context,
    "returned",
  );
  expect(homeEquipmentGaps(returned)).toEqual([]);
  expect(returned).not.toHaveProperty("refunded");
  expect(returned).not.toHaveProperty("availableForUse");
});
it("captures a known unit's identity/availability as a historical basis without changing its master", () => {
  const unit = equipmentRepository.record(
      {
        ...source,
        name: "Portable Equipment",
        identityContext: "Known physical unit without serial supplied",
        locationContext: "Equipment desk",
        custodianContext: "Savera",
      },
      context,
      "unit",
    ),
    before = structuredClone(equipmentStore.read()),
    row = repository.record(
      { ...input, equipmentId: unit.publicId, equipmentEventCount: 0 },
      context,
      "request",
    );
  repository.activity(
    row.publicId,
    activity("delivery"),
    0,
    context,
    "delivery",
  );
  expect(equipmentStore.read()).toEqual(before);
  equipmentRepository.activity(
    unit.publicId,
    {
      ...source,
      kind: "fault_report",
      scopeText: "Later source fault",
      documentIds: [],
    },
    0,
    context,
    "fault",
  );
  expect(homeEquipmentStore.read().rows[0]?.unitSnapshot?.availability).toBe(
    "Availability Not Established",
  );
  expect(() =>
    repository.record(
      { ...input, equipmentId: unit.publicId, equipmentEventCount: 0 },
      context,
      "stale",
    ),
  ).toThrow("Equipment Changed");
});
it("enforces clinic/duty boundaries and keeps standalone custody away from unassigned field accounts", () => {
  const row = repository.record(input, context, "request");
  expect(
    homeEquipmentFor(homeEquipmentStore.read(), {
      ...context,
      actorId: "doctor",
    }),
  ).toEqual([]);
  expect(
    homeEquipmentFor(homeEquipmentStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(() =>
    repository.record(input, { ...context, actorId: "doctor" }, "field-create"),
  ).toThrow();
  expect(() =>
    repository.activity(
      row.publicId,
      activity("use"),
      0,
      { ...context, actorId: "reception" },
      "wrongduty",
    ),
  ).toThrow();
});
it("preserves once-only retries, rejects stale counts and cross-request account links", () => {
  const row = repository.record(input, context, "request");
  expect(repository.record(input, context, "request")).toEqual(row);
  const saved = repository.activity(
    row.publicId,
    activity("delivery"),
    0,
    context,
    "delivery",
  );
  expect(
    repository.activity(
      row.publicId,
      activity("delivery"),
      0,
      context,
      "delivery",
    ),
  ).toEqual(saved);
  expect(() =>
    repository.activity(row.publicId, activity("receipt"), 0, context, "stale"),
  ).toThrow("Custody History Changed");
  const other = repository.record(
    { ...input, title: "Other Unit" },
    context,
    "other",
  );
  expect(() =>
    repository.activity(
      other.publicId,
      activity("receipt", saved.events[0]!.publicId),
      0,
      context,
      "cross",
    ),
  ).toThrow("Not In This Custody History");
  expect(() =>
    repository.activity(
      row.publicId,
      { ...activity("receipt"), documentIds: ["file"] },
      1,
      context,
      "file",
    ),
  ).toThrow();
});
it("rejects partial service/unit bases and unavailable associations instead of inventing missing identities", () => {
  for (const data of [
    { serviceVersion: 1 },
    { serviceEventCount: 0 },
    { serviceId: "unknown" },
    { equipmentId: "unknown" },
    { equipmentEventCount: 0 },
  ])
    expect(homeEquipmentSchema.safeParse({ ...input, ...data }).success).toBe(
      false,
    );
  expect(() =>
    repository.record(
      {
        ...input,
        serviceId: "unknown",
        serviceVersion: 1,
        serviceEventCount: 0,
      },
      context,
      "missing-service",
    ),
  ).toThrow("Service Changed");
  expect(() =>
    repository.record(
      { ...input, equipmentId: "unknown", equipmentEventCount: 0 },
      context,
      "missing-unit",
    ),
  ).toThrow("Equipment Changed");
});

it("shows linked supply to its current assigned field account while preserving the original service basis", () => {
  const state = structuredClone(homeServiceStore.read());
  const version = {
    ...source,
    arrangementId: "source-arrangement",
    arrangementVersion: 1,
    title: "Allocated Home Assessment",
    assignedActorId: "doctor",
    scopeText: "Assessment only",
    locationContext: "Source home context",
    timingContext: "Unknown exact timing",
    instructionContext: "Summary not reviewed",
    assignmentContext: "Assigned professional",
    version: 1,
    timeZone: "Asia/Kolkata",
    arrangementTitle: "Source Arrangement",
    assignedName: "Dr Nandini Rao",
    recordedAt: "2026-12-03T00:00:00Z",
    recordedBy: "administrator",
  };
  homeServiceStore.write({
    ...state,
    rows: [
      ...state.rows,
      {
        publicId: "SVR-HSV-SCOPE",
        organizationId: "savera",
        facilityId: "north",
        arrangementId: "source-arrangement",
        versions: [version],
        events: [],
      },
    ],
  });
  const row = repository.record(
    {
      ...input,
      serviceId: "SVR-HSV-SCOPE",
      serviceVersion: 1,
      serviceEventCount: 0,
    },
    context,
    "linked",
  );
  expect(
    homeEquipmentFor(homeEquipmentStore.read(), {
      ...context,
      actorId: "doctor",
    }).map((item) => item.publicId),
  ).toEqual([row.publicId]);
  repository.activity(
    row.publicId,
    activity("receipt"),
    0,
    { ...context, actorId: "doctor" },
    "own-receipt",
  );
  const current = homeServiceStore.read();
  homeServiceStore.write({
    ...current,
    rows: current.rows.map((item) =>
      item.publicId === "SVR-HSV-SCOPE"
        ? {
            ...item,
            versions: [
              ...item.versions,
              { ...version, version: 2, scopeText: "Later source scope" },
            ],
          }
        : item,
    ),
  });
  expect(homeEquipmentStore.read().rows[0]?.serviceVersion).toBe(1);
  expect(() =>
    repository.record(
      {
        ...input,
        serviceId: "SVR-HSV-SCOPE",
        serviceVersion: 1,
        serviceEventCount: 0,
      },
      context,
      "stale-basis",
    ),
  ).toThrow("Service Changed");
});

it("keeps standalone source equipment custody scoped without inventing a patient or service", () => {
  const row = repository.record(input, context, "nav-equipment");
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  expect(
    pageRegistry.match(`/home-services/equipment/${row.publicId}/detail`)?.key,
  ).toBe("home.equipmentLegacy");
  for (const key of [
    "home.equipmentDetail",
    "home.equipmentHistory",
    "home.equipmentActivity",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { supply: row.publicId },
      display,
    )!;
    expect(nav.sections.map((s) => s.title)).toEqual([
      "Overview",
      "Custody History",
    ]);
    expect(resolveWorkspaceRecord(nav, context)?.name).toBe(input.title);
    expect(
      resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
    ).toBeNull();
    expect(
      resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
    ).toBeNull();
    expect(
      resolveWorkspaceRecord({ ...nav, recordId: "missing" }, context),
    ).toBeNull();
  }
  expect(homeEquipmentStore.read().rows[0]!.events).toEqual([]);
});
