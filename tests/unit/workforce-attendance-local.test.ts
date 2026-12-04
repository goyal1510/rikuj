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
  workforceAttendanceStore,
  workforceAttendanceRepository,
  workforceAttendanceFor,
} from "../../apps/care/web/src/features/people/attendance-repository";
import {
  assignmentStore,
  assignmentRepository,
} from "../../apps/care/web/src/features/people/assignment-repository";
import {
  engagementStore,
  engagementRepository,
} from "../../apps/care/web/src/features/people/engagement-repository";
import { directoryStore } from "../../apps/care/web/src/features/directories/local-repository";
import { clinicalStore } from "../../apps/care/web/src/features/clinical/local-repository";
import {
  workforceAttendanceSchema,
  type WorkforceAttendanceInput,
} from "../../packages/contracts/care/src/workforce-attendance-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const states = {
  attendance: structuredClone(workforceAttendanceStore.read()),
  assignments: structuredClone(assignmentStore.read()),
  engagements: structuredClone(engagementStore.read()),
  directory: structuredClone(directoryStore.read()),
};
const input: WorkforceAttendanceInput = {
  personId: "SVR-PER-00000002",
  personRevision: 1,
  kind: "return_declaration",
  workContext:
    "Doctor states return after leave; actual presence not established",
  sourceName: "Dr Nandini Rao",
  sourceTimingText: "Reported as this week; exact time not supplied",
  evidence: "Fictional return declaration",
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  workforceAttendanceStore.write(structuredClone(states.attendance));
  assignmentStore.write(structuredClone(states.assignments));
  engagementStore.write(structuredClone(states.engagements));
  directoryStore.write(structuredClone(states.directory));
});
afterEach(() => vi.unstubAllGlobals());
it("keeps a return declaration distinct from presence without fabricating date, hours or pay", () => {
  const clinical = structuredClone(clinicalStore.read()),
    row = workforceAttendanceRepository.save(input, context, "return");
  expect(row.versions[0]?.kind).toBe("return_declaration");
  expect(row.versions[0]?.activityDate).toBeUndefined();
  expect(row.versions[0]).not.toHaveProperty("hours");
  expect(row.versions[0]).not.toHaveProperty("pay");
  expect(clinicalStore.read()).toEqual(clinical);
  expect(assignmentStore.read()).toEqual(states.assignments);
  expect(directoryStore.read()).toEqual(states.directory);
});
it("records actual-presence source separately without rewriting the earlier return declaration", () => {
  const returned = workforceAttendanceRepository.save(input, context, "return"),
    present = workforceAttendanceRepository.save(
      {
        ...input,
        kind: "presence",
        activityDate: "2026-12-02",
        sourceTimingText: "Source register says 09:00; entry made later",
        evidence: "Fictional register extract",
      },
      context,
      "present",
    );
  expect(present.publicId).not.toBe(returned.publicId);
  expect(workforceAttendanceStore.read().rows[0]).toEqual(returned);
  expect(workforceAttendanceStore.read().rows).toHaveLength(2);
});
it("replays a source once and preserves correction history with stale-write protection", () => {
  const first = workforceAttendanceRepository.save(input, context, "save");
  expect(workforceAttendanceRepository.save(input, context, "save")).toEqual(
    first,
  );
  expect(() =>
    workforceAttendanceRepository.save(
      { ...input, kind: "presence" },
      context,
      "save",
    ),
  ).toThrow("Different Changes");
  const next = workforceAttendanceRepository.save(
    {
      ...input,
      sourceTimingText:
        "Declaration supplied on December 2; exact time unknown",
    },
    context,
    "correct",
    {
      id: first.publicId,
      expectedVersion: 1,
      reason: "Clarified source timing",
    },
  );
  expect(next.versions[0]).toEqual(first.versions[0]);
  expect(next.versions).toHaveLength(2);
  expect(() =>
    workforceAttendanceRepository.save(input, context, "stale", {
      id: first.publicId,
      expectedVersion: 1,
      reason: "Old draft",
    }),
  ).toThrow("Record Changed");
});
it("links the exact assignment version for the same person and site without changing that assignment", () => {
  const engagement = engagementRepository.save(
      {
        personId: input.personId,
        personRevision: 1,
        facilityIds: ["north", "hospital"],
        relationship: "Visiting",
        engagingParty: "Savera",
        designation: "Doctor",
        periodContext: "Unknown start date",
        sourceEvidence: "Fictional appointment discussion",
      },
      context,
      "engagement",
    ),
    assignment = assignmentRepository.save(
      {
        engagementId: engagement.publicId,
        engagementVersion: 1,
        responsibility: "Consultation",
        serviceContext: "North team",
        periodContext: "No exact start supplied",
        sourceState: "Source-reported",
        sourceEvidence: "Fictional source",
      },
      context,
      "assignment",
    );
  const linked = {
    ...input,
    assignmentId: assignment.publicId,
    assignmentVersion: 1,
  };
  expect(
    workforceAttendanceRepository.save(linked, context, "attendance")
      .versions[0]?.assignmentResponsibility,
  ).toBe("Consultation");
  expect(assignmentStore.read().rows[0]).toEqual(assignment);
  expect(() =>
    workforceAttendanceRepository.save(
      { ...linked, assignmentVersion: 2 },
      context,
      "wrong-version",
    ),
  ).toThrow("Assignment Version Is Unavailable");
  expect(() =>
    workforceAttendanceRepository.save(
      { ...linked, personId: "SVR-PER-00000004" },
      context,
      "wrong-person",
    ),
  ).toThrow("Assignment Version Is Unavailable");
  expect(() =>
    workforceAttendanceRepository.save(
      linked,
      { ...context, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow("Assignment Version Is Unavailable");
});
it("rejects stale person context and non-operations actors and hides source records outside their clinic", () => {
  const row = workforceAttendanceRepository.save(input, context, "save");
  expect(
    workforceAttendanceFor(workforceAttendanceStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(
    workforceAttendanceFor(workforceAttendanceStore.read(), context)[0],
  ).toEqual(row);
  expect(() =>
    workforceAttendanceRepository.save(
      { ...input, personRevision: 99 },
      context,
      "stale-person",
    ),
  ).toThrow("Person Record Changed");
  expect(() =>
    workforceAttendanceRepository.save(
      input,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow("Not Available");
});
it("requires paired references and real supplied dates while preserving unknown activity timing", () => {
  expect(
    workforceAttendanceSchema.safeParse({ ...input, sourceReference: "REG-1" })
      .success,
  ).toBe(false);
  expect(
    workforceAttendanceSchema.safeParse({ ...input, assignmentId: "ASN-1" })
      .success,
  ).toBe(false);
  expect(
    workforceAttendanceSchema.safeParse({
      ...input,
      activityDate: "2026-02-30",
    }).success,
  ).toBe(false);
  expect(
    workforceAttendanceSchema.safeParse({ ...input, sourceTimingText: "" })
      .success,
  ).toBe(false);
  expect(workforceAttendanceSchema.safeParse(input).success).toBe(true);
});

it("keeps exact attendance source context separate from later corrections and removed parents", () => {
  const first = workforceAttendanceRepository.save(input, context, "first");
  workforceAttendanceRepository.save(
    {
      ...input,
      workContext: "Clarified declaration; presence remains unestablished",
    },
    context,
    "correction",
    {
      id: first.publicId,
      expectedVersion: 1,
      reason: "Clarify reported scope",
    },
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "people.attendanceVersionEvidence",
    { attendance: first.publicId, version: "1" },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    `${first.versions[0]!.personName} · Return-After-Leave Declaration · Version 1`,
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  directoryStore.write({ ...directoryStore.read(), entries: [] });
  assignmentStore.write({ ...assignmentStore.read(), rows: [] });
  expect(resolveWorkspaceRecord(nav, context)?.name).toContain(
    "Return-After-Leave Declaration",
  );
  expect(workforceAttendanceStore.read().rows[0]?.versions[0]).toEqual(
    first.versions[0],
  );
  expect(recordContextSources.workforce_attendance_version).toEqual([
    workforceAttendanceStore,
  ]);
  const invalid = pageRegistry.recordNavigation(
    "people.attendanceVersion",
    { attendance: first.publicId, version: "01" },
    display,
  )!;
  expect(resolveWorkspaceRecord(invalid, context)).toBeNull();
});
