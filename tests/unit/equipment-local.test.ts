import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  equipmentStore,
  equipmentRepository,
  equipmentFor,
} from "../../apps/care/web/src/features/support/equipment-repository";
import { directoryStore } from "../../apps/care/web/src/features/directories/local-repository";
import { stockStore } from "../../apps/care/web/src/features/stock/local-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import {
  equipmentAvailability,
  equipmentActivitySchema,
  type EquipmentInput,
  type EquipmentActivityInput,
} from "../../packages/contracts/care/src/equipment-view";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  initial = structuredClone(equipmentStore.read());
const input: EquipmentInput = {
  name: "Consultation Device A",
  identityContext:
    "Physical unit described by source; manufacturer serial not supplied",
  locationContext: "Consulting Room 1",
  custodianContext: "Savera site custody; ownership evidence not supplied",
  sourceName: "Site Administrator",
  sourceTimingText: "Inventory description supplied this week",
  evidence: "Fictional equipment source",
};
const activity: EquipmentActivityInput = {
  kind: "work_report",
  scopeText: "Technician reports work; no availability decision",
  sourceName: "Service Technician",
  sourceTimingText: "Work reported on December 2; exact time unknown",
  evidence: "Fictional service report",
  documentIds: [],
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  equipmentStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
it("records a physical unit with uncertainty without inventing a serial or stock movement", () => {
  const stock = structuredClone(stockStore.read()),
    directory = structuredClone(directoryStore.read()),
    hospital = structuredClone(hospitalStore.read()),
    row = equipmentRepository.record(input, context, "unit");
  expect(row.serialNumber).toBeUndefined();
  expect(row.productId).toBeUndefined();
  expect(equipmentAvailability(row)).toBe("Availability Not Established");
  expect(stockStore.read()).toEqual(stock);
  expect(directoryStore.read()).toEqual(directory);
  expect(hospitalStore.read()).toEqual(hospital);
});
it("does not derive availability from service, verification, standby or custody evidence", () => {
  let row = equipmentRepository.record(input, context, "unit");
  for (const kind of [
    "work_report",
    "verification_report",
    "standby_report",
    "custody_report",
  ] as const)
    row = equipmentRepository.activity(
      row.publicId,
      { ...activity, kind },
      row.events.length,
      context,
      kind,
    );
  expect(equipmentAvailability(row)).toBe("Availability Not Established");
  expect(row.events).toHaveLength(4);
});
it("requires an explicit source availability and basis and flags newer faults until another statement", () => {
  let row = equipmentRepository.record(input, context, "unit");
  expect(
    equipmentActivitySchema.safeParse({
      ...activity,
      kind: "availability_statement",
    }).success,
  ).toBe(false);
  row = equipmentRepository.activity(
    row.publicId,
    {
      ...activity,
      kind: "availability_statement",
      sourceAvailability: "available",
      authorityContext: "Reported site decision; actual authority not verified",
    },
    0,
    context,
    "available",
  );
  expect(equipmentAvailability(row)).toBe("Source Reports Available");
  row = equipmentRepository.activity(
    row.publicId,
    { ...activity, kind: "fault_report" },
    1,
    context,
    "fault",
  );
  expect(equipmentAvailability(row)).toBe("Later Activity Needs Review");
  row = equipmentRepository.activity(
    row.publicId,
    { ...activity, kind: "verification_report" },
    2,
    context,
    "verify",
  );
  expect(equipmentAvailability(row)).toBe("Later Activity Needs Review");
  row = equipmentRepository.activity(
    row.publicId,
    {
      ...activity,
      kind: "availability_statement",
      sourceAvailability: "restricted",
      authorityContext: "New source statement limits reported use",
    },
    3,
    context,
    "restricted",
  );
  expect(equipmentAvailability(row)).toBe("Source Reports Restricted");
});
it("keeps source statements out of repair entries and rejects patient-document reuse", () => {
  expect(
    equipmentActivitySchema.safeParse({
      ...activity,
      sourceAvailability: "available",
    }).success,
  ).toBe(false);
  expect(
    equipmentActivitySchema.safeParse({
      ...activity,
      documentIds: ["PATIENT-DOC"],
    }).success,
  ).toBe(false);
});
it("replays one unit and activity without duplicates and rejects stale event counts", () => {
  const row = equipmentRepository.record(input, context, "unit");
  expect(equipmentRepository.record(input, context, "unit")).toEqual(row);
  const worked = equipmentRepository.activity(
    row.publicId,
    activity,
    0,
    context,
    "work",
  );
  expect(
    equipmentRepository.activity(row.publicId, activity, 0, context, "work"),
  ).toEqual(worked);
  expect(equipmentStore.read().rows).toHaveLength(1);
  expect(worked.events).toHaveLength(1);
  expect(() =>
    equipmentRepository.activity(
      row.publicId,
      { ...activity, kind: "verification_report" },
      0,
      context,
      "stale",
    ),
  ).toThrow("Equipment Changed");
});
it("rejects stale catalogue links, cross-site operations and non-operations actors", () => {
  expect(() =>
    equipmentRepository.record(
      { ...input, productId: "UNAVAILABLE", productRevision: 1 },
      context,
      "product",
    ),
  ).toThrow("Product Record Changed");
  const row = equipmentRepository.record(input, context, "unit");
  expect(
    equipmentFor(equipmentStore.read(), { ...context, facilityId: "hospital" }),
  ).toEqual([]);
  expect(() =>
    equipmentRepository.activity(
      row.publicId,
      activity,
      0,
      { ...context, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow("Not Found");
  expect(() =>
    equipmentRepository.record(
      input,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow("Not Available");
});

it("requires review of an earlier availability statement after any later check or clarification", () => {
  const original = equipmentRepository.record(input, context, "unit");
  for (const kind of [
    "verification_report",
    "standby_report",
    "clarification",
  ] as const) {
    const row = equipmentRepository.activity(
      original.publicId,
      {
        ...activity,
        kind: "availability_statement",
        sourceAvailability: "available",
        authorityContext: "Reported source decision",
      },
      equipmentStore.read().rows[0]!.events.length,
      context,
      "available-" + kind,
    );
    const later = equipmentRepository.activity(
      row.publicId,
      { ...activity, kind },
      row.events.length,
      context,
      "later-" + kind,
    );
    expect(equipmentAvailability(later)).toBe("Later Activity Needs Review");
  }
});

it("keeps physical-unit context independent from a current catalogue and later service account", () => {
  const first = equipmentRepository.record(input, context, "unit");
  equipmentRepository.activity(first.publicId, activity, 0, context, "work");
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "support.equipmentCatalogue",
    { unit: first.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    "Consultation Device A",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(nav.sections.map((s) => s.key)).toEqual([
    "support.equipmentUnit",
    "support.equipmentOriginal",
    "support.equipmentCatalogue",
    "support.equipmentHistory",
  ]);
  expect(recordContextSources.equipment_unit).toEqual([equipmentStore]);
  const saved = equipmentStore.read().rows[0]!;
  expect(saved.identityContext).toBe(first.identityContext);
  expect(saved.locationContext).toBe(first.locationContext);
  expect(saved.serialNumber).toBeUndefined();
  expect(saved.productId).toBeUndefined();
});
