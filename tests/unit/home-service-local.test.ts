import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  homeServiceRepository as services,
  homeServiceStore,
  homeServicesFor,
} from "../../apps/care/web/src/features/home-services/service-repository";
import {
  homeArrangementRepository as arrangements,
  homeArrangementStore,
} from "../../apps/care/web/src/features/home-services/arrangement-repository";
import {
  homeRequestRepository as requests,
  homeRequestStore,
} from "../../apps/care/web/src/features/home-services/request-repository";
import {
  homeServiceSchema,
  homeServiceAssignmentAccount,
  type HomeServiceInput,
  type HomeServiceActivityInput,
} from "../../packages/contracts/care/src/home-service-view";
import { performedWorkStore } from "../../apps/care/web/src/features/clinical/performed-work-repository";
const coordinator = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  doctor = { ...coordinator, actorId: "doctor" };
const source = {
  sourceName: "Home coordination source",
  sourceTimingText: "Exact source time unknown",
  evidence: "Fictional operating account",
};
const initial = [
  structuredClone(homeRequestStore.read()),
  structuredClone(homeArrangementStore.read()),
  structuredClone(homeServiceStore.read()),
] as const;
const patientsInitial = structuredClone(patientStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  patientStore.write(structuredClone(patientsInitial));
  homeRequestStore.write(structuredClone(initial[0]));
  homeArrangementStore.write(structuredClone(initial[1]));
  homeServiceStore.write(structuredClone(initial[2]));
});
afterEach(() => vi.unstubAllGlobals());
function setup(agreed = true, patientId?: string) {
  const request = requests.record(
    {
      ...source,
      title: "Home support",
      patientId,
      patientContext: "Source subject",
      requesterContext: "Self enquiry",
      requestedService: "Initial assessment",
      locationContext: "Source home address",
      timingContext: "Next week",
      instructionContext: "Supplied summary not reviewed",
      receivingTeam: "Home team",
    },
    coordinator,
    "request",
  );
  requests.activity(
    request.publicId,
    {
      ...source,
      kind: "acceptance_account",
      scopeText: "Assessment only",
      responsibleContext: "Home team",
      instructionContext: "Clinical review separate",
      documentIds: [],
    },
    0,
    coordinator,
    "accept",
  );
  return arrangements.save(
    {
      ...source,
      requestId: request.publicId,
      requestEventCount: 1,
      title: "Assessment Arrangement",
      accountKind: agreed ? "agreed" : "proposed",
      partiesContext: "Patient and operator",
      serviceScope: "Initial assessment only",
      careResponsibility: "Named team; competence reviewed separately",
      locationContext: "Jaipur",
      timingContext: "Next week",
      instructionContext: "Source summary",
      staffingContext: "Staff allocation separate",
      payerContext: "Purchaser not yet confirmed",
      commercialContext: "No payment agreed",
      equipmentContext: "No equipment agreed",
      documentIds: [],
    },
    coordinator,
    "arrange",
  );
}
function input(arrangementId: string): HomeServiceInput {
  return {
    ...source,
    arrangementId,
    arrangementVersion: 1,
    title: "Initial Home Assessment",
    assignedActorId: "doctor",
    scopeText: "Initial assessment coordination",
    locationContext: "Source home access details",
    timingContext: "Planned December 4; not actual attendance",
    plannedFromDate: "2026-12-04",
    plannedFromTime: "10:00",
    plannedThroughDate: "2026-12-04",
    plannedThroughTime: "11:00",
    instructionContext: "Source summary not independently reviewed",
    assignmentContext:
      "Named person allocated; acceptance and clinical authority separate",
  };
}
function activity(
  kind: HomeServiceActivityInput["kind"],
): HomeServiceActivityInput {
  return {
    ...source,
    kind,
    scopeText: "Attributable contribution and its limits",
    remainingContext: "Pending work retained with named next team",
    documentIds: [],
  };
}
it("requires source agreement and current request acceptance instead of treating an enquiry as allocated care", () => {
  const arrangement = setup(false);
  expect(() =>
    services.save(input(arrangement.publicId), coordinator, "plan"),
  ).toThrow("Source Agreement Account");
  expect(homeServiceStore.read().rows).toHaveLength(0);
});
it("places one allocation in only the assigned person's scoped work without creating clinical work", () => {
  const clinical = structuredClone(performedWorkStore.read()),
    arrangement = setup(),
    saved = services.save(input(arrangement.publicId), coordinator, "plan");
  expect(
    homeServicesFor(homeServiceStore.read(), doctor).map((row) => row.publicId),
  ).toEqual([saved.publicId]);
  expect(
    homeServicesFor(homeServiceStore.read(), {
      ...doctor,
      actorId: "reception",
    }),
  ).toEqual([]);
  expect(
    homeServicesFor(homeServiceStore.read(), {
      ...doctor,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(homeServiceAssignmentAccount(saved)).toBeUndefined();
  expect(saved.versions[0]?.timeZone).toBe("Asia/Kolkata");
  expect(performedWorkStore.read()).toEqual(clinical);
});
it("requires the current assignee's acceptance and preserves arrival, interrupted work and departure as distinct accounts", () => {
  const arrangement = setup(),
    saved = services.save(input(arrangement.publicId), coordinator, "plan");
  expect(() =>
    services.activity(
      saved.publicId,
      activity("arrival"),
      1,
      0,
      doctor,
      "early",
    ),
  ).toThrow("Accept The Current Assignment");
  expect(() =>
    services.activity(
      saved.publicId,
      activity("assignment_accepted"),
      1,
      0,
      coordinator,
      "impersonate",
    ),
  ).toThrow("Currently Assigned Person");
  services.activity(
    saved.publicId,
    activity("assignment_accepted"),
    1,
    0,
    doctor,
    "accept",
  );
  services.activity(
    saved.publicId,
    activity("arrival"),
    1,
    1,
    doctor,
    "arrive",
  );
  services.activity(
    saved.publicId,
    activity("interrupted"),
    1,
    2,
    doctor,
    "interrupt",
  );
  const departed = services.activity(
    saved.publicId,
    activity("departure"),
    1,
    3,
    doctor,
    "depart",
  );
  expect(departed.events.map((event) => event.kind)).toEqual([
    "assignment_accepted",
    "arrival",
    "interrupted",
    "departure",
  ]);
  expect(departed).not.toHaveProperty("clinicalWorkCompleted");
  expect(departed).not.toHaveProperty("billed");
});
it("does not undo completed accounts when allocation is revised and requires acceptance for the new version", () => {
  const arrangement = setup(),
    data = input(arrangement.publicId),
    saved = services.save(data, coordinator, "plan");
  services.activity(
    saved.publicId,
    activity("assignment_accepted"),
    1,
    0,
    doctor,
    "accept",
  );
  services.activity(
    saved.publicId,
    activity("service_account"),
    1,
    1,
    doctor,
    "work",
  );
  const changed = services.save(
    {
      ...data,
      scopeText: "Revised future scope, not a rewritten performed event",
    },
    coordinator,
    "revision",
    {
      id: saved.publicId,
      expectedVersion: 1,
      reason: "Later source instruction",
    },
  );
  expect(changed.events[1]?.serviceVersion).toBe(1);
  expect(homeServiceAssignmentAccount(changed)).toBeUndefined();
  expect(() =>
    services.activity(saved.publicId, activity("arrival"), 1, 2, doctor, "old"),
  ).toThrow("Service Changed");
  expect(() =>
    services.activity(
      saved.publicId,
      activity("arrival"),
      2,
      2,
      doctor,
      "unaccepted",
    ),
  ).toThrow("Accept The Current Assignment");
});
it("keeps cancellation sticky within its allocation version rather than allowing accept via a later decline", () => {
  const arrangement = setup(),
    saved = services.save(input(arrangement.publicId), coordinator, "plan");
  services.activity(
    saved.publicId,
    activity("cancellation"),
    1,
    0,
    coordinator,
    "cancel",
  );
  services.activity(
    saved.publicId,
    activity("assignment_declined"),
    1,
    1,
    doctor,
    "decline",
  );
  expect(() =>
    services.activity(
      saved.publicId,
      activity("assignment_accepted"),
      1,
      2,
      doctor,
      "accept",
    ),
  ).toThrow("Cancelled Allocation");
});
it("preserves retries once, rejects stale source versions and unavailable assignees", () => {
  const arrangement = setup(),
    data = input(arrangement.publicId),
    saved = services.save(data, coordinator, "save");
  expect(services.save(data, coordinator, "save")).toEqual(saved);
  expect(() =>
    services.save(
      { ...data, assignedActorId: "nurse" },
      coordinator,
      "unavailable",
    ),
  ).toThrow("Assigned Person Is Unavailable");
  expect(() =>
    services.save({ ...data, arrangementVersion: 2 }, coordinator, "oldbasis"),
  ).toThrow("Arrangement Changed");
  expect(() => services.save(data, doctor, "wrongduty")).toThrow();
  const accepted = services.activity(
    saved.publicId,
    activity("assignment_accepted"),
    1,
    0,
    doctor,
    "accept",
  );
  expect(
    services.activity(
      saved.publicId,
      activity("assignment_accepted"),
      1,
      0,
      doctor,
      "accept",
    ),
  ).toEqual(accepted);
  expect(() =>
    services.activity(
      saved.publicId,
      activity("arrival"),
      1,
      0,
      doctor,
      "stale",
    ),
  ).toThrow("Service Changed");
});
it("retains unknown planned times, supports overnight date ranges and rejects impossible date/time combinations", () => {
  const data = input("arrangement");
  expect(
    homeServiceSchema.safeParse({
      ...data,
      plannedFromDate: undefined,
      plannedFromTime: undefined,
      plannedThroughDate: undefined,
      plannedThroughTime: undefined,
    }).success,
  ).toBe(true);
  expect(
    homeServiceSchema.safeParse({
      ...data,
      plannedFromTime: "23:00",
      plannedThroughDate: "2026-12-05",
      plannedThroughTime: "01:00",
    }).success,
  ).toBe(true);
  for (const change of [
    { plannedFromDate: undefined },
    { plannedFromTime: "25:00" },
    { plannedThroughDate: "2026-12-03" },
    { plannedThroughTime: "09:00" },
  ])
    expect(homeServiceSchema.safeParse({ ...data, ...change }).success).toBe(
      false,
    );
});
it("blocks allocation after request withdrawal without deleting the earlier agreement", () => {
  const arrangement = setup();
  requests.activity(
    arrangement.requestId,
    {
      ...source,
      kind: "withdrawal",
      scopeText: "Request withdrawn",
      responsibleContext: "Home team",
      instructionContext: "No new care",
      documentIds: [],
    },
    1,
    coordinator,
    "withdraw",
  );
  expect(() =>
    services.save(input(arrangement.publicId), coordinator, "plan"),
  ).toThrow("Current Request Acceptance");
  expect(homeArrangementStore.read().rows[0]?.versions).toHaveLength(1);
});

it("returns coordinators and the assigned person to their respective authorised queues", () => {
  const arrangement = setup();
  const row = services.save(
    input(arrangement.publicId),
    coordinator,
    "navigation",
  );
  const display = (actor: string) => ({
    capabilities: displayCapabilities(actor),
    modules: enabledModules(coordinator.facilityId),
  });
  expect(
    pageRegistry.match(`/home-services/services/${row.publicId}/detail`)?.key,
  ).toBe("home.serviceLegacy");
  for (const key of [
    "home.service",
    "home.serviceHistory",
    "home.serviceVersions",
    "home.serviceActivity",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { service: row.publicId },
      display(coordinator.actorId),
    )!;
    expect(nav.sections.map((s) => s.title)).toEqual([
      "Overview",
      "Service History",
      "Allocation History",
    ]);
    expect(nav.directory?.href).toBe("/home-services/schedule");
    expect(resolveWorkspaceRecord(nav, coordinator)?.name).toBe(
      row.versions[0]!.title,
    );
    const own = pageRegistry.recordNavigation(
      key,
      { service: row.publicId },
      display(doctor.actorId),
    )!;
    expect(own.directory?.href).toBe("/home-services/my-work");
    expect(resolveWorkspaceRecord(own, doctor)?.name).toBe(
      row.versions[0]!.title,
    );
    expect(
      resolveWorkspaceRecord(own, { ...coordinator, actorId: "nurse" }),
    ).toBeNull();
    expect(
      resolveWorkspaceRecord(nav, { ...coordinator, facilityId: "hospital" }),
    ).toBeNull();
  }
  expect(homeServiceStore.read().rows[0]!.events).toEqual([]);
});

it("preserves allocated service history while hiding a known linked patient outside the active clinic", () => {
  const arrangement = setup(true, "SVR-PAT-00000001"),
    saved = services.save(
      input(arrangement.publicId),
      coordinator,
      "scope-service",
    ),
    before = structuredClone(homeServiceStore.read());
  expect(
    homeServicesFor(homeServiceStore.read(), doctor).map((row) => row.publicId),
  ).toContain(saved.publicId);
  patientStore.update((state) => ({
    ...state,
    patients: state.patients.map((patient) =>
      patient.publicId === saved.versions[0]!.patientId
        ? { ...patient, facilityIds: ["hospital"] }
        : patient,
    ),
  }));
  expect(homeServicesFor(homeServiceStore.read(), doctor)).toEqual([]);
  expect(homeServiceStore.read()).toEqual(before);
});
