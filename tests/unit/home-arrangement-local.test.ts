import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  homeArrangementRepository as arrangements,
  homeArrangementStore,
  homeArrangementsFor,
} from "../../apps/care/web/src/features/home-services/arrangement-repository";
import {
  homeRequestRepository as requests,
  homeRequestStore,
} from "../../apps/care/web/src/features/home-services/request-repository";
import {
  homeArrangementSchema,
  type HomeArrangementInput,
} from "../../packages/contracts/care/src/home-arrangement-view";
import { performedWorkStore } from "../../apps/care/web/src/features/clinical/performed-work-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const source = {
  sourceName: "Home service desk",
  sourceTimingText: "Original date not supplied",
  evidence: "Source account only",
};
const requestInitial = structuredClone(homeRequestStore.read()),
  arrangementInitial = structuredClone(homeArrangementStore.read());
const patientInitial = structuredClone(patientStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  patientStore.write(structuredClone(patientInitial));
  homeRequestStore.write(structuredClone(requestInitial));
  homeArrangementStore.write(structuredClone(arrangementInitial));
});
afterEach(() => vi.unstubAllGlobals());
function request(accepted = true) {
  const row = requests.record(
    {
      ...source,
      title: "Home assessment",
      patientId: "SVR-PAT-00000001",
      patientContext: "Local patient",
      requesterContext: "Self request",
      requestedService: "Initial assessment enquiry",
      locationContext: "Address to confirm",
      timingContext: "Next week",
      instructionContext: "Packet pending",
      receivingTeam: "Home team",
    },
    context,
    crypto.randomUUID(),
  );
  if (!accepted) return row;
  return requests.activity(
    row.publicId,
    {
      ...source,
      kind: "acceptance_account",
      scopeText: "Assessment coordination only",
      responsibleContext: "Home team",
      instructionContext: "No clinical review asserted",
      documentIds: [],
    },
    0,
    context,
    crypto.randomUUID(),
  );
}
function input(id: string, count = 1): HomeArrangementInput {
  return {
    ...source,
    requestId: id,
    requestEventCount: count,
    title: "Initial Home Assessment Arrangement",
    accountKind: "proposed",
    partiesContext: "Patient and operator; payer separate",
    serviceScope: "Assessment only",
    careResponsibility: "Receiving clinical team scope not delegated",
    locationContext: "Jaipur, address not yet confirmed",
    timingContext: "Next week; no appointment",
    instructionContext: "Packet received not reviewed",
    staffingContext: "No individual allocated",
    payerContext: "Self-pay enquiry",
    commercialContext: "Price not agreed",
    equipmentContext: "No equipment supply agreed",
    documentIds: [],
  };
}
it("blocks a new arrangement until a scoped request acceptance is actually recorded", () => {
  const row = request(false);
  expect(() =>
    arrangements.save(input(row.publicId, 0), context, "blocked"),
  ).toThrow("Acceptance Account First");
  expect(homeArrangementStore.read().rows).toHaveLength(0);
});
it("captures exact request decision basis without creating attendance, clinical work or a hospital stay", () => {
  const clinical = structuredClone(performedWorkStore.read()),
    hospital = structuredClone(hospitalStore.read()),
    row = request(),
    saved = arrangements.save(input(row.publicId), context, "save");
  expect(saved.versions[0]?.requestDecisionSnapshot?.publicId).toBe(
    row.events[0]?.publicId,
  );
  expect(saved.versions[0]?.patientName).toBeTruthy();
  expect(saved.versions[0]?.effectiveFrom).toBeUndefined();
  expect(saved).not.toHaveProperty("scheduled");
  expect(performedWorkStore.read()).toEqual(clinical);
  expect(hospitalStore.read()).toEqual(hospital);
});
it("replays one save and rejects a reused receipt with changed scope", () => {
  const row = request(),
    data = input(row.publicId),
    saved = arrangements.save(data, context, "same");
  expect(arrangements.save(data, context, "same")).toEqual(saved);
  expect(homeArrangementStore.read().rows).toHaveLength(1);
  expect(() =>
    arrangements.save({ ...data, title: "Changed" }, context, "same"),
  ).toThrow("Different Changes");
});
it("retains earlier scope and acceptance snapshot after a later withdrawal and explicit source-end revision", () => {
  const row = request(),
    data = input(row.publicId),
    saved = arrangements.save(data, context, "save");
  requests.activity(
    row.publicId,
    {
      ...source,
      kind: "withdrawal",
      scopeText: "Patient cancelled assessment enquiry",
      responsibleContext: "Home team",
      instructionContext: "No work performed",
      documentIds: [],
    },
    1,
    context,
    "withdraw",
  );
  expect(saved.versions[0]?.requestDecisionSnapshot?.kind).toBe(
    "acceptance_account",
  );
  expect(() =>
    arrangements.save(data, context, "stale-request", {
      id: saved.publicId,
      expectedVersion: 1,
      reason: "Source ended",
    }),
  ).toThrow("Request Changed");
  const ended = arrangements.save(
    {
      ...data,
      requestEventCount: 2,
      accountKind: "ended",
      serviceScope: "Proposed work not started; source end reported",
    },
    context,
    "end",
    {
      id: saved.publicId,
      expectedVersion: 1,
      reason: "Later withdrawal supplied",
    },
  );
  expect(ended.versions).toHaveLength(2);
  expect(ended.versions[0]).toEqual(saved.versions[0]);
  expect(ended.versions[1]?.requestDecisionSnapshot?.kind).toBe("withdrawal");
  expect(() =>
    arrangements.save(
      { ...data, requestEventCount: 2 },
      context,
      "another-new",
    ),
  ).toThrow("Acceptance Account First");
});
it("requires a reason, rejects stale revisions and keeps a request association immutable", () => {
  const row = request(),
    data = input(row.publicId),
    saved = arrangements.save(data, context, "save");
  expect(() =>
    arrangements.save(data, context, "no-reason", {
      id: saved.publicId,
      expectedVersion: 1,
      reason: " ",
    }),
  ).toThrow("Change Reason");
  arrangements.save({ ...data, accountKind: "agreed" }, context, "revise", {
    id: saved.publicId,
    expectedVersion: 1,
    reason: "Agreed source scope",
  });
  expect(() =>
    arrangements.save(data, context, "stale", {
      id: saved.publicId,
      expectedVersion: 1,
      reason: "Old editor",
    }),
  ).toThrow("Record Changed");
  const another = request();
  expect(() =>
    arrangements.save(input(another.publicId), context, "move", {
      id: saved.publicId,
      expectedVersion: 2,
      reason: "Move",
    }),
  ).toThrow("Different Request");
});
it("keeps source reference pairs, civil periods and files honest without inventing exact dates", () => {
  const data = input("request");
  expect(homeArrangementSchema.parse(data).effectiveFrom).toBeUndefined();
  expect(
    homeArrangementSchema.safeParse({ ...data, sourceReference: "Contract-A" })
      .success,
  ).toBe(false);
  expect(
    homeArrangementSchema.safeParse({
      ...data,
      effectiveFrom: "2026-12-10",
      effectiveThrough: "2026-12-01",
    }).success,
  ).toBe(false);
  expect(
    homeArrangementSchema.safeParse({ ...data, effectiveFrom: "2026-02-30" })
      .success,
  ).toBe(false);
  expect(
    homeArrangementSchema.safeParse({ ...data, documentIds: ["fake-file"] })
      .success,
  ).toBe(false);
});
it("rejects unavailable clinic, patient and staff-duty boundaries", () => {
  const row = request(),
    data = input(row.publicId),
    saved = arrangements.save(data, context, "save");
  for (const other of [
    { ...context, facilityId: "hospital" },
    { ...context, organizationId: "riverbend", facilityId: "riverbend" },
  ]) {
    expect(homeArrangementsFor(homeArrangementStore.read(), other)).toEqual([]);
    expect(() => arrangements.save(data, other, crypto.randomUUID())).toThrow();
  }
  expect(() =>
    arrangements.save(data, { ...context, actorId: "doctor" }, "doctor"),
  ).toThrow();
  expect(() => arrangements.save(input("missing"), context, "missing")).toThrow(
    "Request Not Found",
  );
  expect(homeArrangementStore.read().rows[0]?.publicId).toBe(saved.publicId);
});

it("keeps arrangement versions and their original request within one record context", () => {
  const root = request();
  const row = arrangements.save(input(root.publicId), context, "navigation");
  const before = structuredClone(homeArrangementStore.read());
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  expect(
    pageRegistry.build("home.arrangement", { arrangement: row.publicId }),
  ).toBe(`/home-services/arrangements/${row.publicId}`);
  expect(
    pageRegistry.match(`/home-services/arrangements/${row.publicId}/detail`)
      ?.key,
  ).toBe("home.arrangementLegacy");
  for (const key of [
    "home.arrangement",
    "home.arrangementBasis",
    "home.arrangementVersions",
    "home.arrangementEdit",
    "home.arrangementServiceNew",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { arrangement: row.publicId },
      display,
    )!;
    expect(nav.sections.map((s) => s.title)).toEqual([
      "Overview",
      "Request Basis",
      "Version History",
    ]);
    expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
      row.versions[0]!.title,
    );
    expect(
      resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
    ).toBeNull();
    expect(
      resolveWorkspaceRecord({ ...nav, recordId: "missing" }, context),
    ).toBeNull();
  }
  expect(homeArrangementStore.read()).toEqual(before);
  homeRequestStore.write({ ...homeRequestStore.read(), rows: [] });
  const nav = pageRegistry.recordNavigation(
    "home.arrangement",
    { arrangement: row.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
});

it("retains arrangement versions but hides patient-linked context outside the current clinic", () => {
  const row = request(),
    saved = arrangements.save(input(row.publicId), context, "scoped"),
    history = structuredClone(homeArrangementStore.read());
  patientStore.update((state) => ({
    ...state,
    patients: state.patients.map((patient) =>
      patient.publicId === saved.versions[0]!.patientId
        ? { ...patient, facilityIds: ["hospital"] }
        : patient,
    ),
  }));
  expect(homeArrangementsFor(homeArrangementStore.read(), context)).toEqual([]);
  expect(homeArrangementStore.read()).toEqual(history);
});
