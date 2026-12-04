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
  engagementStore,
  engagementRepository,
  engagementsFor,
  engagementVersionFor,
} from "../../apps/care/web/src/features/people/engagement-repository";
import { directoryStore } from "../../apps/care/web/src/features/directories/local-repository";
import {
  engagementInputSchema,
  type EngagementInput,
} from "../../packages/contracts/care/src/engagement-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const initial = structuredClone(engagementStore.read()),
  people = structuredClone(directoryStore.read());
const input: EngagementInput = {
  personId: "SVR-PER-00000002",
  personRevision: 1,
  facilityIds: ["north", "hospital"],
  relationship: "Visiting Professional",
  engagingParty: "Savera Health",
  employerContext: "Independent professional; no separate agency stated",
  designation: "Consulting Doctor",
  periodContext: "Start and end dates not supplied",
  sourceEvidence: "Fictional appointment discussion supplied for local review",
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  engagementStore.write(structuredClone(initial));
  directoryStore.write(structuredClone(people));
});
afterEach(() => vi.unstubAllGlobals());
it("keeps one person and one engagement across two sites without rewriting the directory", () => {
  const row = engagementRepository.save(input, context, "save");
  expect(row.versions[0]?.facilityIds).toEqual(["north", "hospital"]);
  expect(
    engagementsFor(engagementStore.read(), {
      ...context,
      facilityId: "hospital",
    })[0]?.publicId,
  ).toBe(row.publicId);
  expect(
    engagementsFor(engagementStore.read(), {
      ...context,
      organizationId: "riverbend",
      facilityId: "riverbend",
    }),
  ).toEqual([]);
  expect(directoryStore.read()).toEqual(people);
  expect(row.versions[0]?.effectiveFrom).toBeUndefined();
});
it("replays the same capture once and rejects a reused receipt with different input", () => {
  const first = engagementRepository.save(input, context, "save");
  expect(engagementRepository.save(input, context, "save")).toEqual(first);
  expect(engagementStore.read().rows).toHaveLength(1);
  expect(() =>
    engagementRepository.save(
      { ...input, designation: "Changed" },
      context,
      "save",
    ),
  ).toThrow("Different Changes");
});
it("preserves prior site association and source version when a later version narrows the engagement", () => {
  const first = engagementRepository.save(input, context, "save");
  const next = engagementRepository.save(
    {
      ...input,
      facilityIds: ["north"],
      periodContext: "Hospital association ended; North work remains",
    },
    context,
    "revise",
    {
      id: first.publicId,
      expectedVersion: 1,
      reason: "Updated source description",
    },
  );
  expect(next.versions).toHaveLength(2);
  expect(next.versions[0]).toEqual(first.versions[0]);
  expect(
    engagementsFor(engagementStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(() =>
    engagementRepository.save(input, context, "stale", {
      id: first.publicId,
      expectedVersion: 1,
      reason: "Concurrent change",
    }),
  ).toThrow("Record Changed");
});
it("requires source pairing, true dates, an explained period and a revision reason without inventing a start date", () => {
  expect(
    engagementInputSchema.safeParse({ ...input, sourceReference: "APPT-1" })
      .success,
  ).toBe(false);
  expect(
    engagementInputSchema.safeParse({ ...input, effectiveFrom: "2026-02-30" })
      .success,
  ).toBe(false);
  expect(
    engagementInputSchema.safeParse({
      ...input,
      effectiveFrom: "2026-12-04",
      effectiveThrough: "2026-12-02",
    }).success,
  ).toBe(false);
  expect(
    engagementInputSchema.safeParse({ ...input, periodContext: "" }).success,
  ).toBe(false);
  const first = engagementRepository.save(input, context, "save");
  expect(() =>
    engagementRepository.save(input, context, "revise", {
      id: first.publicId,
      expectedVersion: 1,
      reason: " ",
    }),
  ).toThrow("Change Reason");
});
it("rejects changed person revisions, an unrelated person's site and cross-organisation site linkage", () => {
  expect(() =>
    engagementRepository.save(
      { ...input, personRevision: 2 },
      context,
      "stale-person",
    ),
  ).toThrow("Person Record Changed");
  expect(() =>
    engagementRepository.save(
      { ...input, personId: "SVR-PER-00000004" },
      context,
      "wrong-site",
    ),
  ).toThrow("Not Associated");
  expect(() =>
    engagementRepository.save(
      { ...input, facilityIds: ["north", "riverbend"] },
      context,
      "wrong-org",
    ),
  ).toThrow("Related Clinics");
});
it("does not grant engagement-writing duties to the doctor or receptionist", () => {
  expect(() =>
    engagementRepository.save(
      input,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow("Not Available");
  expect(() =>
    engagementRepository.save(
      input,
      { ...context, actorId: "reception" },
      "reception",
    ),
  ).toThrow("Not Available");
});

it("uses the scoped professional as staff context without requiring a patient or inferring engagement", () => {
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const person = directoryStore
    .read()
    .entries.find((e) => e.publicId === input.personId)!;
  const nav = pageRegistry.recordNavigation(
    "people.personAssignments",
    { person: person.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(person.name);
  expect(nav.sections.map((s) => s.key)).toEqual([
    "people.person",
    "people.personEngagements",
    "people.personAssignments",
    "people.personAttendance",
    "people.personClinics",
  ]);
  expect(recordContextSources.staff_person).toEqual([directoryStore]);
  expect(engagementStore.read().rows).toHaveLength(0);
  expect(
    resolveWorkspaceRecord(nav, {
      ...context,
      organizationId: "riverbend",
      facilityId: "riverbend",
    }),
  ).toBeNull();
  const state = directoryStore.read();
  directoryStore.write({
    ...state,
    entries: state.entries.map((e) =>
      e.publicId === person.publicId
        ? { ...e, name: "Revised Directory Name", facilityIds: ["hospital"] }
        : e,
    ),
  });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" })?.name,
  ).toBe("Revised Directory Name");
  expect(engagementStore.read().rows).toHaveLength(0);
});

it("keeps exact engagement versions within both historical and current clinic scope", () => {
  const first = engagementRepository.save(
    { ...input, facilityIds: ["north"] },
    context,
    "first",
  );
  const second = engagementRepository.save(
    { ...input, relationship: "Revised Visiting Relationship" },
    context,
    "second",
    { id: first.publicId, expectedVersion: 1, reason: "New site association" },
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "people.engagementVersion",
    { engagement: first.publicId, version: "1" },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    `${first.versions[0]!.personName} · Visiting Professional · Version 1`,
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    engagementVersionFor(second, { ...context, facilityId: "hospital" }, 2)
      ?.relationship,
  ).toBe("Revised Visiting Relationship");
  expect(engagementVersionFor(second, context, 99)).toBeUndefined();
  expect(
    engagementVersionFor(
      second,
      { ...context, organizationId: "riverbend" },
      1,
    ),
  ).toBeUndefined();
  expect(second.versions[0]).toEqual(first.versions[0]);
  expect(recordContextSources.engagement_version).toEqual([engagementStore]);
});
