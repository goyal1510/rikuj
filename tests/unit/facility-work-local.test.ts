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
  facilityWorkStore,
  facilityWorkRepository,
  facilityWorkFor,
} from "../../apps/care/web/src/features/support/facility-work-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import {
  facilityWorkActivitySchema,
  facilityWorkProgress,
  facilityWorkResponsibility,
  type FacilityWorkInput,
  type FacilityWorkActivityInput,
} from "../../packages/contracts/care/src/facility-work-view";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  initial = structuredClone(facilityWorkStore.read());
const request: FacilityWorkInput = {
  title: "Consulting Room Light Fault",
  locationContext: "Consulting Room 1",
  concern: "Light reported as flickering; cause not established",
  requestedTeam: "Facilities Team",
  sourceName: "Rohan",
  sourceTimingText: "Reported this morning; onset unknown",
  evidence: "Fictional reception report",
};
const activity: FacilityWorkActivityInput = {
  kind: "acceptance",
  scopeText: "Electrician reports accepting inspection",
  responsibleContext: "Aravali Electrical Team",
  sourceName: "Aravali Coordinator",
  sourceTimingText: "Acceptance reported at 10:00",
  evidence: "Fictional coordination note",
  documentIds: [],
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  facilityWorkStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
it("preserves the original fault and distinguishes allocation from accepted responsibility", () => {
  const row = facilityWorkRepository.record(request, context, "request"),
    allocated = facilityWorkRepository.activity(
      row.publicId,
      {
        ...activity,
        kind: "allocation",
        responsibleContext: "Requested Electrical Team",
      },
      0,
      context,
      "allocation",
    );
  expect(facilityWorkProgress(allocated)).toBe("Allocation Reported");
  const accepted = facilityWorkRepository.activity(
    row.publicId,
    activity,
    1,
    context,
    "accept",
  );
  expect(facilityWorkProgress(accepted)).toBe("Responsibility Accepted");
  expect(accepted.concern).toBe(request.concern);
  expect(accepted.sourceName).toBe("Rohan");
  expect(accepted.events[0]).toEqual(allocated.events[0]);
});
it("retains reported repair, check, closure and recurring fault without changing bed readiness", () => {
  const hospital = structuredClone(hospitalStore.read());
  let row = facilityWorkRepository.record(request, context, "request");
  for (const kind of [
    "work_report",
    "restoration_check",
    "closure_report",
    "continuing_problem",
  ] as const)
    row = facilityWorkRepository.activity(
      row.publicId,
      {
        ...activity,
        kind,
        scopeText:
          "Fictional " + kind + " evidence; not a readiness certificate",
      },
      row.events.length,
      context,
      kind,
    );
  expect(row.events.map((event) => event.kind)).toEqual([
    "work_report",
    "restoration_check",
    "closure_report",
    "continuing_problem",
  ]);
  expect(facilityWorkProgress(row)).toBe("Continuing Problem Reported");
  expect(hospitalStore.read()).toEqual(hospital);
});
it("replays request and activity receipts once without allocating duplicate records or activities", () => {
  const row = facilityWorkRepository.record(request, context, "request");
  expect(facilityWorkRepository.record(request, context, "request")).toEqual(
    row,
  );
  const accepted = facilityWorkRepository.activity(
    row.publicId,
    activity,
    0,
    context,
    "accept",
  );
  expect(
    facilityWorkRepository.activity(
      row.publicId,
      activity,
      0,
      context,
      "accept",
    ),
  ).toEqual(accepted);
  expect(facilityWorkStore.read().next).toBe(2);
  expect(facilityWorkStore.read().rows).toHaveLength(1);
  expect(facilityWorkStore.read().rows[0]?.events).toHaveLength(1);
  expect(() =>
    facilityWorkRepository.activity(
      row.publicId,
      { ...activity, scopeText: "Different" },
      0,
      context,
      "accept",
    ),
  ).toThrow("Different Changes");
});
it("rejects stale work forms and leaves their later evidence intact", () => {
  const row = facilityWorkRepository.record(request, context, "request"),
    accepted = facilityWorkRepository.activity(
      row.publicId,
      activity,
      0,
      context,
      "accept",
    );
  expect(() =>
    facilityWorkRepository.activity(
      row.publicId,
      { ...activity, kind: "work_report" },
      0,
      context,
      "stale",
    ),
  ).toThrow("Work Changed");
  expect(facilityWorkStore.read().rows[0]).toEqual(accepted);
});
it("requires a named accepted responsibility and source evidence, and does not accept patient documents", () => {
  expect(
    facilityWorkActivitySchema.safeParse({
      ...activity,
      responsibleContext: "",
    }).success,
  ).toBe(false);
  expect(
    facilityWorkActivitySchema.safeParse({ ...activity, evidence: "" }).success,
  ).toBe(false);
  expect(
    facilityWorkActivitySchema.safeParse({
      ...activity,
      documentIds: ["PATIENT-DOC-1"],
    }).success,
  ).toBe(false);
});
it("keeps requests inside their clinic and organisation and enforces fixture duty", () => {
  const row = facilityWorkRepository.record(request, context, "request");
  expect(
    facilityWorkFor(facilityWorkStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(() =>
    facilityWorkRepository.activity(
      row.publicId,
      activity,
      0,
      { ...context, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow("Not Found");
  expect(() =>
    facilityWorkRepository.record(
      request,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow("Not Available");
});

it("retains progress and the last stated responsibility when a source clarification follows", () => {
  const row = facilityWorkRepository.record(request, context, "request"),
    accepted = facilityWorkRepository.activity(
      row.publicId,
      activity,
      0,
      context,
      "accept",
    );
  const clarified = facilityWorkRepository.activity(
    row.publicId,
    {
      ...activity,
      kind: "clarification",
      responsibleContext: undefined,
      scopeText: "Clarified original reporter spelling; no work-state change",
    },
    1,
    context,
    "clarify",
  );
  expect(facilityWorkProgress(clarified)).toBe(facilityWorkProgress(accepted));
  expect(facilityWorkResponsibility(clarified)).toBe(
    activity.responsibleContext,
  );
  expect(clarified.sourceName).toBe(request.sourceName);
});

it("uses the work request as nonpatient context and preserves original concern across later reports", () => {
  const first = facilityWorkRepository.record(request, context, "request");
  const before = structuredClone(first);
  facilityWorkRepository.activity(
    first.publicId,
    activity,
    0,
    context,
    "activity",
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "support.facilityWorkHistory",
    { work: first.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    "Consulting Room Light Fault",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(nav.sections.map((s) => s.key)).toEqual([
    "support.facilityWork",
    "support.facilityWorkRequest",
    "support.facilityWorkHistory",
  ]);
  expect(recordContextSources.facility_work).toEqual([facilityWorkStore]);
  const saved = facilityWorkStore.read().rows[0]!;
  expect(saved.concern).toBe(before.concern);
  expect(saved.sourceTimingText).toBe(before.sourceTimingText);
  expect(saved.events).toHaveLength(1);
});
