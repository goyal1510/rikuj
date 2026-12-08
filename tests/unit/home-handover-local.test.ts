import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  homeHandoverRepository as handovers,
  homeHandoverStore,
  homeHandoversFor,
} from "../../apps/care/web/src/features/home-services/handover-repository";
import {
  homeServiceRepository as services,
  homeServiceStore,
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
  homeHandoverLabel,
  homeHandoverPending,
  type HomeHandoverActivityInput,
} from "../../packages/contracts/care/src/home-handover-view";
const coordinator = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  doctor = { ...coordinator, actorId: "doctor" },
  source = {
    sourceName: "Source team",
    sourceTimingText: "Original time unknown",
    evidence: "Local operating account",
  };
const snapshots = [
  structuredClone(homeRequestStore.read()),
  structuredClone(homeArrangementStore.read()),
  structuredClone(homeServiceStore.read()),
  structuredClone(homeHandoverStore.read()),
] as const;
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  homeRequestStore.write(structuredClone(snapshots[0]));
  homeArrangementStore.write(structuredClone(snapshots[1]));
  homeServiceStore.write(structuredClone(snapshots[2]));
  homeHandoverStore.write(structuredClone(snapshots[3]));
});
afterEach(() => vi.unstubAllGlobals());
function setup() {
  const request = requests.record(
    {
      ...source,
      title: "Home assessment",
      patientContext: "Source subject",
      requesterContext: "Self",
      requestedService: "Assessment",
      locationContext: "Jaipur",
      timingContext: "Later",
      instructionContext: "Source summary",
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
      scopeText: "Scoped acceptance",
      responsibleContext: "Home team",
      instructionContext: "Review separate",
      documentIds: [],
    },
    0,
    coordinator,
    "accept",
  );
  const arrangement = arrangements.save(
    {
      ...source,
      requestId: request.publicId,
      requestEventCount: 1,
      title: "Assessment arrangement",
      accountKind: "agreed",
      partiesContext: "Source patient",
      serviceScope: "Initial assessment",
      careResponsibility: "Named team",
      locationContext: "Jaipur",
      timingContext: "Next week",
      instructionContext: "Packet review pending",
      staffingContext: "Named allocation later",
      payerContext: "Unknown",
      commercialContext: "No money agreed",
      equipmentContext: "No supply agreed",
      documentIds: [],
    },
    coordinator,
    "arrangement",
  );
  return services.save(
    {
      ...source,
      arrangementId: arrangement.publicId,
      arrangementVersion: 1,
      title: "Allocated assessment",
      assignedActorId: "doctor",
      scopeText: "Assessment only",
      locationContext: "Home address to confirm",
      timingContext: "Unknown exact day",
      instructionContext: "Source summary",
      assignmentContext: "Own acceptance separate",
    },
    coordinator,
    "service",
  );
}
function input(serviceId: string) {
  return {
    ...source,
    serviceId,
    serviceVersion: 1,
    serviceEventCount: 0,
    receiverActorId: "administrator",
    title: "Confirm Home Access",
    scopeText: "Confirm supplied access context only",
    remainingContext: "No accepted next work or attendance yet",
  };
}
function activity(
  kind: HomeHandoverActivityInput["kind"],
): HomeHandoverActivityInput {
  return {
    ...source,
    kind,
    scopeText: "Own attributed response",
    remainingContext: "Remaining scope described separately",
    documentIds: [],
  };
}
it("creates a pending handover without acceptance or changing the original service", () => {
  const service = setup(),
    before = structuredClone(homeServiceStore.read()),
    saved = handovers.record(input(service.publicId), doctor, "handover");
  expect(homeHandoverLabel(saved)).toBe("Awaiting Receiver");
  expect(saved.events).toEqual([]);
  expect(saved.serviceScopeSnapshot).toBe(service.versions[0]?.scopeText);
  expect(saved.serviceVersion).toBe(1);
  expect(homeServiceStore.read()).toEqual(before);
});
it("requires the named receiver's own acceptance before progress/completion", () => {
  const service = setup(),
    saved = handovers.record(input(service.publicId), doctor, "handover");
  expect(() =>
    handovers.activity(
      saved.publicId,
      activity("accepted"),
      0,
      doctor,
      "impersonate",
    ),
  ).toThrow("Named Receiver");
  expect(() =>
    handovers.activity(
      saved.publicId,
      activity("completed"),
      0,
      coordinator,
      "premature",
    ),
  ).toThrow("Accept The Handover");
  handovers.activity(
    saved.publicId,
    activity("accepted"),
    0,
    coordinator,
    "accept",
  );
  const progress = handovers.activity(
    saved.publicId,
    activity("progress"),
    1,
    coordinator,
    "progress",
  );
  expect(homeHandoverLabel(progress)).toBe("Accepted — Work Pending");
  const completed = handovers.activity(
    saved.publicId,
    activity("completed"),
    2,
    coordinator,
    "complete",
  );
  expect(homeHandoverLabel(completed)).toBe("Completion Recorded");
  expect(homeHandoverPending(completed)).toBe(false);
  expect(completed.events.map((event) => event.kind)).toEqual([
    "accepted",
    "progress",
    "completed",
  ]);
});
it("keeps sender withdrawal distinct from accepted receiver responsibility", () => {
  const service = setup(),
    saved = handovers.record(input(service.publicId), doctor, "handover");
  handovers.activity(
    saved.publicId,
    activity("accepted"),
    0,
    coordinator,
    "accept",
  );
  const withdrawn = handovers.activity(
    saved.publicId,
    activity("withdrawal"),
    1,
    doctor,
    "withdraw",
  );
  expect(homeHandoverLabel(withdrawn)).toBe("Accepted — Work Pending");
  expect(homeHandoverPending(withdrawn)).toBe(true);
  expect(withdrawn.events).toHaveLength(2);
  expect(() =>
    handovers.activity(
      saved.publicId,
      activity("withdrawal"),
      2,
      coordinator,
      "wrong-sender",
    ),
  ).toThrow("Only The Sender");
});
it("retains decline/clarification history without inventing cover or clinical service", () => {
  const service = setup(),
    saved = handovers.record(input(service.publicId), doctor, "handover");
  handovers.activity(
    saved.publicId,
    activity("declined"),
    0,
    coordinator,
    "decline",
  );
  const clarified = handovers.activity(
    saved.publicId,
    activity("clarification"),
    1,
    doctor,
    "clarify",
  );
  expect(homeHandoverLabel(clarified)).toBe("Decline Recorded");
  expect(homeServiceStore.read().rows[0]?.events).toEqual([]);
  expect(clarified).not.toHaveProperty("coverAssigned");
});
it("preserves replay and rejects stale activity counts and changed payload keys", () => {
  const service = setup(),
    data = input(service.publicId),
    saved = handovers.record(data, doctor, "handover");
  expect(handovers.record(data, doctor, "handover")).toEqual(saved);
  expect(() =>
    handovers.record({ ...data, title: "Different" }, doctor, "handover"),
  ).toThrow("Different Changes");
  const accepted = handovers.activity(
    saved.publicId,
    activity("accepted"),
    0,
    coordinator,
    "accept",
  );
  expect(
    handovers.activity(
      saved.publicId,
      activity("accepted"),
      0,
      coordinator,
      "accept",
    ),
  ).toEqual(accepted);
  expect(() =>
    handovers.activity(
      saved.publicId,
      activity("progress"),
      0,
      coordinator,
      "stale",
    ),
  ).toThrow("Handover Changed");
});
it("rejects cross-clinic, unrelated worker, self receiver, stale source and file associations", () => {
  const service = setup(),
    data = input(service.publicId),
    saved = handovers.record(data, doctor, "handover");
  expect(
    homeHandoversFor(homeHandoverStore.read(), {
      ...doctor,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(
    homeHandoversFor(homeHandoverStore.read(), {
      ...doctor,
      actorId: "reception",
    }),
  ).toEqual([]);
  expect(() =>
    handovers.record({ ...data, receiverActorId: "doctor" }, doctor, "self"),
  ).toThrow("Another Receiver");
  expect(() =>
    handovers.record(
      { ...data, receiverActorId: "nurse" },
      doctor,
      "wrong-site",
    ),
  ).toThrow("Receiver Is Unavailable");
  expect(() =>
    handovers.record({ ...data, serviceVersion: 2 }, doctor, "version"),
  ).toThrow("Service Changed");
  expect(() =>
    handovers.record({ ...data, serviceEventCount: 1 }, doctor, "source"),
  ).toThrow("Service Changed");
  expect(() =>
    handovers.activity(
      saved.publicId,
      { ...activity("accepted"), documentIds: ["file"] },
      0,
      coordinator,
      "file",
    ),
  ).toThrow();
});
it("retains the exact earlier allocation basis after a later version changes and rejects reopening completed work by acceptance", () => {
  const service = setup(),
    saved = handovers.record(input(service.publicId), doctor, "handover"),
    version = service.versions[0]!;
  services.save(
    {
      ...source,
      arrangementId: version.arrangementId,
      arrangementVersion: version.arrangementVersion,
      title: version.title,
      assignedActorId: version.assignedActorId,
      scopeText: "Later coordination scope",
      locationContext: version.locationContext,
      timingContext: version.timingContext,
      instructionContext: version.instructionContext,
      assignmentContext: version.assignmentContext,
    },
    coordinator,
    "revision",
    { id: service.publicId, expectedVersion: 1, reason: "Later source" },
  );
  expect(homeHandoverStore.read().rows[0]?.serviceScopeSnapshot).toBe(
    "Assessment only",
  );
  handovers.activity(
    saved.publicId,
    activity("accepted"),
    0,
    coordinator,
    "accept",
  );
  handovers.activity(
    saved.publicId,
    activity("completed"),
    1,
    coordinator,
    "complete",
  );
  expect(() =>
    handovers.activity(
      saved.publicId,
      activity("accepted"),
      2,
      coordinator,
      "reopen",
    ),
  ).toThrow("New Handover");
});

it("keeps an authorised handover readable independently of current service visibility", () => {
  const service = setup();
  const row = handovers.record(input(service.publicId), doctor, "nav-handover");
  const display = {
    capabilities: displayCapabilities(coordinator.actorId),
    modules: enabledModules(coordinator.facilityId),
  };
  expect(
    pageRegistry.match(`/home-services/handovers/${row.publicId}/detail`)?.key,
  ).toBe("home.handoverLegacy");
  for (const key of [
    "home.handover",
    "home.handoverHistory",
    "home.handoverActivity",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { handover: row.publicId },
      display,
    )!;
    expect(nav.sections.map((s) => s.title)).toEqual([
      "Overview",
      "Response History",
    ]);
    expect(resolveWorkspaceRecord(nav, coordinator)?.name).toBe(row.title);
    expect(resolveWorkspaceRecord(nav, doctor)?.name).toBe(row.title);
    expect(
      resolveWorkspaceRecord(nav, { ...coordinator, actorId: "nurse" }),
    ).toBeNull();
    expect(
      resolveWorkspaceRecord(nav, { ...coordinator, facilityId: "hospital" }),
    ).toBeNull();
  }
  homeServiceStore.write({ ...homeServiceStore.read(), rows: [] });
  const nav = pageRegistry.recordNavigation(
    "home.handoverHistory",
    { handover: row.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, doctor)?.name).toBe(row.title);
  expect(homeHandoverStore.read().rows[0]!.events).toEqual([]);
});

it("projects the same home-service and handover into personal and lead work without source mutation", async () => {
  const { homeWorkRows, personalHomeWork } =
    await import("../../apps/care/web/src/features/home-services/work-projection");
  const service = setup();
  const saved = handovers.record(
    input(service.publicId),
    doctor,
    "queue-handover",
  );
  const before = structuredClone([
    homeServiceStore.read(),
    homeHandoverStore.read(),
  ]);
  const leadRows = homeWorkRows(coordinator);
  expect(leadRows).toHaveLength(2);
  expect(leadRows.find((row) => row.kind === "handover")).toMatchObject({
    sourceId: saved.publicId,
    sourceVersion: 1,
    recordedActions: 0,
    ownerId: "administrator",
    pending: true,
  });
  expect(
    personalHomeWork(leadRows, "administrator").map((row) => row.sourceId),
  ).toEqual([saved.publicId]);
  const own = personalHomeWork(homeWorkRows(doctor), "doctor");
  expect(own).toHaveLength(1);
  expect(own[0]!.href).toBe(
    pageRegistry.build("home.service", { service: service.publicId }),
  );
  expect(homeWorkRows({ ...doctor, facilityId: "hospital" })).toEqual([]);
  expect(homeWorkRows({ ...doctor, actorId: "reception" })).toEqual([]);
  expect([homeServiceStore.read(), homeHandoverStore.read()]).toEqual(before);
});

it("keeps declined accounts for lead review but removes them from receiver work; withdrawal does not close accepted responsibility", async () => {
  const { homeWorkRows, personalHomeWork } =
    await import("../../apps/care/web/src/features/home-services/work-projection");
  const service = setup();
  const saved = handovers.record(
    input(service.publicId),
    doctor,
    "queue-handover",
  );
  handovers.activity(
    saved.publicId,
    activity("declined"),
    0,
    coordinator,
    "decline-queue",
  );
  expect(
    homeWorkRows(coordinator).find((row) => row.sourceId === saved.publicId),
  ).toMatchObject({ state: "declined", pending: true });
  expect(personalHomeWork(homeWorkRows(coordinator), "administrator")).toEqual(
    [],
  );
  handovers.activity(
    saved.publicId,
    activity("accepted"),
    1,
    coordinator,
    "accept-queue",
  );
  handovers.activity(
    saved.publicId,
    activity("withdrawal"),
    2,
    doctor,
    "withdraw-queue",
  );
  expect(
    personalHomeWork(homeWorkRows(coordinator), "administrator"),
  ).toHaveLength(1);
  handovers.activity(
    saved.publicId,
    activity("completed"),
    3,
    coordinator,
    "complete-queue",
  );
  expect(personalHomeWork(homeWorkRows(coordinator), "administrator")).toEqual(
    [],
  );
  expect(
    homeWorkRows(coordinator).find((row) => row.sourceId === saved.publicId),
  ).toMatchObject({ state: "completed", pending: false, recordedActions: 4 });
});

it("does not carry an old assignment acceptance into a revised service or infer completion from departure", async () => {
  const { homeWorkRows, personalHomeWork } =
    await import("../../apps/care/web/src/features/home-services/work-projection");
  const service = setup();
  services.activity(
    service.publicId,
    {
      ...source,
      kind: "assignment_accepted",
      scopeText: "Accepted Current Scope",
      remainingContext: "Separate Care Account",
      documentIds: [],
    },
    1,
    0,
    doctor,
    "service-accept-for-queue",
  );
  services.activity(
    service.publicId,
    {
      ...source,
      kind: "departure",
      scopeText: "Departure Account Only",
      remainingContext: "Unfinished Follow-Up Remains",
      documentIds: [],
    },
    1,
    1,
    doctor,
    "service-departure-for-queue",
  );
  const accepted = structuredClone(homeServiceStore.read());
  expect(
    homeWorkRows(doctor, accepted).find(
      (row) => row.sourceId === service.publicId,
    ),
  ).toMatchObject({ state: "assignment_accepted", pending: true });
  const row = accepted.rows.find((row) => row.publicId === service.publicId)!;
  row.versions.push({
    ...row.versions[0]!,
    version: 2,
    changeReason: "Revised Supplied Scope",
  });
  const revised = personalHomeWork(homeWorkRows(doctor, accepted), "doctor");
  expect(revised[0]).toMatchObject({
    state: "awaiting",
    sourceVersion: 2,
    action: "Review Assignment",
  });
  expect(
    homeServiceStore
      .read()
      .rows.find((row) => row.publicId === service.publicId)!.versions,
  ).toHaveLength(1);
});

it("filters home-service and handover account states independently when both are awaiting acceptance", async () => {
  const { homeWorkRows, filterHomeWork, initialHomeWorkFilters } =
    await import("../../apps/care/web/src/features/home-services/work-projection");
  const service = setup();
  handovers.record(input(service.publicId), doctor, "queue-handover");
  const rows = homeWorkRows(coordinator),
    before = structuredClone(rows);
  expect(
    filterHomeWork(rows, {
      ...initialHomeWorkFilters,
      state: "service:awaiting",
    }).map((row) => row.kind),
  ).toEqual(["service"]);
  expect(
    filterHomeWork(rows, {
      ...initialHomeWorkFilters,
      state: "handover:awaiting",
    }).map((row) => row.kind),
  ).toEqual(["handover"]);
  expect(
    filterHomeWork(rows, {
      ...initialHomeWorkFilters,
      owner: "doctor",
      kind: "handover",
    }),
  ).toEqual([]);
  expect(rows).toEqual(before);
});

it("flags retained allocation prerequisites without rewriting history, then clears the warnings only after explicit source corrections", async () => {
  const { homeAllocationReview } =
    await import("../../apps/care/web/src/features/home-services/allocation-review");
  const { homeWorkRows, filterHomeWork, initialHomeWorkFilters } =
    await import("../../apps/care/web/src/features/home-services/work-projection");
  const service = setup();
  expect(homeAllocationReview(service, coordinator)).toEqual([]);
  const broken = structuredClone(homeServiceStore.read());
  const retained = broken.rows.find(
    (row) => row.publicId === service.publicId,
  )!;
  retained.versions[0]!.assignedActorId = "administrator";
  retained.versions[0]!.assignedName = "Anjali Sharma";
  homeServiceStore.write(broken);
  const arrangementState = structuredClone(homeArrangementStore.read());
  const arrangement = arrangementState.rows.find(
    (row) => row.publicId === service.arrangementId,
  )!;
  arrangement.versions[0]!.accountKind = "proposed";
  homeArrangementStore.write(arrangementState);
  const requestState = structuredClone(homeRequestStore.read());
  requestState.rows.find(
    (row) => row.publicId === arrangement.requestId,
  )!.events = [];
  homeRequestStore.write(requestState);
  const original = structuredClone([
    homeServiceStore.read(),
    homeArrangementStore.read(),
    homeRequestStore.read(),
  ]);
  expect(homeAllocationReview(retained, coordinator)).toHaveLength(3);
  expect(
    filterHomeWork(homeWorkRows(coordinator), {
      ...initialHomeWorkFilters,
      state: "review_needed",
    }),
  ).toHaveLength(1);
  expect([
    homeServiceStore.read(),
    homeArrangementStore.read(),
    homeRequestStore.read(),
  ]).toEqual(original);
  requests.activity(
    arrangement.requestId,
    {
      ...source,
      kind: "acceptance_account",
      scopeText: "Scheduling Scope Accepted",
      responsibleContext: "Home Coordinator",
      instructionContext: "Clinical Instructions Remain Separate",
      documentIds: [],
    },
    0,
    coordinator,
    "repair-request",
  );
  const correctedArrangement = arrangements.save(
    {
      ...source,
      requestId: arrangement.requestId,
      requestEventCount: 1,
      title: "Revised Arrangement",
      accountKind: "agreed",
      partiesContext: "Source Patient And Home Team",
      serviceScope: "Assessment Only",
      careResponsibility: "Named Clinical Team",
      locationContext: "Jaipur",
      timingContext: "Exact Time Pending",
      instructionContext: "Instructions Separately Reviewed",
      staffingContext: "Named Assignee",
      payerContext: "Unconfirmed",
      commercialContext: "No Payment Recorded",
      equipmentContext: "No Supply Included",
      documentIds: [],
    },
    coordinator,
    "repair-arrangement",
    {
      id: arrangement.publicId,
      expectedVersion: 1,
      reason: "Record The Supplied Agreement Account",
    },
  );
  expect(homeAllocationReview(retained, coordinator)).toContain(
    "Assigned Person Is Not Available For Field Allocation In This Clinic",
  );
  const repaired = services.save(
    {
      ...source,
      arrangementId: arrangement.publicId,
      arrangementVersion: correctedArrangement.versions.at(-1)!.version,
      title: "Revised Assessment Allocation",
      assignedActorId: "doctor",
      scopeText: "Assessment Coordination Only",
      locationContext: "Jaipur",
      timingContext: "Exact Time Pending",
      instructionContext: "Instruction Review Remains Separate",
      assignmentContext: "Named Doctor Must Accept",
    },
    coordinator,
    "repair-service",
    {
      id: service.publicId,
      expectedVersion: 1,
      reason: "Use The Corrected Agreement And Field Assignment",
    },
  );
  expect(homeAllocationReview(repaired, coordinator)).toEqual([]);
  expect(repaired.versions).toHaveLength(2);
  expect(repaired.versions[0]!.assignedActorId).toBe("administrator");
  expect(repaired.events).toEqual(retained.events);
});
