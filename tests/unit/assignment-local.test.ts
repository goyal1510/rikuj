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
  assignmentStore,
  assignmentRepository,
  assignmentsFor,
} from "../../apps/care/web/src/features/people/assignment-repository";
import {
  engagementStore,
  engagementRepository,
} from "../../apps/care/web/src/features/people/engagement-repository";
import { directoryStore } from "../../apps/care/web/src/features/directories/local-repository";
import { clinicalStore } from "../../apps/care/web/src/features/clinical/local-repository";
import {
  assignmentInputSchema,
  type AssignmentInput,
} from "../../packages/contracts/care/src/assignment-view";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  hospital = { ...context, facilityId: "hospital" };
const initial = structuredClone(assignmentStore.read()),
  engagementInitial = structuredClone(engagementStore.read()),
  people = structuredClone(directoryStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  assignmentStore.write(structuredClone(initial));
  engagementStore.write(structuredClone(engagementInitial));
  directoryStore.write(structuredClone(people));
});
afterEach(() => vi.unstubAllGlobals());
function setup() {
  const engagement = engagementRepository.save(
    {
      personId: "SVR-PER-00000002",
      personRevision: 1,
      facilityIds: ["north", "hospital"],
      relationship: "Visiting Professional",
      engagingParty: "Savera Health",
      designation: "Consulting Doctor",
      periodContext: "Dates not supplied",
      sourceEvidence: "Fictional source discussion",
    },
    context,
    "engagement",
  );
  const input: AssignmentInput = {
    engagementId: engagement.publicId,
    engagementVersion: 1,
    responsibility: "Consultation responsibility",
    serviceContext: "General consultation team",
    periodContext: "Dates not supplied",
    sourceState: "Reported by administrator; no clinical privilege decision",
    sourceEvidence: "Fictional site responsibility discussion",
  };
  return { engagement, input };
}
it("keeps two site assignments under one engagement and does not copy person or clinical records", () => {
  const clinical = structuredClone(clinicalStore.read()),
    { engagement, input } = setup();
  const north = assignmentRepository.save(input, context, "north"),
    ward = assignmentRepository.save(
      { ...input, locationContext: "Ward consultation room" },
      hospital,
      "hospital",
    );
  expect(north.versions[0]?.engagementId).toBe(engagement.publicId);
  expect(ward.versions[0]?.engagementId).toBe(engagement.publicId);
  expect(
    assignmentsFor(assignmentStore.read(), context).map((row) => row.publicId),
  ).toEqual([north.publicId]);
  expect(
    assignmentsFor(assignmentStore.read(), hospital).map((row) => row.publicId),
  ).toEqual([ward.publicId]);
  expect(clinicalStore.read()).toEqual(clinical);
  expect(directoryStore.read()).toEqual(people);
});
it("ending one assignment preserves the other site and the engagement", () => {
  const { engagement, input } = setup(),
    north = assignmentRepository.save(input, context, "north"),
    ward = assignmentRepository.save(input, hospital, "hospital");
  const ended = assignmentRepository.save(
    {
      ...input,
      sourceState: "Hospital assignment ended",
      periodContext:
        "Reported end applies only to this hospital responsibility",
    },
    hospital,
    "ended",
    {
      id: ward.publicId,
      expectedVersion: 1,
      reason: "Hospital work ended according to source",
    },
  );
  expect(ended.versions).toHaveLength(2);
  expect(ended.versions[0]).toEqual(ward.versions[0]);
  expect(assignmentsFor(assignmentStore.read(), context)[0]).toEqual(north);
  expect(engagementStore.read().rows[0]).toEqual(engagement);
});
it("retains the exact historic engagement version when a later source changes designation", () => {
  const { engagement, input } = setup(),
    assignment = assignmentRepository.save(input, context, "assignment");
  const v1 = engagement.versions[0]!;
  engagementRepository.save(
    {
      personId: v1.personId,
      personRevision: 1,
      facilityIds: v1.facilityIds,
      relationship: v1.relationship,
      engagingParty: v1.engagingParty,
      designation: "New designation",
      periodContext: v1.periodContext,
      sourceEvidence: v1.sourceEvidence,
    },
    context,
    "revision",
    { id: engagement.publicId, expectedVersion: 1, reason: "New source" },
  );
  expect(assignmentStore.read().rows[0]).toEqual(assignment);
  expect(assignment.versions[0]?.engagementDesignation).toBe(
    "Consulting Doctor",
  );
  expect(() =>
    assignmentRepository.save(
      { ...input, engagementVersion: 2 },
      context,
      "replace-basis",
      {
        id: assignment.publicId,
        expectedVersion: 1,
        reason: "Different basis",
      },
    ),
  ).toThrow("Original Engagement Version");
});
it("replays once and rejects stale updates, mismatched receipt reuse and cross-clinic revision", () => {
  const { input } = setup(),
    row = assignmentRepository.save(input, context, "save");
  expect(assignmentRepository.save(input, context, "save")).toEqual(row);
  expect(assignmentStore.read().rows).toHaveLength(1);
  expect(() =>
    assignmentRepository.save(
      { ...input, responsibility: "Different" },
      context,
      "save",
    ),
  ).toThrow("Different Changes");
  assignmentRepository.save(
    { ...input, sourceState: "Clarified" },
    context,
    "revise",
    { id: row.publicId, expectedVersion: 1, reason: "Source clarified" },
  );
  expect(() =>
    assignmentRepository.save(input, context, "stale", {
      id: row.publicId,
      expectedVersion: 1,
      reason: "Stale draft",
    }),
  ).toThrow("Record Changed");
  expect(() =>
    assignmentRepository.save(input, hospital, "wrong-site", {
      id: row.publicId,
      expectedVersion: 2,
      reason: "Not here",
    }),
  ).toThrow("Unavailable In This Clinic");
});
it("rejects unavailable engagement versions, cross-organisation links and non-operations actors", () => {
  const { input } = setup();
  expect(() =>
    assignmentRepository.save(
      { ...input, engagementVersion: 99 },
      context,
      "version",
    ),
  ).toThrow("Unavailable");
  expect(() =>
    assignmentRepository.save(
      input,
      { ...context, organizationId: "riverbend", facilityId: "riverbend" },
      "outside",
    ),
  ).toThrow("Unavailable");
  expect(() =>
    assignmentRepository.save(
      input,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow("Not Available");
});
it("requires a meaningful work context and source state without forcing exact dates or a supervisor", () => {
  const { input } = setup();
  expect(
    assignmentInputSchema.safeParse({ ...input, serviceContext: "" }).success,
  ).toBe(false);
  expect(
    assignmentInputSchema.safeParse({ ...input, sourceState: "" }).success,
  ).toBe(false);
  expect(
    assignmentInputSchema.safeParse({ ...input, effectiveFrom: "2026-02-30" })
      .success,
  ).toBe(false);
  expect(
    assignmentInputSchema.safeParse({
      ...input,
      effectiveFrom: "2026-12-04",
      effectiveThrough: "2026-12-02",
    }).success,
  ).toBe(false);
  expect(assignmentInputSchema.parse(input).supervisionContext).toBeUndefined();
});

it("keeps site responsibility context and old meaning when its engagement source is unavailable", () => {
  const { input } = setup();
  const first = assignmentRepository.save(input, context, "first");
  assignmentRepository.save(
    { ...input, responsibility: "Revised Administrative Responsibility" },
    context,
    "revise",
    { id: first.publicId, expectedVersion: 1, reason: "Clarified source" },
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "people.assignmentVersionSource",
    { assignment: first.publicId, version: "1" },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    `${first.versions[0]!.personName} · Consultation responsibility · Version 1`,
  );
  expect(resolveWorkspaceRecord(nav, hospital)).toBeNull();
  const before = structuredClone(assignmentStore.read());
  engagementStore.write({ ...engagementStore.read(), rows: [] });
  expect(resolveWorkspaceRecord(nav, context)?.name).toContain(
    "Consultation responsibility",
  );
  expect(recordContextSources.assignment_version).toEqual([assignmentStore]);
  expect(assignmentStore.read()).toEqual(before);
  const invalid = pageRegistry.recordNavigation(
    "people.assignmentVersion",
    { assignment: first.publicId, version: "01" },
    display,
  )!;
  expect(resolveWorkspaceRecord(invalid, context)).toBeNull();
  expect(
    pageRegistry.recordNavigation(
      "people.assignmentForPerson",
      { person: input.engagementId },
      display,
    )?.family,
  ).toBe("staff_person");
});
